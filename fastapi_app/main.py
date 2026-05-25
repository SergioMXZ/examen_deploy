from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, String, DateTime
from sqlalchemy.orm import sessionmaker, declarative_base
from datetime import datetime
from pydantic import BaseModel

# 1. Conexión a la base de datos
DATABASE_URL = "postgresql://fastapi_user:secret@db:5432/fastapi_db"
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


# 2. Modelo de persistencia
class Registro(Base):
    __tablename__ = "registros"
    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String, index=True)
    descripcion = Column(String, nullable=True)
    fecha_creacion = Column(DateTime, default=datetime.utcnow)


# Crea la tabla en Postgres si no existe
Base.metadata.create_all(bind=engine)

app = FastAPI(title="FastAPI Registros", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Schemas
class RegistroCreate(BaseModel):
    nombre: str
    descripcion: str = ""


class RegistroResponse(BaseModel):
    id: int
    nombre: str
    descripcion: str | None
    fecha_creacion: datetime

    class Config:
        from_attributes = True


@app.get("/")
def read_root():
    db = SessionLocal()
    cantidad = db.query(Registro).count()
    db.close()
    return {"mensaje": f"FastAPI conectado a Postgres! Hay {cantidad} registros en la BD."}


@app.get("/registros", response_model=list[RegistroResponse])
def listar_registros():
    db = SessionLocal()
    registros = db.query(Registro).order_by(Registro.id.desc()).all()
    db.close()
    return registros


@app.post("/registros", response_model=RegistroResponse)
def crear_registro(data: RegistroCreate):
    db = SessionLocal()
    nuevo = Registro(nombre=data.nombre, descripcion=data.descripcion)
    db.add(nuevo)
    db.commit()
    db.refresh(nuevo)
    db.close()
    return nuevo


@app.delete("/registros/{registro_id}")
def eliminar_registro(registro_id: int):
    db = SessionLocal()
    registro = db.query(Registro).filter(Registro.id == registro_id).first()
    if not registro:
        db.close()
        raise HTTPException(status_code=404, detail="Registro no encontrado")
    db.delete(registro)
    db.commit()
    db.close()
    return {"status": "ok", "eliminado": registro_id}


# Mantener compatibilidad con endpoint anterior
@app.post("/agregar/{nombre}")
def add_item(nombre: str):
    db = SessionLocal()
    nuevo = Registro(nombre=nombre, descripcion="Agregado via endpoint legacy")
    db.add(nuevo)
    db.commit()
    db.close()
    return {"status": "ok", "agregado": nombre}
