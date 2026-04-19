import argparse
import shutil
from pathlib import Path

import tensorflow_datasets as tfds


def normalize_folder(name: str):
    return name.replace(" ", "_").replace("/", "_").replace("___", "_")


def target_class(label_name: str):
    lower = label_name.lower()
    if "healthy" in lower:
        return "healthy"
    return "needs_attention"


def main():
    parser = argparse.ArgumentParser(description="Export a balanced PlantVillage subset for HydroSense IA.")
    parser.add_argument("--output", default="dataset")
    parser.add_argument("--max-per-class", type=int, default=120)
    args = parser.parse_args()

    output = Path(args.output)
    output.mkdir(parents=True, exist_ok=True)
    (output / "healthy").mkdir(exist_ok=True)
    (output / "needs_attention").mkdir(exist_ok=True)
    (output / "water_stress").mkdir(exist_ok=True)

    builder = tfds.builder("plant_village")
    builder.download_and_prepare()
    ds = builder.as_dataset(split="train", as_supervised=False)
    label_names = builder.info.features["label"].names
    counts = {"healthy": 0, "needs_attention": 0}

    for item in tfds.as_numpy(ds):
        label_name = label_names[int(item["label"])]
        target = target_class(label_name)
        if counts[target] >= args.max_per_class:
            if all(count >= args.max_per_class for count in counts.values()):
                break
            continue

        image_path = item["image/filename"].decode("utf-8")
        source = Path(builder.data_dir) / image_path
        if not source.exists():
            continue

        destination = output / target / f"{normalize_folder(label_name)}_{counts[target]:04d}{source.suffix}"
        shutil.copyfile(source, destination)
        counts[target] += 1

    print("Exported:", counts)
    print("Add original hydroponic water-stress photos to:", output / "water_stress")


if __name__ == "__main__":
    main()
