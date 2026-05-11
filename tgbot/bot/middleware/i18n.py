from typing import Callable, Dict, Any, Awaitable
from aiogram import BaseMiddleware
from aiogram.types import TelegramObject, Message, CallbackQuery

from bot.i18n.main import set_locale, DEFAULT_LOCALE
from bot.database.methods import check_user_cached

class I18nMiddleware(BaseMiddleware):
    async def __call__(
        self,
        handler: Callable[[TelegramObject, Dict[str, Any]], Awaitable[Any]],
        event: TelegramObject,
        data: Dict[str, Any]
    ) -> Any:
        user = None
        if isinstance(event, (Message, CallbackQuery)):
            user = event.from_user

        locale = DEFAULT_LOCALE
        if user:
            # Try to get user language from DB
            db_user = await check_user_cached(user.id)
            if db_user and 'language' in db_user:
                locale = db_user['language']

        set_locale(locale)
        return await handler(event, data)
