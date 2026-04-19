from pathlib import Path
import json
import tempfile
import urllib.error
import urllib.request

from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, File, UploadFile
from pydantic import BaseModel
import uvicorn

MODEL_PATH = Path("../../ai/plant-health-classifier/models/plant_health_model.keras").resolve()
LABELS_PATH = Path("../../ai/plant-health-classifier/models/labels.json").resolve()
IMAGE_SIZE = (224, 224)

app = FastAPI(title="HydroSense IA AI API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    question: str
    context: str
    model: str = "llama3.2"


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


@app.post("/ai/chat")
async def chat_with_ollama(payload: ChatRequest):
    body = json.dumps({
        "model": payload.model,
        "stream": False,
        "messages": [
            {
                "role": "system",
                "content": (
                    "You are HydroSense IA, an agronomic assistant for a hydroponic system. "
                    "Answer in the same language as the user. Be concise and use only the provided context.\n"
                    f"{payload.context}"
                )
            },
            {"role": "user", "content": payload.question}
        ],
        "options": {"temperature": 0.35, "num_predict": 180}
    }).encode("utf-8")

    request = urllib.request.Request(
        "http://127.0.0.1:11434/api/chat",
        data=body,
        headers={"Content-Type": "application/json"},
        method="POST"
    )

    try:
        with urllib.request.urlopen(request, timeout=12) as response:
            ollama_payload = json.loads(response.read().decode("utf-8"))
            content = ollama_payload.get("message", {}).get("content", "").strip()
            if content:
                return {"answer": content, "source": f"Ollama local AI ({payload.model})", "mode": "ollama"}
    except (urllib.error.URLError, TimeoutError, json.JSONDecodeError) as error:
        return {
            "answer": "",
            "source": "HydroSense recommendation engine",
            "mode": "fallback",
            "detail": str(error)
        }

    return {"answer": "", "source": "HydroSense recommendation engine", "mode": "fallback"}


@app.post("/ai/analyze-plant")
async def analyze_plant(file: UploadFile | None = File(default=None)):
    if file is None:
        return {
            "diagnosis": "Water stress detected",
            "confidence": 0.74,
            "recommendation": "Image field was not received. API is online; verify multipart file upload from the client.",
            "mode": "fallback",
            "signals": {
                "leafColor": "client upload not attached",
                "turgor": "unknown",
                "spots": "unknown",
                "waterStressProbability": 0.58
            }
        }

    if not MODEL_PATH.exists():
        return {
            "diagnosis": "Needs attention",
            "confidence": 0.72,
            "recommendation": "Model file not found. Train the classifier before production inference.",
            "mode": "fallback",
            "signals": {
                "leafColor": "uneven green",
                "turgor": "slightly reduced",
                "spots": "not confirmed",
                "waterStressProbability": 0.64
            }
        }

    try:
        import numpy as np
        from PIL import Image
        import tensorflow as tf
    except ImportError as error:
        return {
            "diagnosis": "Needs attention",
            "confidence": 0.68,
            "recommendation": (
                "Model file exists, but ML dependencies are not installed. "
                "Install requirements-ml.txt with a TensorFlow-compatible Python version."
            ),
            "mode": "ml-dependencies-missing",
            "detail": str(error)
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
        "mode": "model",
        "signals": {
            "leafColor": "computed by classifier",
            "turgor": "computed by classifier",
            "spots": "computed by classifier",
            "waterStressProbability": round(float(prediction[1]), 4) if len(prediction) > 1 else None
        }
    }


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
