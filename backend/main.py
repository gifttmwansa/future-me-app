from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from database import SessionLocal, engine
from models import Base, LetterDB

app = FastAPI()

origins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
]


app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

class Letter(BaseModel):
    title: str
    content: str
    open_date: str

@app.get("/")
def home():
    return {"message": "Future Me API"}

@app.post("/letters")
def create_letter(letter: Letter):
    db = SessionLocal()
    new_letter = LetterDB(
        title=letter.title,
        content=letter.content,
        open_date=letter.open_date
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
    letter = db.query(LetterDB).filter(LetterDB.id == letter_id).first()
    return letter


    