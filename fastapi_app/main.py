from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, String, DateTime
from sqlalchemy.orm import sessionmaker, declarative_base
from datetime import datetime
from pydantic import BaseModel
from typing import Optional

# 1. Conexión a la base de datos
DATABASE_URL = "postgresql://fastapi_user:secret@db:5432/fastapi_db"
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


# 2. Modelo de persistencia
class Jugador(Base):
    __tablename__ = "jugadores"
    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String, index=True)
    equipo = Column(String, nullable=True)
    posicion = Column(String, nullable=True)
    numero = Column(Integer, nullable=True)
    fecha_registro = Column(DateTime, nullable=True, default=datetime.utcnow)


# Crea la tabla en Postgres si no existe
Base.metadata.create_all(bind=engine)

# Seed: insertar datos de ejemplo si la tabla está vacía
def seed_data():
    db = SessionLocal()
    try:
        if db.query(Jugador).count() == 0:
            ejemplos = [
                Jugador(nombre="Lionel Messi", equipo="Inter Miami", posicion="Delantero", numero=10, fecha_registro=datetime.utcnow()),
                Jugador(nombre="Cristiano Ronaldo", equipo="Al Nassr", posicion="Delantero", numero=7, fecha_registro=datetime.utcnow()),
                Jugador(nombre="Andrés Iniesta", equipo="Emirates Club", posicion="Mediocampista", numero=8, fecha_registro=datetime.utcnow()),
            ]
            db.add_all(ejemplos)
            db.commit()
    finally:
        db.close()

seed_data()

app = FastAPI(title="⚽ API Futbol - Gestión de Jugadores", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Schemas
class JugadorCreate(BaseModel):
    nombre: str
    equipo: str = ""
    posicion: str = ""
    numero: int = 0


class JugadorResponse(BaseModel):
    id: int
    nombre: str
    equipo: Optional[str] = None
    posicion: Optional[str] = None
    numero: Optional[int] = None
    fecha_registro: Optional[datetime] = None

    class Config:
        from_attributes = True


@app.get("/")
def read_root():
    db = SessionLocal()
    try:
        cantidad = db.query(Jugador).count()
        return {"mensaje": f"⚽ API Futbol conectada! Hay {cantidad} jugadores registrados."}
    finally:
        db.close()


@app.get("/jugadores", response_model=list[JugadorResponse])
def listar_jugadores():
    db = SessionLocal()
    try:
        jugadores = db.query(Jugador).order_by(Jugador.id.desc()).all()
        return jugadores
    finally:
        db.close()


@app.post("/jugadores", response_model=JugadorResponse)
def crear_jugador(data: JugadorCreate):
    db = SessionLocal()
    try:
        nuevo = Jugador(
            nombre=data.nombre,
            equipo=data.equipo,
            posicion=data.posicion,
            numero=data.numero,
            fecha_registro=datetime.utcnow()
        )
        db.add(nuevo)
        db.commit()
        db.refresh(nuevo)
        return nuevo
    finally:
        db.close()


@app.delete("/jugadores/{jugador_id}")
def eliminar_jugador(jugador_id: int):
    db = SessionLocal()
    try:
        jugador = db.query(Jugador).filter(Jugador.id == jugador_id).first()
        if not jugador:
            raise HTTPException(status_code=404, detail="Jugador no encontrado")
        db.delete(jugador)
        db.commit()
        return {"status": "ok", "eliminado": jugador_id}
    finally:
        db.close()


@app.get("/stats")
def estadisticas():
    db = SessionLocal()
    try:
        total = db.query(Jugador).count()
        equipos = db.query(Jugador.equipo).distinct().count()
        return {"total_jugadores": total, "total_equipos": equipos}
    finally:
        db.close()
