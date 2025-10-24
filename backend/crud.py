from database import get_connection
from models import Usuario

def get_all_users():
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM usuarios")
    users = cursor.fetchall()
    cursor.close()
    conn.close()
    return users

def create_user(user: Usuario):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO usuarios (nombre, apellidos, edad) VALUES (%s, %s, %s)",
        (user.nombre, user.apellidos, user.edad)
    )
    conn.commit()
    cursor.close()
    conn.close()

def update_user(id: int, user: Usuario):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        "UPDATE usuarios SET nombre=%s, apellidos=%s, edad=%s WHERE id=%s",
        (user.nombre, user.apellidos, user.edad, id)
    )
    conn.commit()
    cursor.close()
    conn.close()

def delete_user(id: int):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM usuarios WHERE id=%s", (id,))
    conn.commit()
    cursor.close()
    conn.close()