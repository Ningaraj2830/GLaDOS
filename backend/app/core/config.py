from pydantic_settings import BaseSettings
from pydantic import ConfigDict


class Settings(BaseSettings):
    APP_NAME: str = "GLaDOS"
    APP_VERSION: str = "0.1.0"
    DEBUG: bool = False
    DATABASE_URL: str = "sqlite:///./glados.db"

    model_config = ConfigDict(env_file=".env", env_file_encoding="utf-8")


settings = Settings()
