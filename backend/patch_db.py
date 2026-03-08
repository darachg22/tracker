import mysql.connector

try:
    conn = mysql.connector.connect(host='localhost', user='root', password='darachg22', database='mydb')
    cursor = conn.cursor()
    cursor.execute("UPDATE Checkins SET mood='amazing' WHERE mood='happy'")
    cursor.execute("UPDATE Checkins SET mood='good' WHERE mood IN ('good', 'neutral')")
    cursor.execute("UPDATE Checkins SET mood='low' WHERE mood='sad'")
    cursor.execute("UPDATE Checkins SET mood='struggling' WHERE mood IN ('stressed', 'anxious')")
    conn.commit()
    print("Database patched successfully. Old moods mapped to Bloom theme.")
except Exception as e:
    print(f"Error: {e}")
finally:
    if 'cursor' in locals(): cursor.close()
    if 'conn' in locals(): conn.close()
