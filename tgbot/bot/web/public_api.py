from sqlalchemy import func, select, exists
from starlette.requests import Request
from starlette.responses import JSONResponse
from starlette.routing import Route
import hashlib
import hmac
import urllib.parse
import json
import datetime
from itsdangerous import URLSafeTimedSerializer

from bot.database.main import Database
from bot.database.models.main import Categories, Goods, ItemValues, Reviews, User
from bot.misc import EnvKeys
from bot.database.methods import create_user


def _default_images() -> list[dict]:
    return [
        {"id": "1", "url": "/default.png"},
        {"id": "2", "url": "/default.png"},
        {"id": "3", "url": "/default.png"},
    ]


def _serialize_product(
    *,
    goods: Goods,
    category_name: str | None,
    stock_count: int,
    avg_rating: float | None,
    review_count: int,
) -> dict:
    return {
        "id": str(goods.id),
        "name": goods.name,
        "description": goods.description,
        "price": float(goods.price),
        "discount": False,
        "brand": "mixaro",
        "stock": stock_count,
        "size": ["Standard"],
        "category": category_name or "General",
        "images": _default_images(),
        "reviews": review_count,
        "stars": round(avg_rating or 0, 1),
        "featured": stock_count > 0,
    }


async def list_products(request: Request) -> JSONResponse:
    async with Database().session() as s:
        goods_rows = (
            await s.execute(
                select(Goods, Categories.name)
                .join(Categories, Categories.id == Goods.category_id)
                .order_by(Goods.id.asc())
            )
        ).all()

        products: list[dict] = []
        for goods, category_name in goods_rows:
            stock_count = (
                await s.execute(
                    select(func.count(ItemValues.id)).where(ItemValues.item_id == goods.id)
                )
            ).scalar() or 0
            avg_rating = (
                await s.execute(select(func.avg(Reviews.rating)).where(Reviews.item_name == goods.name))
            ).scalar()
            review_count = (
                await s.execute(select(func.count(Reviews.id)).where(Reviews.item_name == goods.name))
            ).scalar() or 0
            products.append(
                _serialize_product(
                    goods=goods,
                    category_name=category_name,
                    stock_count=stock_count,
                    avg_rating=float(avg_rating) if avg_rating is not None else None,
                    review_count=review_count,
                )
            )

    return JSONResponse({"items": products})


async def get_product(request: Request) -> JSONResponse:
    product_id = request.path_params["product_id"]
    if not str(product_id).isdigit():
        return JSONResponse({"error": "Invalid product id"}, status_code=400)

    async with Database().session() as s:
        row = (
            await s.execute(
                select(Goods, Categories.name)
                .join(Categories, Categories.id == Goods.category_id)
                .where(Goods.id == int(product_id))
            )
        ).first()

        if not row:
            return JSONResponse({"error": "Product not found"}, status_code=404)

        goods, category_name = row
        stock_count = (
            await s.execute(
                select(func.count(ItemValues.id)).where(ItemValues.item_id == goods.id)
            )
        ).scalar() or 0
        avg_rating = (
            await s.execute(select(func.avg(Reviews.rating)).where(Reviews.item_name == goods.name))
        ).scalar()
        review_count = (
            await s.execute(select(func.count(Reviews.id)).where(Reviews.item_name == goods.name))
        ).scalar() or 0

    return JSONResponse(
        _serialize_product(
            goods=goods,
            category_name=category_name,
            stock_count=stock_count,
            avg_rating=float(avg_rating) if avg_rating is not None else None,
            review_count=review_count,
        )
    )


def _create_access_token(user_id: int) -> str:
    serializer = URLSafeTimedSerializer(EnvKeys.SECRET_KEY or "default-secret-key-123")
    return serializer.dumps({"user_id": user_id})


async def auth_telegram_miniapp(request: Request) -> JSONResponse:
    data = await request.json()
    init_data = data.get("initData", "")
    
    parsed_data = dict(urllib.parse.parse_qsl(init_data))
    if "hash" not in parsed_data:
        return JSONResponse({"error": "Missing hash"}, status_code=401)
        
    hash_value = parsed_data.pop("hash")
    data_check_string = "\n".join(f"{k}={v}" for k, v in sorted(parsed_data.items()))
    
    secret_key = hmac.new(b"WebAppData", EnvKeys.TOKEN.encode(), hashlib.sha256).digest()
    calculated_hash = hmac.new(secret_key, data_check_string.encode(), hashlib.sha256).hexdigest()
    
    if calculated_hash != hash_value:
        return JSONResponse({"error": "Invalid hash"}, status_code=401)
        
    user_data = json.loads(parsed_data.get("user", "{}"))
    user_id = user_data.get("id")
    if not user_id:
        return JSONResponse({"error": "User data not found"}, status_code=401)
        
    # Ensure user exists in DB
    async with Database().session() as s:
        is_new = not (await s.execute(select(exists().where(User.telegram_id == user_id)))).scalar()
    
    if is_new:
        await create_user(
            telegram_id=user_id,
            registration_date=datetime.datetime.now(datetime.timezone.utc),
            referral_id=None,
            role=1,
            language=user_data.get("language_code", "ru")
        )
        
    token = _create_access_token(user_id)
    return JSONResponse({
        "token": token,
        "user": {
            "id": user_id,
            "first_name": user_data.get("first_name"),
            "username": user_data.get("username")
        }
    })

async def auth_telegram_widget(request: Request) -> JSONResponse:
    data = await request.json()
    if "hash" not in data:
        return JSONResponse({"error": "Missing hash"}, status_code=401)
        
    auth_data = data.copy()
    hash_value = auth_data.pop("hash")
    
    data_check_string = "\n".join(f"{k}={v}" for k, v in sorted(auth_data.items()) if v is not None)
    secret_key = hashlib.sha256(EnvKeys.TOKEN.encode()).digest()
    calculated_hash = hmac.new(secret_key, data_check_string.encode(), hashlib.sha256).hexdigest()
    
    if calculated_hash != hash_value:
        return JSONResponse({"error": "Invalid hash"}, status_code=401)
        
    user_id = int(auth_data.get("id", 0))
    if not user_id:
        return JSONResponse({"error": "User ID not found"}, status_code=401)
        
    # Ensure user exists in DB
    async with Database().session() as s:
        is_new = not (await s.execute(select(exists().where(User.telegram_id == user_id)))).scalar()
        
    if is_new:
        await create_user(
            telegram_id=user_id,
            registration_date=datetime.datetime.now(datetime.timezone.utc),
            referral_id=None,
            role=1
        )
        
    token = _create_access_token(user_id)
    return JSONResponse({
        "token": token,
        "user": {
            "id": user_id,
            "first_name": auth_data.get("first_name"),
            "username": auth_data.get("username")
        }
    })

public_api_routes = [
    Route("/api/catalog/products", list_products),
    Route("/api/catalog/products/{product_id:int}", get_product),
    Route("/api/auth/telegram-miniapp", auth_telegram_miniapp, methods=["POST"]),
    Route("/api/auth/telegram-widget", auth_telegram_widget, methods=["POST"]),
]
