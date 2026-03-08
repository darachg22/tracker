import mysql.connector

try:
    # First connect without database to create it
    conn = mysql.connector.connect(
        host="localhost",
        user="root",
        password="darachg22"
    )
    cursor = conn.cursor()
    cursor.execute("CREATE DATABASE IF NOT EXISTS mydb")
    cursor.close()
    conn.close()

    # Now connect to mydb and create tables
    conn = mysql.connector.connect(
        host="localhost",
        user="root",
        password="darachg22",
        database="mydb"
    )
    cursor = conn.cursor()
    cursor.execute("""
            CREATE TABLE IF NOT EXISTS Users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                username VARCHAR(50) UNIQUE NOT NULL,
                first_name VARCHAR(100),
                password VARCHAR(255) NOT NULL,
                role ENUM('student', 'teacher', 'owner') NOT NULL DEFAULT 'student',
                sex VARCHAR(20),
                date_of_birth DATE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS Checkins (
        idCheckins INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        mood VARCHAR(50) NOT NULL,
        sleep FLOAT NOT NULL,
        stress INT NOT NULL,
        exercise TINYINT(1) NOT NULL,
        excluded TINYINT(1) NOT NULL,
        talk TINYINT(1) NOT NULL,
        water INT NOT NULL DEFAULT 0,
        period TINYINT(1) DEFAULT 0,
        created_at DATETIME NOT NULL,
        FOREIGN KEY (user_id) REFERENCES Users(idUsers)
    )
    """)
    
    # Safely alter tables if they already exist
    try:
        cursor.execute("ALTER TABLE Users ADD COLUMN sex ENUM('Male', 'Female', 'Prefer not to say') DEFAULT 'Prefer not to say'")
    except mysql.connector.Error as err:
        pass # Column already exists
        
    try:
        cursor.execute("ALTER TABLE Users ADD COLUMN first_name VARCHAR(100)")
    except mysql.connector.Error as err:
        pass # Column already exists
        
    try:
        cursor.execute("ALTER TABLE Users ADD COLUMN date_of_birth DATE")
    except mysql.connector.Error as err:
        pass # Column already exists
        
    try:
        cursor.execute("ALTER TABLE Checkins ADD COLUMN period TINYINT(1) DEFAULT 0")
    except mysql.connector.Error as err:
        pass # Column already exists
        
    try:
        cursor.execute("ALTER TABLE Checkins ADD COLUMN steps INT DEFAULT 0")
    except mysql.connector.Error as err:
        pass # Column already exists
    # Insert a fake user so the app works since user_id is hardcoded to 1
    cursor.execute("""
    INSERT IGNORE INTO Users (idUsers, username, email, password, role) VALUES (1, 'demo', 'demo@example.com', 'password', 'student')
    """)
    # Insert the owner account
    cursor.execute("""
    INSERT IGNORE INTO Users (username, email, password, role) VALUES ('owner', 'owner@example.com', 'ownerpassword', 'owner')
    """)
    conn.commit()
    cursor.close()
    conn.close()
    print("Database initialized successfully")
except Exception as e:
    print(f"Error initializing database: {e}")
