from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from models import Usuario
import crud

app = FastAPI(title="Gestión de Usuarios API", version="1.0")

# Configurar CORS para permitir peticiones desde Angular
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "API de Gestión de Usuarios funcionando correctamente"}

@app.get("/calderon")
def obtener_nombre_completo():
    return {"nombre_completo": "Sujey Calderón Martínez"}

@app.get("/usuarios")
def listar_usuarios():
    return crud.get_all_users()

@app.post("/usuarios")
def crear_usuario(user: Usuario):
    crud.create_user(user)
    return {"message": "Usuario agregado correctamente"}

@app.put("/usuarios/{id}")
def actualizar_usuario(id: int, user: Usuario):
    crud.update_user(id, user)
    return {"message": f"Usuario {id} actualizado correctamente"}

@app.delete("/usuarios/{id}")
def eliminar_usuario(id: int):
    crud.delete_user(id)
    return {"message": f"Usuario {id} eliminado correctamente"}