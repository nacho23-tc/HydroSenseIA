# Technical Additions Upload Guide

Use this guide for the platform section named **Technical Additions**.

## File To Upload

Upload:

```text
dist/HydroSenseIA_technical_submission.zip
```

## What The ZIP Contains

- Expo + React Native + TypeScript mobile app source code
- reusable components and navigation structure
- local persistence and mock sensor services
- AI plant scan workflow
- floating AI assistant pop-up
- optional Ollama local AI integration
- FastAPI backend for plant image analysis and chat proxy
- trainable TensorFlow/Keras plant-health classifier
- dataset notes, model card and training evidence
- PDF report export code
- setup and run documentation

## How To Explain It

Suggested platform wording:

```text
HydroSense IA was built with Expo, React Native and TypeScript. The technical
package includes the full mobile app source code, a trainable plant-health AI
classifier, a FastAPI inference backend, and a local AI assistant integration
with Ollama. The app works without real hardware using simulated sensor data,
but the code is organized to later connect ESP32/Raspberry Pi sensors, cloud
storage and real AI inference services.
```

## AI Evidence Included

The AI portion is located in:

```text
ai/plant-health-classifier/
```

Important files:

- `train.py`
- `predict.py`
- `labels.json`
- `model_card.md`
- `dataset_notes.md`
- `sample_predictions.json`
- `scripts/export_plantvillage_subset.py`

The recommended public dataset source is PlantVillage. Local hydroponic images
can be added later to improve water-stress classification.

## Backend Evidence Included

The backend is located in:

```text
backend/ai-api/
```

Important endpoints:

```text
POST /ai/analyze-plant
POST /ai/chat
```

The `/ai/chat` endpoint can connect the app to Ollama for a local AI assistant.
