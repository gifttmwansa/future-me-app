from fastapi import FastAPI
from pydantic import BaseModel

from database import SessionLocal, engine
from models import Base, LetterDB

app = FastAPI()

Base.metadata.create_all(bind = engine)

class Letter(BaseModel):
    title: str
    content: str
    open_date: str

@app.get("/")
def home():
    return {"message": "Future Me API"}

@app.post("/letters")
def create_letter(letter:Letter):
    db = SessionLocal()
    new_letter = LetterDB(
        title = letter.title,
        content = letter.content,
        open_date = letter.open_date
    )

    db.add(new_letter)
    db.commit()
    db.refresh(new_letter)

    return new_letter


@app.get("/letters")
def get_letters():
    db = SessionLocal()
    letters = db.query(LetterDB).all()

    return letters

@app.get("/letters/{letter_id}")
def get_letter(letter_id: int):

    db = SessionLocal()

    letter = db.query(LetterDB).filter(
        LetterDB.id == letter_id
    ).first()

    return letter


    