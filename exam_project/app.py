from db import get_connection
from flask import Flask, jsonify, request, render_template, redirect


app = Flask(__name__)


@app.route("/subjects")
def get_subjects():
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    query = "SELECT subject_id, subject_name FROM subjects"
    cursor.execute(query)

    subjects = cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify(subjects)

@app.route("/topics")
def get_topics():
    subject_id = request.args.get("subject_id")

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    query = "SELECT topic_id, topic_name FROM topics WHERE subject_id = %s"
    cursor.execute(query, (subject_id,))

    topics = cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify(topics)

@app.route("/questions")
def get_questions():
    topic_id = request.args.get("topic_id")
    difficulty = request.args.get("difficulty")

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    query = """
        SELECT question_id, question_text,
               option_a, option_b, option_c, option_d,
               correct_option, difficulty, explanation
        FROM questions
        WHERE topic_id = %s AND difficulty = %s
    """
    cursor.execute(query, (topic_id, difficulty))

    questions = cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify(questions)

@app.route("/test")
def test_page():
    topic_id = request.args.get("topic_id")
    difficulty = request.args.get("difficulty")

    return render_template("test.html",
                           topic_id=topic_id,
                           difficulty=difficulty)

@app.route("/")
def home():
    return render_template("login.html")

@app.route("/login", methods=["POST"])
def login():
    return redirect("/dashboard")

@app.route("/dashboard")
def dashboard():
    return render_template("index.html")


@app.route("/start-test")
def start_test():
    return render_template("start-test.html")

if __name__ == "__main__":
    app.run(debug=True)