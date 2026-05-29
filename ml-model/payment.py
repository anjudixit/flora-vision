import razorpay
import hmac
import hashlib
import config

client = razorpay.Client(auth=(config.RAZORPAY_KEY_ID, config.RAZORPAY_SECRET))


def create_order(amount):
    return client.order.create({
        "amount": int(amount * 100),
        "currency": "INR",
        "payment_capture": 1
    })


def verify_signature(order_id, payment_id, signature):
    msg = f"{order_id}|{payment_id}"

    generated_signature = hmac.new(
        config.RAZORPAY_SECRET.encode(),
        msg.encode(),
        hashlib.sha256
    ).hexdigest()

    return generated_signature == signature