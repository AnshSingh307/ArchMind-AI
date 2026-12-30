from sqlalchemy import create_engine
engine = create_engine('sqlite:///store.db')
def get_session():
    return engine.connect()
