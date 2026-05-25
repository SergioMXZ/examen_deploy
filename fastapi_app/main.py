from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, String
from sqlalchemy.orm import sessionmaker, declarative_base

# 1. Conexión a la base de datos (Usando las variables de tu docker-compose)
DATABASE_URL = "postgresql://fastapi_user:secret@db:5432/fastapi_db"
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# 2. Modelo de persistencia (Tabla)
class Registro(Base):
    __tablename__ = "registros"
    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String, index=True)

# Crea la tabla en Postgres si no existe
Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    db = SessionLocal()
    cantidad = db.query(Registro).count()
    db.close()
    return {"mensaje": f"FastAPI conectado a Postgres! Hay {cantidad} registros en la BD."}

@app.post("/agregar/{nombre}")
def add_item(nombre: str):
    db = SessionLocal()
    nuevo = Registro(nombre=nombre)
    db.add(nuevo)
    db.commit()
    db.close()
    return {"status": "ok", "agregado": nombre}
