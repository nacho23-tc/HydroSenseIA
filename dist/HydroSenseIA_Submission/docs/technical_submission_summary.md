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
- AI assistant chatbot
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
```

## How To Run App

```bash
npm install
npx expo start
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
