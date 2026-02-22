from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import os

app = Flask(__name__)
CORS(app)

try:
    model = joblib.load("model.pkl")
    inv_label_map = joblib.load("label_map.pkl")
    scaler = joblib.load("scaler.pkl")
    model_accuracy = joblib.load("accuracy.pkl")
except Exception as e:
    print(f"Error loading model files: {e}")

@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "status": "Stress Predictor API running",
        "accuracy": f"{model_accuracy}%",
        "endpoint": "/predict",
        "method": "POST"
    })

@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "No JSON data received"}), 400

        raw_values = [
            data.get("anxiety_level", 5),
            data.get("self_esteem", 5),
            data.get("mental_health_history", 0),
            data.get("depression", 5),
            data.get("sleep_quality", 5),
            data.get("study_load", 5),
            data.get("academic_performance", 5),
            data.get("social_support", 5),
            data.get("peer_pressure", 5),
            data.get("bullying", 5)
        ]
        

        features = np.array([raw_values])
        features = np.clip(features, 1, 10)
        input_scaled = scaler.transform(features)

        prediction_encoded = int(model.predict(input_scaled)[0])
        probabilities = model.predict_proba(input_scaled)[0]
        confidence = float(probabilities[prediction_encoded])

        if prediction_encoded == 0:   
            risk_score = int(10 + (confidence * 29)) 
        elif prediction_encoded == 1:  
            risk_score = int(40 + (confidence * 29)) 
        else:                         
            risk_score = int(70 + (confidence * 30)) 


        return jsonify({
            "risk_level": inv_label_map[prediction_encoded].lower(),
            "risk_score": min(risk_score, 100),
            "confidence": round(confidence, 3),
            "accuracy": f"{model_accuracy}%"
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)