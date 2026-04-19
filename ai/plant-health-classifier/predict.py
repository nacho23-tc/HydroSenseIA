import argparse
import json
from pathlib import Path

import numpy as np
from PIL import Image
import tensorflow as tf

IMAGE_SIZE = (224, 224)


def load_labels(path: Path):
    if path.exists():
        return json.loads(path.read_text(encoding="utf-8"))
    return {"0": "Healthy", "1": "Water stress detected", "2": "Needs attention"}


def preprocess_image(image_path: Path):
    image = Image.open(image_path).convert("RGB").resize(IMAGE_SIZE)
    array = np.array(image, dtype=np.float32)
    return np.expand_dims(array, axis=0)


def recommendation_for(label: str):
    if label == "Healthy":
        return "Maintain nutrient balance and continue monitoring."
    if label == "Water stress detected":
        return "Verify reservoir level, pump flow and root oxygenation."
    return "Check pH, EC, leaf surface and repeat analysis after correction."


def main():
    parser = argparse.ArgumentParser(description="Predict plant health from an image.")
    parser.add_argument("--image", required=True)
    parser.add_argument("--model", default="models/plant_health_model.keras")
    parser.add_argument("--labels", default="models/labels.json")
    args = parser.parse_args()

    model = tf.keras.models.load_model(args.model)
    labels = load_labels(Path(args.labels))
    image_batch = preprocess_image(Path(args.image))
    prediction = model.predict(image_batch, verbose=0)[0]
    class_index = int(np.argmax(prediction))
    confidence = float(prediction[class_index])
    label = labels[str(class_index)]

    result = {
        "diagnosis": label,
        "confidence": round(confidence, 4),
        "recommendation": recommendation_for(label),
    }
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
