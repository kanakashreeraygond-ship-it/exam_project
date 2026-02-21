import mysql.connector

def get_connection():
    return mysql.connector.connect(
        host="localhost",
        user="examuser",
        password="exam123",
        database="examprep"
    )
