from flask import Flask, request, jsonify
import mysql.connector
from facenet_pytorch import InceptionResnetV1, MTCNN
from PIL import Image
import torch
import numpy as np
import pymysql
import os
from flask import send_from_directory
from datetime import date
from werkzeug.utils import secure_filename
from datetime import datetime, date, timedelta
from apscheduler.schedulers.background import BackgroundScheduler
from flask_cors import CORS
import uuid
app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})


db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="",
    database="school_db"
)

cursor = db.cursor(dictionary=True)


# Folder to store attendance images
UPLOAD_FOLDER = "attendance_images"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)  # Create folder if not exists

# # =======================
# # Face Models
# # =======================
# # mtcnn = MTCNN(image_size=160, margin=0)

# # =======================
# # Face Models
# # =======================
# mtcnn = MTCNN(image_size=160, margin=0)

# model = InceptionResnetV1(pretrained=None).eval()
# model.load_state_dict(
#     torch.load(
#         "models/20180408-102900-casia-webface.pt",
#         map_location="cpu"
#     )
# )






# =======================
# Face Models
# Face detector
mtcnn = MTCNN(image_size=160, margin=0)

# Model path
MODEL_PATH = os.path.join("models", "20180408-102900-casia-webface.pt")

# Face embedding model
model = InceptionResnetV1(classify=False).eval()

# Load pretrained weights safely
model.load_state_dict(
    torch.load(MODEL_PATH, map_location=torch.device("cpu")),
    strict=False
)
# =================
# Helper Functions
# =======================
# def get_embedding(img_path):
#     img = Image.open(img_path)
#     face = mtcnn(img)
#     if face is None:
#         return None
#     embedding = model(face.unsqueeze(0))
#     return embedding.detach().numpy()[0]



def get_embedding(img_path):
    img = Image.open(img_path).convert("RGB")
    face = mtcnn(img)

    if face is None:
        return None

    with torch.no_grad():
        embedding = model(face.unsqueeze(0))

    return embedding.squeeze(0).numpy()

def get_embedding(img_path):
    img = Image.open(img_path).convert("RGB")
    img = img.resize((512, 512))  # stabilize detection

    face = mtcnn(img)
    if face is None:
        return None

    with torch.no_grad():
        embedding = model(face.unsqueeze(0))

    return embedding.squeeze(0).numpy()


@app.route("/parent/register", methods=["POST"])
def register_parent():
    data = request.json
    query = """INSERT INTO parents
    (username, student_id, email, mobile_number, password)
    VALUES (%s,%s,%s,%s,%s)"""
    cursor.execute(query, (
        data['username'],
        data['student_id'],
        data['email'],
        data['mobile'],
        data['password']
    ))
    db.commit()
    return jsonify({"success": True})

# =======================
# PARENT LOGIN (Uses Students Table)
# =======================
@app.route("/parent/login", methods=["POST"])
def parent_login():
    try:
        data = request.json
        student_id_number = data.get("student_id_number", "").strip()
        password = data.get("password", "").strip()
        
        if not student_id_number or not password:
            return jsonify({"success": False, "message": "Student ID and password required"}), 400
        
        cursor = db.cursor(dictionary=True)
        cursor.execute(
            "SELECT student_id, student_name, student_id_number, email, mobile, location FROM students WHERE student_id_number=%s AND password=%s",
            (student_id_number, password)
        )
        student = cursor.fetchone()
        
        if student:
            return jsonify({
                "success": True,
                "student_id": student["student_id"],
                "student_name": student["student_name"],
                "student_id_number": student["student_id_number"],
                "email": student["email"],
                "mobile": student["mobile"],
                "location": student["location"]
            })
        else:
            return jsonify({"success": False, "message": "Invalid credentials"}), 401
            
    except Exception as e:
        print("Parent login error:", e)
        return jsonify({"success": False, "error": str(e)}), 500


@app.route("/admin/add_incharge", methods=["POST"])
def add_incharge():
    data = request.json
    query = """INSERT INTO incharge
    (incharge_name, incharge_id_num, email, mobile_num, password, description)
    VALUES (%s,%s,%s,%s,%s,%s)"""
    cursor.execute(query, (
        data['incharge_name'],
        data['incharge_id_num'],
        data['email'],
        data['mobile_num'],
        data['password'],
        data['description']
    ))
    db.commit()
    return jsonify({"success": True})


@app.route("/admin/view_incharge", methods=["GET"])
def view_incharge():
    cursor.execute("SELECT * FROM incharge")
    data = cursor.fetchall()
    return jsonify(data)


# UPDATE INCHARGE
# @app.route("/admin/update_incharge/<int:id>", methods=["PUT"])
# def update_incharge(id):
#     data = request.json
#     query = """
#     UPDATE incharge SET
#       incharge_name=%s,
#       email=%s,
#       mobile_num=%s,
#       description=%s
#     WHERE incharge_id=%s
#     """
#     cursor.execute(query, (
#         data['incharge_name'],
#         data['email'],
#         data['mobile_num'],
#         data['description'],
#         id
#     ))
#     db.commit()
#     return jsonify({"success": True})

# UPDATE INCHARGE (ALL FIELDS)
@app.route("/admin/update_incharge/<int:id>", methods=["PUT"])
def update_incharge(id):
    data = request.json
    query = """
    UPDATE incharge SET
      incharge_name=%s,
      incharge_id_num=%s,
      email=%s,
      mobile_num=%s,
      password=%s,
      description=%s
    WHERE incharge_id=%s
    """
    cursor.execute(query, (
        data['incharge_name'],
        data['incharge_id_num'],
        data['email'],
        data['mobile_num'],
        data['password'],
        data['description'],
        id
    ))
    db.commit()
    return jsonify({"success": True})

# DELETE INCHARGE
@app.route("/admin/delete_incharge/<int:id>", methods=["DELETE"])
def delete_incharge(id):
    cursor.execute("DELETE FROM incharge WHERE incharge_id=%s", (id,))
    db.commit()
    return jsonify({"success": True})


@app.route("/incharge/login", methods=["POST"])
def incharge_login():
    data = request.json
    email = data.get("email", "").strip()
    password = data.get("password", "").strip()

    query = """
        SELECT incharge_id, incharge_name, email
        FROM incharge
        WHERE email=%s AND password=%s
    """
    cursor.execute(query, (email, password))
    user = cursor.fetchone()  # returns dict now

    if user:
        return jsonify({
            "success": True,
            "incharge_id": user['incharge_id'],
            "name": user['incharge_name'],
            "email": user['email']
        })
    else:
        return jsonify({
            "success": False,
            "message": "Invalid credentials"
        }), 401










# =======================
# ADD STUDENT (WITH FACE)
# =======================
@app.route("/student/add", methods=["POST"])
def add_student():
    try:
        data = request.form
        file = request.files.get("photo")

        if not file:
            return jsonify({"success": False, "message": "Photo required"}), 400

        os.makedirs("student_photos", exist_ok=True)
        
        # Generate unique filename using UUID to prevent overwrites
        original_ext = os.path.splitext(file.filename)[1] or ".jpg"
        unique_filename = f"student_{uuid.uuid4().hex}{original_ext}"
        img_path = f"student_photos/{unique_filename}"
        
        file.save(img_path)

        embedding = get_embedding(img_path)
        if embedding is None:
            # Delete the saved file if no face detected
            os.remove(img_path)
            return jsonify({"success": False, "message": "No face detected"}), 400

        cursor = db.cursor()
        sql = """
        INSERT INTO students
        (student_name, student_id_number, email, mobile, password, location, description, face_embedding, photo_path)
        VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s)
        """

        cursor.execute(sql, (
            data["student_name"],
            data["student_id_number"],
            data["email"],
            data["mobile"],
            data["password"],
            data["location"],
            data["description"],
            embedding.astype(np.float32).tobytes(),
            img_path
        ))

        db.commit()

        return jsonify({"success": True, "message": "Student added successfully"})

    except Exception as e:
        print("Error adding student:", e)
        return jsonify({"success": False, "error": str(e)}), 500

# =======================
# VIEW STUDENTS
# =======================
@app.route("/students", methods=["GET"])
def view_students():
    try:
        cursor = db.cursor(dictionary=True)
        cursor.execute("""SELECT student_id, student_name, student_id_number, email, mobile, location, description, photo_path
                          FROM students ORDER BY created_at DESC""")
        students = cursor.fetchall()
        for student in students:
            photo_path = student.get("photo_path")
            if photo_path:
                filename = os.path.basename(photo_path)
                student["photo_url"] = request.host_url.rstrip("/") + "/student_photos/" + filename
            else:
                student["photo_url"] = None
        return jsonify({"success": True, "students": students})
    except Exception as e:
        print("Error in /students:", e)
        return jsonify({"success": False, "error": str(e)}), 500


from flask import request

# =======================
# DELETE STUDENT
# =======================
@app.route("/student/delete/<int:id>", methods=["DELETE"])
def delete_student(id):
    try:
        cursor.execute("DELETE FROM students WHERE student_id=%s", (id,))
        db.commit()
        return jsonify({"success": True, "message": "Student deleted"})
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500


# =======================
# UPDATE STUDENT
# =======================
# @app.route("/student/update/<int:id>", methods=["POST"])
# def update_student(id):
#     try:
#         data = request.form
#         file = request.files.get("photo")  # optional

#         # Fields to update (exclude student_id)
#         student_name = data.get("student_name")
#         student_id_number = data.get("student_id_number")
#         email = data.get("email")
#         mobile = data.get("mobile")
#         location = data.get("location")
#         description = data.get("description")

#         if file:
#             os.makedirs("student_photos", exist_ok=True)
#             img_path = f"student_photos/{file.filename}"
#             file.save(img_path)

#             embedding = get_embedding(img_path)
#             if embedding is None:
#                 return jsonify({"success": False, "message": "No face detected"}), 400

#             sql = """
#                 UPDATE students SET
#                     student_name=%s,
#                     student_id_number=%s,
#                     email=%s,
#                     mobile=%s,
#                     location=%s,
#                     description=%s,
#                     face_embedding=%s,
#                     photo_path=%s
#                 WHERE student_id=%s
#             """
#             cursor.execute(sql, (
#                 student_name, student_id_number, email, mobile,
#                 location, description, embedding.astype(np.float32).tobytes(),
#                 img_path, id
#             ))
#         else:
#             sql = """
#                 UPDATE students SET
#                     student_name=%s,
#                     student_id_number=%s,
#                     email=%s,
#                     mobile=%s,
#                     location=%s,
#                     description=%s
#                 WHERE student_id=%s
#             """
#             cursor.execute(sql, (
#                 student_name, student_id_number, email, mobile,
#                 location, description, id
#             ))

#         db.commit()
#         return jsonify({"success": True, "message": "Student updated successfully"})

#     except Exception as e:
#         return jsonify({"success": False, "error": str(e)}), 500
@app.route("/student/update/<int:id>", methods=["POST"])
def update_student(id):
    try:
        data = request.form
        file = request.files.get("photo")  # optional

        # Get fields from form data
        student_name = data.get("student_name")
        student_id_number = data.get("student_id_number")
        email = data.get("email")
        mobile = data.get("mobile")
        location = data.get("location")
        description = data.get("description", "")

        # Validate required fields
        if not all([student_name, student_id_number, email, mobile]):
            return jsonify({"success": False, "error": "Missing required fields"}), 400

        cursor = db.cursor()

        if file:
            os.makedirs("student_photos", exist_ok=True)
            filename = f"{uuid.uuid4()}_{file.filename}"
            img_path = f"student_photos/{filename}"
            file.save(img_path)

            # Get face embedding
            embedding = get_embedding(img_path)
            if embedding is None:
                return jsonify({"success": False, "error": "No face detected in image"}), 400

            sql = """
                UPDATE students SET
                    student_name=%s,
                    student_id_number=%s,
                    email=%s,
                    mobile=%s,
                    location=%s,
                    description=%s,
                    face_embedding=%s,
                    photo_path=%s
                WHERE student_id=%s
            """
            cursor.execute(sql, (
                student_name, student_id_number, email, mobile,
                location, description, embedding.astype(np.float32).tobytes(),
                img_path, id
            ))
        else:
            sql = """
                UPDATE students SET
                    student_name=%s,
                    student_id_number=%s,
                    email=%s,
                    mobile=%s,
                    location=%s,
                    description=%s
                WHERE student_id=%s
            """
            cursor.execute(sql, (
                student_name, student_id_number, email, mobile,
                location, description, id
            ))

        db.commit()
        cursor.close()
        
        return jsonify({"success": True, "message": "Student updated successfully"})

    except Exception as e:
        print(f"Update error: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

# =======================
# INCHARGE: VIEW STUDENTS
# =======================
# @app.route("/incharge/students", methods=["GET"])
# def incharge_view_students():
#     try:
#         cursor = db.cursor(pymysql.cursors.DictCursor)
#         cursor.execute("""
#             SELECT student_id, student_name, student_id_number, email, mobile, location, description, photo_path, created_at
#             FROM students
#             ORDER BY created_at DESC
#         """)
#         students = cursor.fetchall()
#         return jsonify({
#             "success": True,
#             "students": students
#         })
#     except Exception as e:
#         return jsonify({"success": False, "error": str(e)}), 500



@app.route("/incharge/students", methods=["GET"])
def incharge_view_students():
    try:
        cursor = db.cursor(dictionary=True)  # <-- mysql.connector dict cursor

        cursor.execute("""
            SELECT student_id, student_name, student_id_number, email, mobile, location, description, photo_path
            FROM students
            ORDER BY created_at DESC
        """)
        students = cursor.fetchall()  # list of dicts

        # Add photo_url
        for student in students:
            photo_path = student.get("photo_path")
            if photo_path:
                filename = os.path.basename(photo_path)
                student["photo_url"] = request.host_url.rstrip("/") + "/student_photos/" + filename
            else:
                student["photo_url"] = None

        return jsonify({
            "success": True,
            "students": students
        })

    except Exception as e:
        print("Error in /incharge/students:", e)
        return jsonify({"success": False, "error": str(e)}), 500




# =======================
# SERVE STUDENT PHOTOS
# =======================



@app.route('/student_photos/<path:filename>')
def student_photos(filename):
    return send_from_directory('student_photos', filename)






# @app.route("/incharge/attendance/add", methods=["POST"])
# def add_attendance():
#     try:
#         print("Form keys:", request.form.keys())
#         print("Files keys:", request.files.keys())

#         incharge_id = request.form.get("incharge_id")
#         student_id = request.form.get("student_id")
#         file = request.files.get("image")

#         if not file:
#             return jsonify({"success": False, "message": "Image required"}), 400

#         os.makedirs("attendance_images", exist_ok=True)
#         img_path = f"attendance_images/{file.filename}"
#         file.save(img_path)

#         # 🔥 IMPORTANT FIX
#         cursor = db.cursor(dictionary=True)

#         cursor.execute(
#             "SELECT face_embedding FROM students WHERE student_id=%s",
#             (student_id,)
#         )
#         student = cursor.fetchone()

#         if not student:
#             return jsonify({"success": False, "message": "Student not found"}), 404

#         student_embedding = np.frombuffer(
#             student["face_embedding"], dtype=np.float32
#         )

#         uploaded_embedding = get_embedding(img_path)
#         if uploaded_embedding is None:
#             return jsonify({"success": False, "message": "No face detected"}), 400

#         similarity = np.dot(student_embedding, uploaded_embedding) / (
#             np.linalg.norm(student_embedding) * np.linalg.norm(uploaded_embedding)
#         )

#         attendance_status = "present" if similarity > 0.7 else "pending"

#         cursor.execute("""
#             INSERT INTO attendance
#             (incharge_id, student_id, image_path, attendance_status, date)
#             VALUES (%s, %s, %s, %s, %s)
#         """, (incharge_id, student_id, img_path, attendance_status, date.today()))

#         db.commit()

#         return jsonify({
#             "success": True,
#             "attendance_status": attendance_status,
#             "similarity": round(float(similarity), 2)
#         })

#     except Exception as e:
#         print("Attendance error:", e)
#         return jsonify({"success": False, "error": str(e)}), 500



# @app.route("/incharge/attendance/add", methods=["POST"])
# def add_attendance():
#     try:
#         print("REQUEST RECEIVED")
#         print("FORM:", request.form)
#         print("FILES:", request.files)

#         incharge_id = request.form.get("incharge_id")
#         student_id = request.form.get("student_id")
#         image = request.files.get("image")

#         if not incharge_id or not student_id:
#             return jsonify(success=False, message="Missing IDs"), 400

#         if not image:
#             return jsonify(success=False, message="Image not received"), 400

#         filename = secure_filename(image.filename)
#         save_path = os.path.join("uploads", filename)

#         os.makedirs("uploads", exist_ok=True)
#         image.save(save_path)

#         print("IMAGE SAVED:", save_path)

#         attendance_status = "present"

#         # ✅ FIX: Use 'db' instead of 'mysql.connection'
#         cursor = db.cursor()
#         cursor.execute("""
#             INSERT INTO attendance 
#             (incharge_id, student_id, image_path, attendance_status, date)
#             VALUES (%s, %s, %s, %s, CURDATE())
#         """, (incharge_id, student_id, save_path, attendance_status))
#         db.commit()  # ✅ FIX: Use 'db.commit()' instead of 'mysql.connection.commit()'

#         return jsonify(
#             success=True,
#             attendance_status=attendance_status
#         )

#     except Exception as e:
#         print("🔥 SERVER ERROR:", e)
#         return jsonify(success=False, error=str(e)), 500




@app.route("/incharge/attendance/add", methods=["POST"])
def add_attendance():
    try:
        print("REQUEST RECEIVED")
        print("FORM:", request.form)
        print("FILES:", request.files)

        incharge_id = request.form.get("incharge_id")
        student_id = request.form.get("student_id")
        image = request.files.get("image")

        # ✅ ONLY ADDITION
        latitude = request.form.get("latitude")
        longitude = request.form.get("longitude")

        if not incharge_id or not student_id:
            return jsonify({"success": False, "message": "Missing IDs"}), 400

        if not image:
            return jsonify({"success": False, "message": "Image not received"}), 400

        os.makedirs("uploads", exist_ok=True)
        unique_filename = f"{uuid.uuid4()}.jpeg"
        save_path = os.path.join("uploads", unique_filename)
        image.save(save_path)

        print("IMAGE SAVED:", save_path)

        cursor = db.cursor(dictionary=True)
        cursor.execute(
            "SELECT face_embedding FROM students WHERE student_id=%s",
            (student_id,)
        )
        student = cursor.fetchone()

        if not student or not student["face_embedding"]:
            os.remove(save_path)
            return jsonify({"success": False, "message": "Student face not found"}), 400

        student_embedding = np.frombuffer(student["face_embedding"], dtype=np.float32)
        uploaded_embedding = get_embedding(save_path)

        if uploaded_embedding is None:
            os.remove(save_path)
            return jsonify({"success": False, "message": "No face detected"}), 400

        if student_embedding.shape != uploaded_embedding.shape:
            os.remove(save_path)
            return jsonify({"success": False, "message": "Embedding mismatch"}), 400

        similarity = np.dot(student_embedding, uploaded_embedding) / (
            np.linalg.norm(student_embedding) * np.linalg.norm(uploaded_embedding)
        )

        attendance_status = "present" if similarity > 0.6 else "pending"

        insert_cursor = db.cursor()
        insert_cursor.execute("""
            INSERT INTO attendance
            (incharge_id, student_id, image_path, attendance_status, date, latitude, longitude)
            VALUES (%s, %s, %s, %s, CURDATE(), %s, %s)
        """, (
            incharge_id,
            student_id,
            save_path,
            attendance_status,
            latitude,
            longitude
        ))
        db.commit()

        return jsonify({
            "success": True,
            "attendance_status": attendance_status,
            "similarity": round(float(similarity), 2),
            "message": "Attendance marked successfully"
        })

    except Exception as e:
        import traceback
        print("SERVER ERROR:", e)
        traceback.print_exc()
        return jsonify({"success": False, "error": str(e)}), 500



#below is old working code 

# @app.route("/incharge/attendance/add", methods=["POST"])
# def add_attendance():
#     try:
#         print("REQUEST RECEIVED")
#         print("FORM:", request.form)
#         print("FILES:", request.files)

#         incharge_id = request.form.get("incharge_id")
#         student_id = request.form.get("student_id")
#         image = request.files.get("image")

#         if not incharge_id or not student_id:
#             return jsonify({"success": False, "message": "Missing IDs"}), 400

#         if not image:
#             return jsonify({"success": False, "message": "Image not received"}), 400

#         # Save uploaded image with unique filename
#         os.makedirs("uploads", exist_ok=True)
#         unique_filename = f"{uuid.uuid4()}.jpeg"
#         save_path = os.path.join("uploads", unique_filename)
#         image.save(save_path)

#         print("IMAGE SAVED:", save_path)

#         # Get the student's stored face embedding from database
#         cursor = db.cursor(dictionary=True)
#         cursor.execute(
#             "SELECT face_embedding FROM students WHERE student_id=%s",
#             (student_id,)
#         )
#         student = cursor.fetchone()

#         if not student:
#             os.remove(save_path)
#             return jsonify({"success": False, "message": "Student not found"}), 404

#         if not student["face_embedding"]:
#             os.remove(save_path)
#             return jsonify({"success": False, "message": "Student has no registered face"}), 400

#         # Convert stored embedding from bytes to numpy array
#         student_embedding = np.frombuffer(student["face_embedding"], dtype=np.float32)
#         print(f"Student embedding shape: {student_embedding.shape}")

#         # Get embedding from the uploaded attendance image
#         uploaded_embedding = get_embedding(save_path)
        
#         if uploaded_embedding is None:
#             os.remove(save_path)
#             return jsonify({"success": False, "message": "No face detected in uploaded image"}), 400

#         print(f"Uploaded embedding shape: {uploaded_embedding.shape}")

#         # Ensure embeddings have same shape
#         if student_embedding.shape != uploaded_embedding.shape:
#             os.remove(save_path)
#             return jsonify({
#                 "success": False, 
#                 "message": f"Embedding dimension mismatch: stored={student_embedding.shape}, uploaded={uploaded_embedding.shape}"
#             }), 400

#         # Compare faces using cosine similarity
#         similarity = np.dot(student_embedding, uploaded_embedding) / (
#             np.linalg.norm(student_embedding) * np.linalg.norm(uploaded_embedding)
#         )

#         print(f"Face similarity score: {similarity}")

#         # Threshold: 0.6 for match
#         attendance_status = "present" if similarity > 0.6 else "pending"

#         # Insert attendance record
#         insert_cursor = db.cursor()
#         insert_cursor.execute("""
#             INSERT INTO attendance 
#             (incharge_id, student_id, image_path, attendance_status, date)
#             VALUES (%s, %s, %s, %s, CURDATE())
#         """, (incharge_id, student_id, save_path, attendance_status))
#         db.commit()

#         return jsonify({
#             "success": True,
#             "attendance_status": attendance_status,
#             "similarity": round(float(similarity), 2),
#             "message": f"Face match: {round(float(similarity) * 100, 1)}%"
#         })

#     except Exception as e:
#         import traceback
#         print("SERVER ERROR:", str(e))
#         traceback.print_exc()  # Print full stack trace
#         return jsonify({"success": False, "error": str(e)}), 500




@app.route('/attendance_images/<path:filename>')
def attendance_images(filename):
    return send_from_directory('attendance_images', filename)




# Add this after your other routes

# =======================
# SHARE LOCATION
# =======================
# =======================
# SHARE LOCATION (Admin Only - No incharge_id)
# =======================
@app.route("/share-location", methods=["POST"])
def share_location():
    try:
        data = request.json
        latitude = data.get("latitude")
        longitude = data.get("longitude")
        
        print(f"Share location - lat: {latitude}, lng: {longitude}")
        
        if latitude is None or longitude is None:
            return jsonify({"success": False, "message": "Missing coordinates"}), 400
        
        today = date.today()
        
        # Check if there's already a location for today (admin only, so no incharge_id check)
        cursor = db.cursor(dictionary=True)
        cursor.execute(
            "SELECT location_id FROM location WHERE sharing_date = %s LIMIT 1",
            (today,)
        )
        existing = cursor.fetchone()
        cursor.close()  # Close cursor after use
        
        if existing:
            # Update existing location
            update_cursor = db.cursor()
            update_cursor.execute("""
                UPDATE location 
                SET latitude = %s, longitude = %s, is_active = 1, last_updated = NOW()
                WHERE location_id = %s
            """, (latitude, longitude, existing['location_id']))
            update_cursor.close()
            print(f"Updated existing location_id: {existing['location_id']}")
        else:
            # Insert new location entry for today (no incharge_id)
            insert_cursor = db.cursor()
            insert_cursor.execute("""
                INSERT INTO location (latitude, longitude, sharing_date, is_active)
                VALUES (%s, %s, %s, 1)
            """, (latitude, longitude, today))
            insert_cursor.close()
            print(f"Inserted new location for today")
        
        db.commit()
        
        return jsonify({
            "success": True,
            "message": "Location shared successfully",
            "expires_at": "midnight"
        })
        
    except Exception as e:
        import traceback
        print("Location error:", str(e))
        traceback.print_exc()
        try:
            db.rollback()
        except:
            pass
        return jsonify({"success": False, "error": str(e)}), 500


# =======================
# UPDATE LOCATION
# =======================
# =======================
# UPDATE LOCATION (Admin Only - No incharge_id)
# =======================
@app.route("/update-location", methods=["POST"])
def update_location():
    try:
        data = request.json
        latitude = data.get("latitude")
        longitude = data.get("longitude")
        
        if latitude is None or longitude is None:
            return jsonify({"success": False, "message": "Missing coordinates"}), 400
        
        today = date.today()
        
        cursor = db.cursor(dictionary=True)
        cursor.execute(
            "SELECT location_id, is_active FROM location WHERE sharing_date = %s LIMIT 1",
            (today,)
        )
        existing = cursor.fetchone()
        cursor.close()
        
        if not existing:
            return jsonify({"success": False, "message": "No location entry found", "should_stop": True}), 400
        
        if not existing['is_active']:
            return jsonify({"success": False, "message": "Location sharing not active", "should_stop": True}), 400
        
        # Update location
        update_cursor = db.cursor()
        update_cursor.execute("""
            UPDATE location 
            SET latitude = %s, longitude = %s, last_updated = NOW()
            WHERE location_id = %s
        """, (latitude, longitude, existing['location_id']))
        update_cursor.close()
        
        db.commit()
        
        return jsonify({"success": True, "message": "Location updated"})
        
    except Exception as e:
        print("Update location error:", e)
        db.rollback()
        return jsonify({"success": False, "error": str(e)}), 500
    
    
# =======================
# CHECK LOCATION STATUS
# =======================
@app.route("/location-status", methods=["GET"])
def location_status():
    try:
        incharge_id = request.args.get("incharge_id")
        today = date.today()
        
        cursor = db.cursor(dictionary=True)
        cursor.execute(
            "SELECT * FROM location WHERE sharing_date = %s AND (incharge_id = %s OR incharge_id IS NULL) AND is_active = 1 LIMIT 1",
            (today, incharge_id)
        )
        location = cursor.fetchone()
        
        if location:
            return jsonify({
                "success": True,
                "is_sharing": True,
                "latitude": float(location['latitude']),
                "longitude": float(location['longitude']),
                "last_updated": str(location['last_updated'])
            })
        else:
            return jsonify({
                "success": True,
                "is_sharing": False
            })
            
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500


# =======================
# GET CURRENT LOCATION (for parents/admin)
# =======================
@app.route("/get-location", methods=["GET"])
def get_location():
    try:
        today = date.today()
        
        cursor = db.cursor(dictionary=True)
        cursor.execute(
            "SELECT latitude, longitude, last_updated FROM location WHERE sharing_date = %s AND is_active = 1 ORDER BY last_updated DESC LIMIT 1",
            (today,)
        )
        location = cursor.fetchone()
        
        if location:
            return jsonify({
                "success": True,
                "latitude": float(location['latitude']),
                "longitude": float(location['longitude']),
                "last_updated": str(location['last_updated'])
            })
        else:
            return jsonify({
                "success": False,
                "message": "No active location sharing today"
            })
            
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500


# =======================
# STOP LOCATION SHARING (manual stop)
# =======================
@app.route("/stop-location", methods=["POST"])
def stop_location():
    try:
        today = date.today()
        
        cursor = db.cursor()
        cursor.execute(
            "UPDATE location SET is_active = 0 WHERE sharing_date = %s",
            (today,)
        )
        cursor.close()
        db.commit()
        
        return jsonify({"success": True, "message": "Location sharing stopped"})
        
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500



# =======================
# PARENT: VIEW CHILD'S ATTENDANCE
# =======================
# @app.route("/parent/attendance/<int:student_id>", methods=["GET"])
# def parent_view_attendance(student_id):
#     try:
#         cursor = db.cursor(dictionary=True)
#         cursor.execute("""
#             SELECT 
#                 a.attendance_id,
#                 a.attendance_status,
#                 a.date,
#                 a.created_at,
#                 s.student_name,
#                 s.student_id_number
#             FROM attendance a
#             JOIN students s ON a.student_id = s.student_id
#             WHERE a.student_id = %s
#             ORDER BY a.date DESC, a.created_at DESC
#         """, (student_id,))
        
#         attendance_records = cursor.fetchall()
        
#         # Convert date objects to strings
#         for record in attendance_records:
#             if record.get('date'):
#                 record['date'] = record['date'].strftime('%Y-%m-%d')
#             if record.get('created_at'):
#                 record['created_at'] = record['created_at'].strftime('%Y-%m-%d %H:%M:%S')
        
#         return jsonify({
#             "success": True,
#             "attendance": attendance_records
#         })
        
#     except Exception as e:
#         print("Parent attendance error:", e)
#         return jsonify({"success": False, "error": str(e)}), 500


@app.route("/parent/attendance/<int:student_id>", methods=["GET"])
def parent_view_attendance(student_id):
    try:
        cursor = db.cursor(dictionary=True)
        cursor.execute("""
            SELECT 
                a.attendance_id,
                a.attendance_status,
                a.date,
                a.created_at,
                a.latitude,
                a.longitude,
                s.student_name,
                s.student_id_number
            FROM attendance a
            JOIN students s ON a.student_id = s.student_id
            WHERE a.student_id = %s
            ORDER BY a.date DESC, a.created_at DESC
        """, (student_id,))
        
        attendance_records = cursor.fetchall()

        for record in attendance_records:
            if record.get('date'):
                record['date'] = record['date'].strftime('%Y-%m-%d')
            if record.get('created_at'):
                record['created_at'] = record['created_at'].strftime('%Y-%m-%d %H:%M:%S')

            # ✅ Ensure JSON-friendly values
            record['latitude'] = float(record['latitude']) if record['latitude'] else None
            record['longitude'] = float(record['longitude']) if record['longitude'] else None
        
        return jsonify({
            "success": True,
            "attendance": attendance_records
        })

    except Exception as e:
        print("Parent attendance error:", e)
        return jsonify({"success": False, "error": str(e)}), 500


# =======================
# PARENT: VIEW BUS LOCATION
# =======================
@app.route("/parent/bus-location", methods=["GET"])
def parent_view_bus_location():
    try:
        cursor = db.cursor(dictionary=True)
        
        # Get today's active location
        today = date.today()
        cursor.execute("""
            SELECT 
                location_id,
                latitude,
                longitude,
                sharing_date,
                last_updated,
                is_active
            FROM location
            WHERE sharing_date = %s AND is_active = 1
            ORDER BY last_updated DESC
            LIMIT 1
        """, (today,))
        
        location = cursor.fetchone()
        
        if location:
            # Convert Decimal to float and datetime to string
            return jsonify({
                "success": True,
                "location": {
                    "latitude": float(location['latitude']),
                    "longitude": float(location['longitude']),
                    "sharing_date": location['sharing_date'].strftime('%Y-%m-%d'),
                    "last_updated": location['last_updated'].strftime('%Y-%m-%d %H:%M:%S'),
                    "is_active": bool(location['is_active'])
                }
            })
        else:
            return jsonify({
                "success": False,
                "message": "No active bus location available today"
            })
        
    except Exception as e:
        print("Bus location error:", e)
        return jsonify({"success": False, "error": str(e)}), 500






# ========================
# PARENT: VIEW EVENING ATTENDANCE
# ========================
@app.route("/parent/evening-attendance/<int:student_id>", methods=["GET"])
def parent_view_evening_attendance(student_id):
    try:
        cursor = db.cursor(dictionary=True)
        cursor.execute("""
            SELECT 
                a.attendance_id,
                a.attendance_status,
                a.date,
                a.created_at,
                a.latitude,
                a.longitude,
                s.student_name,
                s.student_id_number
            FROM evening_attendance a
            JOIN students s ON a.student_id = s.student_id
            WHERE a.student_id = %s
            ORDER BY a.date DESC, a.created_at DESC
        """, (student_id,))
        
        attendance_records = cursor.fetchall()
        
        # Convert date objects to strings and Decimal to float
        for record in attendance_records:
            if record.get('date'):
                record['date'] = record['date'].strftime('%Y-%m-%d')
            if record.get('created_at'):
                record['created_at'] = record['created_at'].strftime('%Y-%m-%d %H:%M:%S')
            if record.get('latitude'):
                record['latitude'] = float(record['latitude'])
            if record.get('longitude'):
                record['longitude'] = float(record['longitude'])
        
        return jsonify({
            "success": True,
            "evening_attendance": attendance_records
        })
        
    except Exception as e:
        print("Parent evening attendance error:", e)
        return jsonify({"success": False, "error": str(e)}), 500




# updation evening attendance 


UPLOAD_FOLDER = 'uploads'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


def get_embedding_from_image(image_path):
    """Extract face embedding from image using Facenet model"""
    try:
        img = Image.open(image_path).convert("RGB")
        img = img.resize((512, 512))  # stabilize detection
        
        face = mtcnn(img)
        if face is None:
            return None
        
        with torch.no_grad():
            embedding = model(face.unsqueeze(0))
        
        return embedding.squeeze(0).numpy()
    except Exception as e:
        print(f"Error extracting embedding: {str(e)}")
        return None


def compare_embeddings(embedding1, embedding2, threshold=0.6):
    """Compare two embeddings and return similarity score"""
    try:
        # Normalize embeddings
        e1 = embedding1.astype(np.float32)
        e2 = embedding2.astype(np.float32)
        
        # Calculate cosine similarity
        norm1 = np.linalg.norm(e1)
        norm2 = np.linalg.norm(e2)
        
        if norm1 == 0 or norm2 == 0:
            return 0
        
        similarity = np.dot(e1, e2) / (norm1 * norm2)
        return float(similarity)
    except Exception as e:
        print(f"Error comparing embeddings: {str(e)}")
        return 0

# @app.route('/incharge/evening-attendance/add', methods=['POST'])
# def add_evening_attendance():
#     try:
#         incharge_id = request.form.get('incharge_id')
#         student_id = request.form.get('student_id')
#         image = request.files.get('image')
        
#         if not all([incharge_id, student_id, image]):
#             return jsonify({'success': False, 'error': 'Missing required fields'}), 400
        
#         # Save image
#         filename = f"{uuid.uuid4()}.{image.filename.split('.')[-1]}"
#         image_path = os.path.join(UPLOAD_FOLDER, filename)
#         image.save(image_path)
        
#         # Get student's stored embedding from database
#         cursor = db.cursor()
#         cursor.execute('SELECT face_embedding FROM students WHERE student_id = %s', (student_id,))
#         student_data = cursor.fetchone()
        
#         if not student_data:
#             return jsonify({'success': False, 'error': 'Student not found'}), 404
        
#         stored_embedding = np.frombuffer(student_data[0], dtype=np.float32)
        
#         # Get embedding from captured image
#         captured_embedding = get_embedding_from_image(image_path)
        
#         if captured_embedding is None:
#             return jsonify({'success': False, 'error': 'Could not extract face from image'}), 400
        
#         # Compare embeddings
#         similarity = compare_embeddings(stored_embedding, captured_embedding)
        
#         # Set attendance status based on similarity
#         threshold = 0.6  # Adjust this value based on your accuracy needs
#         attendance_status = 'present' if similarity >= threshold else 'pending'
        
#         today_date = datetime.now().date()
        
#         # Insert into evening_attendance table
#         cursor.execute('''
#             INSERT INTO evening_attendance (incharge_id, student_id, image_path, attendance_status, date)
#             VALUES (%s, %s, %s, %s, %s)
#         ''', (incharge_id, student_id, image_path, attendance_status, today_date))
        
#         db.commit()
#         cursor.close()
        
#         return jsonify({
#             'success': True,
#             'message': 'Evening attendance recorded' if attendance_status == 'present' else 'Face verification pending - Manual review required',
#             'attendance_status': attendance_status,
#             'similarity_score': float(similarity)
#         }), 200
        
#     except Exception as e:
#         print(f"Error: {str(e)}")
#         return jsonify({'success': False, 'error': str(e)}), 500


@app.route('/incharge/evening-attendance/add', methods=['POST'])
def add_evening_attendance():
    try:
        incharge_id = request.form.get('incharge_id')
        student_id = request.form.get('student_id')
        image = request.files.get('image')

        # 🔹 NEW: get location
        latitude = request.form.get('latitude')
        longitude = request.form.get('longitude')
        
        if not all([incharge_id, student_id, image]):
            return jsonify({'success': False, 'error': 'Missing required fields'}), 400
        
        # Save image
        filename = f"{uuid.uuid4()}.{image.filename.split('.')[-1]}"
        image_path = os.path.join(UPLOAD_FOLDER, filename)
        image.save(image_path)
        
        # Get student's stored embedding from database
        cursor = db.cursor()
        cursor.execute(
            'SELECT face_embedding FROM students WHERE student_id = %s',
            (student_id,)
        )
        student_data = cursor.fetchone()
        
        if not student_data:
            return jsonify({'success': False, 'error': 'Student not found'}), 404
        
        stored_embedding = np.frombuffer(student_data[0], dtype=np.float32)
        
        # Get embedding from captured image
        captured_embedding = get_embedding_from_image(image_path)
        
        if captured_embedding is None:
            return jsonify({'success': False, 'error': 'Could not extract face from image'}), 400
        
        # Compare embeddings
        similarity = compare_embeddings(stored_embedding, captured_embedding)
        
        # Attendance decision
        threshold = 0.6
        attendance_status = 'present' if similarity >= threshold else 'pending'
        
        today_date = datetime.now().date()
        
        # 🔹 UPDATED INSERT (ONLY ADDING lat/long)
        cursor.execute('''
            INSERT INTO evening_attendance
            (incharge_id, student_id, image_path, attendance_status, date, latitude, longitude)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
        ''', (
            incharge_id,
            student_id,
            image_path,
            attendance_status,
            today_date,
            latitude,
            longitude
        ))
        
        db.commit()
        cursor.close()
        
        return jsonify({
            'success': True,
            'message': 'Evening attendance recorded'
                if attendance_status == 'present'
                else 'Face verification pending - Manual review required',
            'attendance_status': attendance_status,
            'similarity_score': float(similarity)
        }), 200
        
    except Exception as e:
        print(f"Error: {str(e)}")
        return jsonify({'success': False, 'error': str(e)}), 500



if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
