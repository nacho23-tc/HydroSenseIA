from pathlib import Path
import json
import tempfile

import numpy as np
from fastapi import FastAPI, File, UploadFile
from PIL import Image
import tensorflow as tf
import uvicorn

MODEL_PATH = Path("../../ai/plant-health-classifier/models/plant_health_model.keras").resolve()
LABELS_PATH = Path("../../ai/plant-health-classifier/models/labels.json").resolve()
IMAGE_SIZE = (224, 224)

app = FastAPI(title="HydroSense IA AI API")


def load_labels():
    if LABELS_PATH.exists():
        return json.loads(LABELS_PATH.read_text(encoding="utf-8"))
    return {"0": "Healthy", "1": "Water stress detected", "2": "Needs attention"}


def recommendation_for(label: str):
    if label == "Healthy":
        return "Maintain nutrient balance and continue monitoring."
    if label == "Water stress detected":
        return "Verify reservoir level, pump flow and root oxygenation."
    return "Check pH, EC, leaf surface and repeat analysis after correction."


@app.post("/ai/analyze-plant")
async def analyze_plant(file: UploadFile = File(...)):
    if not MODEL_PATH.exists():
        return {
            "diagnosis": "Needs attention",
            "confidence": 0.72,
            "recommendation": "Model file not found. Train the classifier before production inference.",
            "mode": "fallback"
        }

    model = tf.keras.models.load_model(MODEL_PATH)
    labels = load_labels()

    with tempfile.NamedTemporaryFile(delete=False, suffix=".jpg") as temp:
        temp.write(await file.read())
        temp_path = Path(temp.name)

    image = Image.open(temp_path).convert("RGB").resize(IMAGE_SIZE)
    batch = np.expand_dims(np.array(image, dtype=np.float32), axis=0)
    prediction = model.predict(batch, verbose=0)[0]
    class_index = int(np.argmax(prediction))
    diagnosis = labels[str(class_index)]
    confidence = float(prediction[class_index])

    return {
        "diagnosis": diagnosis,
        "confidence": round(confidence, 4),
        "recommendation": recommendation_for(diagnosis),
        "mode": "model"
    }


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
