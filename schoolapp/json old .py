# @app.route("/student/update/<int:id>", methods=["POST"])
# def update_student(id):
#     try:
#         data = request.form
#         file = request.files.get("photo")  # optional

#         # Get fields from form data
#         student_name = data.get("student_name")
#         student_id_number = data.get("student_id_number")
#         email = data.get("email")
#         mobile = data.get("mobile")
#         location = data.get("location")
#         description = data.get("description", "")

#         # Validate required fields
#         if not all([student_name, student_id_number, email, mobile]):
#             return jsonify({"success": False, "error": "Missing required fields"}), 400

#         cursor = db.cursor()

#         if file:
#             os.makedirs("student_photos", exist_ok=True)
#             filename = f"{uuid.uuid4()}_{file.filename}"
#             img_path = f"student_photos/{filename}"
#             file.save(img_path)

#             # Get face embedding
#             embedding = get_embedding(img_path)
#             if embedding is None:
#                 return jsonify({"success": False, "error": "No face detected in image"}), 400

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
#         cursor.close()
        
#         return jsonify({"success": True, "message": "Student updated successfully"})

#     except Exception as e:
#         print(f"Update error: {str(e)}")
#         return jsonify({"success": False, "error": str(e)}), 500 this is working edit for student 