import argparse
import json
from pathlib import Path

import tensorflow as tf
from tensorflow.keras import layers

IMAGE_SIZE = (224, 224)
BATCH_SIZE = 16
CLASS_NAMES = ["Healthy", "Water stress detected", "Needs attention"]


def build_model(num_classes: int):
    data_augmentation = tf.keras.Sequential(
        [
            layers.RandomFlip("horizontal"),
            layers.RandomRotation(0.08),
            layers.RandomZoom(0.08),
            layers.RandomContrast(0.12),
        ]
    )

    base_model = tf.keras.applications.MobileNetV2(
        input_shape=IMAGE_SIZE + (3,),
        include_top=False,
        weights="imagenet",
    )
    base_model.trainable = False

    inputs = tf.keras.Input(shape=IMAGE_SIZE + (3,))
    x = data_augmentation(inputs)
    x = tf.keras.applications.mobilenet_v2.preprocess_input(x)
    x = base_model(x, training=False)
    x = layers.GlobalAveragePooling2D()(x)
    x = layers.Dropout(0.25)(x)
    outputs = layers.Dense(num_classes, activation="softmax")(x)

    model = tf.keras.Model(inputs, outputs)
    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=0.0008),
        loss="sparse_categorical_crossentropy",
        metrics=["accuracy"],
    )
    return model


def load_dataset(data_dir: Path):
    train_ds = tf.keras.utils.image_dataset_from_directory(
        data_dir,
        validation_split=0.2,
        subset="training",
        seed=42,
        image_size=IMAGE_SIZE,
        batch_size=BATCH_SIZE,
    )
    val_ds = tf.keras.utils.image_dataset_from_directory(
        data_dir,
        validation_split=0.2,
        subset="validation",
        seed=42,
        image_size=IMAGE_SIZE,
        batch_size=BATCH_SIZE,
    )

    class_names = train_ds.class_names
    train_ds = train_ds.cache().shuffle(512).prefetch(tf.data.AUTOTUNE)
    val_ds = val_ds.cache().prefetch(tf.data.AUTOTUNE)
    return train_ds, val_ds, class_names


def main():
    parser = argparse.ArgumentParser(description="Train HydroSense IA plant-health classifier.")
    parser.add_argument("--data-dir", default="dataset", help="Folder with class subfolders.")
    parser.add_argument("--epochs", type=int, default=8)
    parser.add_argument("--output", default="models/plant_health_model.keras")
    parser.add_argument("--labels-output", default="models/labels.json")
    args = parser.parse_args()

    data_dir = Path(args.data_dir)
    if not data_dir.exists():
        raise FileNotFoundError(f"Dataset folder not found: {data_dir}")

    train_ds, val_ds, class_names = load_dataset(data_dir)
    model = build_model(num_classes=len(class_names))
    history = model.fit(train_ds, validation_data=val_ds, epochs=args.epochs)

    output = Path(args.output)
    output.parent.mkdir(parents=True, exist_ok=True)
    model.save(output)

    labels = {str(index): name for index, name in enumerate(class_names)}
    labels_output = Path(args.labels_output)
    labels_output.parent.mkdir(parents=True, exist_ok=True)
    labels_output.write_text(json.dumps(labels, indent=2), encoding="utf-8")

    metrics = {
        "final_accuracy": float(history.history["accuracy"][-1]),
        "final_val_accuracy": float(history.history["val_accuracy"][-1]),
        "epochs": args.epochs,
        "classes": class_names,
    }
    Path("models/training_metrics.json").write_text(json.dumps(metrics, indent=2), encoding="utf-8")
    print(json.dumps(metrics, indent=2))


if __name__ == "__main__":
    main()
