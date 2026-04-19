# HydroSense IA AI API

Optional FastAPI service for real image inference.

The React Native app can later send plant images to this API:

```text
POST /ai/analyze-plant
```

## Run

PowerShell shortcut:

```bash
.\start-api.ps1
```

Manual steps:

```bash
cd backend/ai-api
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

Make sure the terminal prompt starts with `(.venv)` before running `python main.py`.
If you run the file with the global Python installation, FastAPI may not be found.

API will run at:

```text
http://localhost:8000
```

## Endpoint

```bash
curl -X POST -F "file=@plant.jpg" http://localhost:8000/ai/analyze-plant
```

## Python 3.13 note

The quick API does not require TensorFlow. This keeps the endpoint available on
newer Python versions such as Python 3.13.

For real model inference with `plant_health_model.keras`, use Python 3.11 or
Python 3.12 and install:

```bash
pip install -r requirements-ml.txt
```

If the model file or ML dependencies are missing, the endpoint returns a
transparent fallback response so the mobile app can still demonstrate the flow.
