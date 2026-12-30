from fastapi import APIRouter
from database import get_session
router = APIRouter()
@router.get('/')
def list_products():
    return get_session().query('products').all()
