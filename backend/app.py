
from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
from datetime import datetime

app = Flask(__name__)
CORS(app)

def get_db_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="darachg22",   
        database="mydb"
    )

@app.route('/api/register', methods=['POST'])
def register():
    data = request.json
    username = data.get('username')
    email = data.get('email')
    password = data.get('password')
    first_name = data.get('first_name', '')
    role = data.get('role', 'student') # Default to student if not provided
    sex = data.get('sex', 'Prefer not to say')
    date_of_birth_str = data.get('date_of_birth')

    if not username or not email or not password or not first_name or not date_of_birth_str:
        return jsonify({'message': 'Username, email, first name, password, and Date of Birth are required', 'status': 'error'}), 400

    # Calculate Age
    try:
        dob = datetime.strptime(date_of_birth_str, '%Y-%m-%d').date()
        today = datetime.today().date()
        age = today.year - dob.year - ((today.month, today.day) < (dob.month, dob.day))
    except ValueError:
        return jsonify({'message': 'Invalid Date of Birth format. Use YYYY-MM-DD', 'status': 'error'}), 400

    # Enforce Age Restrictions
    if role == 'student' and age >= 18:
        return jsonify({'message': 'Students must be under 18 years old.', 'status': 'error'}), 400
    if role in ['teacher', 'owner'] and age < 20:
        return jsonify({'message': f'{role.capitalize()}s must be at least 20 years old.', 'status': 'error'}), 400


    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute(
            "INSERT INTO Users (username, email, password, first_name, role, sex, date_of_birth) VALUES (%s, %s, %s, %s, %s, %s, %s)",
            (username, email, password, first_name, role, sex, date_of_birth_str)
        )
        conn.commit()
        return jsonify({'message': 'User registered successfully', 'status': 'success'})
    except mysql.connector.Error as err:
        return jsonify({'status': 'error', 'message': str(err)})
    finally:
        cursor.close()
        conn.close()

@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    identifier = data['identifier']
    password = data['password']

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM Users WHERE (email=%s OR username=%s) AND password=%s", (identifier, identifier, password))
    user = cursor.fetchone()
    cursor.close()
    conn.close()

    if user:
        return jsonify({
            'status': 'success', 
            'user': {
                'id': user['idUsers'], 
                'username': user['username'], 
                'first_name': user.get('first_name'),
                'role': user['role'],
                'sex': user.get('sex', 'Prefer not to say')
            }
        })
    return jsonify({'status': 'error', 'message': 'Invalid credentials'})

@app.route('/api/checkin', methods=['POST'])
def submit_checkin():
    data = request.json
    user_id = data['user_id']
    mood = data['mood']
    sleep = data['sleep']
    stress = data['stress']
    exercise = data['exercise']
    excluded = data['excluded']
    talk = data['talk']
    water = data.get('water', 0)
    period = data.get('period', 0)
    steps = data.get('steps', 0)

    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute(
            "INSERT INTO Checkins (user_id, mood, sleep, stress, exercise, excluded, talk, water, period, steps, created_at) "
            "VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)",
            (user_id, mood, sleep, stress, exercise, excluded, talk, water, period, steps, datetime.now())
        )
        conn.commit()
        return jsonify({'status': 'success'})
    except mysql.connector.Error as err:
        return jsonify({'status': 'error', 'message': str(err)})
    finally:
        cursor.close()
        conn.close()

@app.route('/api/checkins/<int:user_id>', methods=['GET'])
def get_checkins(user_id):
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM Checkins WHERE user_id=%s ORDER BY created_at DESC", (user_id,))
    checkins = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(checkins)

@app.route('/api/all-checkins', methods=['GET'])
def get_all_checkins():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("""
        SELECT c.*, u.username, u.email 
        FROM Checkins c
        JOIN Users u ON c.user_id = u.idUsers
        ORDER BY c.created_at DESC
    """)
    checkins = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(checkins)

@app.route('/api/users', methods=['GET'])
def get_all_users():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    try:
        # Exclude passwords from the bulk fetch for security
        cursor.execute("SELECT idUsers, username, first_name, email, role, sex FROM Users ORDER BY idUsers DESC")
        users = cursor.fetchall()
        return jsonify(users)
    finally:
        cursor.close()
        conn.close()

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0')
