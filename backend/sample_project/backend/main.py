from fastapi import FastAPI
from routes.products import router as products_router
from routes.auth import router as auth_router
app = FastAPI(title='Sample Storefront API')
app.include_router(products_router, prefix='/api/products')
app.include_router(auth_router, prefix='/api/auth')
