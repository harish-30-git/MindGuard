from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd
import numpy as np

app = Flask(__name__)
CORS(app)

model = joblib.load("model.pkl")
features = joblib.load("features.pkl")

try:
    le = joblib.load("label_encoder.pkl")
    encoder_loaded = True
except:
    encoder_loaded = False


@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()


        user_input = [data[feature] for feature in features]

        input_df = pd.DataFrame([user_input], columns=features)

        prediction = model.predict(input_df)

        if encoder_loaded:
            prediction = le.inverse_transform(prediction)


        if hasattr(model, "predict_proba"):
            probabilities = model.predict_proba(input_df)[0]
            risk_score = int(np.max(probabilities) * 100)
        else:
            risk_score = 75

        return jsonify({
            "risk_level": prediction[0].lower(),
            "risk_score": risk_score
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)