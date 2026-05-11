import os
from pathlib import Path
from bot.misc import EnvKeys


def dsn() -> str:
    return os.environ.get("DATABASE_URL") or EnvKeys.DATABASE_URL
