
from flask import Flask, jsonify, request
from flask_cors import CORS
import joblib
import pandas as pd

app = Flask(__name__)
CORS(app)

# Load AI models
model_bundle = joblib.load("cancerai_model_bundle.joblib")

stage1_model = model_bundle["stage1_model"]
stage2_model = model_bundle["stage2_model"]

stage1_features = model_bundle["stage1_features"]
stage2_features = model_bundle["stage2_features"]

threshold = model_bundle["threshold"]

print("CancerAI models loaded successfully!")
print("Stage 1 features:", stage1_features)
print("Stage 2 features:", stage2_features)
print("Threshold:", threshold)


# Test Backend
@app.route("/health", methods=["GET"])
def health():
    return jsonify({
        "status": "CancerAI Backend is running"
    })


# AI Prediction - Stage 1
@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()

        if not data:
            return jsonify({"error": "No data received"}), 400

        sample = {
            "Age": float(data["age"]),
            "Sex": data["sex"],
            "Race": data["race"],
            "Plasma volume (mL)": float(data["plasmaVolume"]),
            "Plasma DNA concentration (ng/mL)": float(data["plasmaDNA"])
        }

        input_data = pd.DataFrame(
            [sample],
            columns=stage1_features
        )

        probabilities = stage1_model.predict_proba(input_data)[0]

        classes = list(stage1_model.classes_)
        cancer_index = classes.index(1)

        cancer_probability = float(probabilities[cancer_index])

        prediction = (
            "Cancer"
            if cancer_probability >= threshold
            else "Normal"
        )

        return jsonify({
            "prediction": prediction,
            "cancer_probability": round(cancer_probability * 100, 2),
            "threshold": threshold,
            "message": "Research model prediction completed"
        })

    except KeyError as error:
        return jsonify({"error": f"Missing field: {error}"}), 400

    except (ValueError, TypeError):
        return jsonify({
            "error": "Please provide valid numeric values"
        }), 400

    except Exception as error:
        return jsonify({"error": str(error)}), 500


# AI Classification - Stage 2
@app.route("/classify", methods=["POST"])
def classify():
    try:
        data = request.get_json()

        if not data:
            return jsonify({"error": "No data received"}), 400

        sample = {
            "Age": float(data["age"]),
            "Sex": data["sex"],
            "Race": data["race"],
            "AJCC Stage": data["ajccStage"],
            "Histopathology": data["histopathology"],
            "Plasma volume (mL)": float(data["plasmaVolume"]),
            "Plasma DNA concentration (ng/mL)": float(data["plasmaDNA"])
        }

        input_data = pd.DataFrame(
            [sample],
            columns=stage2_features
        )

        prediction = stage2_model.predict(input_data)[0]

        probabilities = stage2_model.predict_proba(input_data)[0]

        confidence = float(max(probabilities)) * 100

        return jsonify({
            "cancer_type": str(prediction),
            "confidence": round(confidence, 2),
            "message": "Research classification completed"
        })

    except KeyError as error:
        return jsonify({
            "error": f"Missing field: {error}"
        }), 400

    except (ValueError, TypeError):
        return jsonify({
            "error": "Please provide valid input values"
        }), 400

    except Exception as error:
        return jsonify({
            "error": str(error)
        }), 500


if __name__ == "__main__":
    app.run(debug=True)
