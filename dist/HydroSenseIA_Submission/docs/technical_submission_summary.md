# HydroSense IA Technical Submission Summary

## Project

HydroSense IA is a mobile application for hydroponic crop monitoring, irrigation control, plant-health analysis and AI-assisted recommendations.

## Mobile App

Technology:

- Expo
- React Native
- TypeScript
- React Navigation
- AsyncStorage
- Expo Image Picker
- Expo Print / Sharing

Main features:

- Admin login
- real-time sensor dashboard
- irrigation control
- AI plant scan workflow
- floating AI assistant chatbot
- optional Ollama local AI integration
- crop profiles for corn, lettuce and tomato
- maintenance checklist
- device/controller connection screen
- action log
- PDF report export

## AI Module

The repository includes a trainable AI module:

```text
ai/plant-health-classifier/
```

Model approach:

- MobileNetV2 transfer learning
- image classification
- labels aligned with the mobile app:
  - Healthy
  - Water stress detected
  - Needs attention

Included scripts:

- `train.py`
- `predict.py`
- `scripts/export_plantvillage_subset.py`

## Dataset Plan

Recommended public dataset:

- PlantVillage via TensorFlow Datasets

Local images can be added to:

```text
ai/plant-health-classifier/dataset/
  healthy/
  water_stress/
  needs_attention/
```

## Backend API

Optional FastAPI service:

```text
backend/ai-api/
```

Endpoint:

```text
POST /ai/analyze-plant
POST /ai/chat
```

The plant analysis endpoint receives an uploaded plant image and returns a
diagnosis, confidence score, recommendation and detected signals. The chat
endpoint works as a proxy between the mobile/web app and Ollama, which avoids
browser CORS issues during Expo Web demos.

## Local AI Assistant

The app includes an AI assistant available from a floating pop-up button. The
assistant receives current HydroSense context:

- active crop
- growth stage
- latest sensor readings
- active recommendations
- irrigation and plant-health context

If Ollama is running locally, the assistant uses:

```text
llama3.2
```

If Ollama is unavailable, the app automatically falls back to the built-in
HydroSense recommendation engine so the demo remains reliable.

## How To Run App

```bash
npm install
npx expo start
```

Admin credentials:

```text
username: admin
password: admin123
display name: demo_admin
```

## How To Train AI Model

```bash
cd ai/plant-health-classifier
pip install -r requirements.txt
python train.py --data-dir dataset --epochs 8
```

## How To Predict

```bash
python predict.py --image samples/plant.jpg --model models/plant_health_model.keras
```

## What To Upload

Upload this generated ZIP file to the platform's Technical Additions section:

```text
dist/HydroSenseIA_technical_submission.zip
```

The ZIP contains the mobile app source code, AI training module, FastAPI backend,
documentation and technical evidence. It intentionally excludes `node_modules`
and generated runtime caches.
