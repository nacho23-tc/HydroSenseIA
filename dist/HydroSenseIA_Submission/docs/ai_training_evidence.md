# AI Training Evidence

HydroSense IA includes a trainable AI module for plant-health classification.

## Included Evidence

- `ai/plant-health-classifier/train.py`
- `ai/plant-health-classifier/predict.py`
- `ai/plant-health-classifier/labels.json`
- `ai/plant-health-classifier/model_card.md`
- `ai/plant-health-classifier/dataset_notes.md`
- `ai/plant-health-classifier/sample_predictions.json`
- optional FastAPI inference service in `backend/ai-api`

## Dataset Source

Recommended public dataset:

- PlantVillage through TensorFlow Datasets
- TFDS catalog: https://www.tensorflow.org/datasets/catalog/plant_village
- PlantVillage GitHub: https://github.com/spMohanty/PlantVillage-Dataset
- Original paper: https://arxiv.org/abs/1511.08060

## Training Process

1. Prepare images in folders:

```text
dataset/
  healthy/
  water_stress/
  needs_attention/
```

2. Train with:

```bash
python train.py --data-dir dataset --epochs 8
```

3. The script saves:

```text
models/plant_health_model.keras
models/labels.json
models/training_metrics.json
```

## Notes For Judges

The mobile app works offline using a local analysis service. The AI folder provides the trainable model path for technical validation and future backend integration.
