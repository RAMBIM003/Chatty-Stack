import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from database import db
from models import Room, Message
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

app = Flask(__name__)
CORS(app)

# Database Configuration
app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv("DATABASE_URL")
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
db.init_app(app)


genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel('gemini-2.0-flash-lite')

with app.app_context():
    db.create_all()

@app.route("/rooms")
def get_rooms():
    rooms = Room.query.all()
    return jsonify([{"id": r.id, "name": r.name} for r in rooms])

@app.route("/messages/<int:room_id>")
def get_messages(room_id):
    msgs = Message.query.filter_by(room_id=room_id).order_by(Message.timestamp).all()
    return jsonify([
        {"id": m.id, "sender": m.sender, "text": m.text, "timestamp": m.timestamp.isoformat()}
        for m in msgs
    ])

@app.route("/messages", methods=["POST"])
def post_message():
    data = request.json
    try:
        msg = Message(room_id=data["room_id"], sender=data["sender"], text=data["text"])
        db.session.add(msg)
        db.session.commit()
        return jsonify({"success": True})
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@app.route("/ai-chat", methods=["POST"])
def ai_chat():
    user_message = request.json.get("message", "")
    try:
        # Generate response using Gemini
        response = model.generate_content(user_message)
        return jsonify({"reply": response.text})
    except Exception as e:
        # If Gemini fails, show why in the chat
        return jsonify({"reply": f"Gemini Error: {str(e)}"}), 200

if __name__ == "__main__":
    app.run(debug=True, port=5000)