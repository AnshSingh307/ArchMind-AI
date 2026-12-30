from fastapi import APIRouter
from services.auth_service import verify_password
router = APIRouter()
@router.post('/login')
def login(username: str, password: str):
    return {'authenticated': verify_password(username, password)}
