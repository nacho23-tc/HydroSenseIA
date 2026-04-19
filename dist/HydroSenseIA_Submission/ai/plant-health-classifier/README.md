# HydroSense IA Plant Health Classifier

This folder contains a real, trainable AI module for plant-health image analysis.

The mobile app currently uses an on-device mock service so it can work without internet, but this module provides the technical AI evidence requested for the project submission:

- dataset preparation
- transfer-learning training script
- prediction script
- model card
- labels
- sample prediction output
- optional API integration

## Model Goal

Classify plant images into the same high-level categories used by the HydroSense IA app:

1. `Healthy`
2. `Water stress detected`
3. `Needs attention`

## Recommended Dataset

Use PlantVillage through TensorFlow Datasets:

- Dataset name: `plant_village`
- Size: about 54,303 images
- Classes: 38 plant/disease categories
- Official TFDS page: https://www.tensorflow.org/datasets/catalog/plant_village
- Original research paper: https://arxiv.org/abs/1511.08060

Important note: PlantVillage contains healthy and diseased leaves, but it does not provide a perfect water-stress class. For best results, collect your own hydroponic images in `dataset/water_stress/`.

## Folder Structure

```text
ai/plant-health-classifier/
  dataset/
    healthy/
    water_stress/
    needs_attention/
  models/
  samples/
  scripts/
  train.py
  predict.py
  requirements.txt
  labels.json
  model_card.md
  dataset_notes.md
  sample_predictions.json
```

## Quick Start

Create a Python environment:

```bash
cd ai/plant-health-classifier
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

Prepare a small dataset manually:

```text
dataset/
  healthy/
    image1.jpg
  water_stress/
    image2.jpg
  needs_attention/
    image3.jpg
```

Train:

```bash
python train.py --data-dir dataset --epochs 8
```

Predict:

```bash
python predict.py --image samples/plant.jpg --model models/plant_health_model.keras
```

## Optional: Create Starter Dataset From PlantVillage

If you install TensorFlow Datasets, you can export a small balanced subset:

```bash
python scripts/export_plantvillage_subset.py --output dataset --max-per-class 120
```

This will create:

- `healthy/`
- `needs_attention/`

You should add real hydroponic water-stress images manually to:

- `water_stress/`

## Submission Evidence

For the technical platform, include:

- this folder
- screenshots of training
- trained model file, if size allows
- `model_card.md`
- `dataset_notes.md`
- `sample_predictions.json`
