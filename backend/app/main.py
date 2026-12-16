from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from .config import load_config
from .db import MongoStore
from .mailer import create_mailer
from .routes import TooMany, create_router
from .twofactor import TwoFactor


def create_app(config, store, otp, send_mails):
    @asynccontextmanager
    async def lifespan(_app):
        if hasattr(store, "setup"):
            await store.setup()
            print(f'MongoDB connected (database "{store.db.name}")')
        yield

    app = FastAPI(
        title="CVengine Join API", lifespan=lifespan,
        docs_url="/docs" if config.docs_enabled else None,
        redoc_url=None,
        openapi_url="/openapi.json" if config.docs_enabled else None,
    )
    app.add_middleware(CORSMiddleware, allow_origins=config.client_origins,
                       allow_methods=["GET", "POST"], allow_headers=["Content-Type"])

    @app.exception_handler(TooMany)
    async def too_many(_request: Request, _error: TooMany):
        return JSONResponse({"error": "Too many requests. Please try again later."}, status_code=429)

    @app.exception_handler(Exception)
    async def crashed(request: Request, error: Exception):
        print(f"{request.method} {request.url.path} failed:", repr(error))
        return JSONResponse({"error": "Something went wrong on our side. Please try again."}, status_code=500)

    app.include_router(create_router(config, store, otp, send_mails))
    return app


def build():
    config = load_config()
    return create_app(config, MongoStore(config.mongo_uri), TwoFactor(config), create_mailer(config))
