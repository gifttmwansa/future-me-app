from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base

Base = declarative_base()

class LetterDB(Base):
    __tablename__ = "letters"

    id = Column(Integer, primary_key = True, index = True)
    title = Column(String)
    content = Column(String)
    open_date = Column(String)












