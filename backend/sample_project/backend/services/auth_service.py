from database import get_session
def verify_password(username: str, password: str):
    user = get_session().find_user(username)
    return bool(user and user.verify(password))
