import numpy as np
from flask import Flask, request, jsonify
from flask_cors import CORS
from tensorflow.keras.models import load_model
import pickle
import razorpay
import hmac
import hashlib
from datetime import datetime
from disease_info import disease_data
from utils import preprocess_image
import config

image_size = 224

app = Flask(__name__)

CORS(
    app,
    origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    supports_credentials=True
)
orders = []

model = load_model(config.MODEL_PATH, compile=False)

with open(config.CLASS_NAMES_PATH, "rb") as f:
    class_names = pickle.load(f)

client = razorpay.Client(
    auth=(
        config.RAZORPAY_KEY_ID,
        config.RAZORPAY_SECRET
    )
)

@app.route("/predict", methods=["POST"])
def predict():
    try:
        if "image" not in request.files:
            return jsonify({"error": "No image uploaded"}), 400

        file = request.files["image"]

        # preprocess image
        img = preprocess_image(file, image_size)

        # model prediction
        prediction = model.predict(img)[0]

        print("Prediction shape:", prediction.shape)
        print("Raw prediction:", prediction)

        # predicted class
        predicted_index = np.argmax(prediction)
        predicted_class = class_names[predicted_index]

        confidence = float(prediction[predicted_index] * 100)

        # TOP 5 predictions
        top_indices = prediction.argsort()[-5:][::-1]

        top_results = [
            {
                "name": class_names[i],
                "confidence": round(
                    float(prediction[i] * 100),
                    2,
                ),
            }
            for i in top_indices
        ]

        print("\nTOP PREDICTIONS:")
        for item in top_results:
            print(
                f"{item['name']}: "
                f"{item['confidence']}%"
            )

        # disease info
        disease_info = disease_data.get(
            predicted_class,
            {
                "description": "No information available.",
                "treatment": [
                    "Consult plant expert"
                ],
                "prevention": [
                    "Keep plant healthy"
                ],
            },
        )

        return jsonify(
            {
                "disease": predicted_class,
                "confidence": round(
                    confidence,
                    2,
                ),
                "description": disease_info[
                    "description"
                ],
                "treatment": disease_info[
                    "treatment"
                ],
                "prevention": disease_info.get(
                    "prevention",
                    [],
                ),
                "top_predictions": top_results,
            }
        )

    except Exception as e:
        print("ERROR:", str(e))
        return jsonify(
            {"error": str(e)}
        ), 500

@app.route(
    "/api/payment/create-order",
    methods=["POST"]
)
def create_order():

    data = request.json
    amount = data.get("amount")

    if not amount:
        return jsonify({
            "success": False,
            "message":
                "Amount required"
        }), 400

    try:
        order = client.order.create({
            "amount":
                int(float(amount) * 100),
            "currency": "INR",
            "payment_capture": 1
        })

        return jsonify(order)

    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500


@app.route(
    "/api/payment/verify-payment",
    methods=["POST"]
)
def verify_payment():

    try:
        data = request.json

        razorpay_order_id = data.get(
            "razorpay_order_id"
        )

        razorpay_payment_id = data.get(
            "razorpay_payment_id"
        )

        razorpay_signature = data.get(
            "razorpay_signature"
        )

        items = data.get(
            "items", []
        )

        total = data.get(
            "total", 0
        )

        address = data.get(
            "address", {}
        )

        
        if not all([
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        ]):
            return jsonify({
                "success": False,
                "message":
                    "Missing payment fields"
            }), 400

        message = (
            f"{razorpay_order_id}"
            f"|"
            f"{razorpay_payment_id}"
        )

        generated_signature = (
            hmac.new(
                config.RAZORPAY_SECRET.encode(),
                message.encode(),
                hashlib.sha256
            ).hexdigest()
        )

        
        if (
            generated_signature
            != razorpay_signature
        ):
            return jsonify({
                "success": False,
                "message":
                    "Invalid payment signature"
            }), 401

        order = {
            "order_id":
                razorpay_order_id or "N/A",
            "paymentId":
                razorpay_payment_id,
            "items":
                items,
            "totalPrice":
                total,
            "address":
                address,
            "status":
                "paid",
            "createdAt":
                datetime.now().isoformat()
        }

        orders.append(order)

        return jsonify({
            "success": True,
            "message":
                "Payment verified successfully",
            "order":
                order
        })

    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500


@app.route(
    "/api/payment/orders",
    methods=["GET", "OPTIONS"]
)
def get_orders():

    if request.method == "OPTIONS":
        return "", 200

    return jsonify({
        "success": True,
        "orders": orders
    })

if __name__ == "__main__":
    app.run(
        app.run(host="0.0.0.0", port=10000)
    )