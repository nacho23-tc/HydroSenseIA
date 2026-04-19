# HydroSense IA AI API

Optional FastAPI service for real image inference.

The React Native app can later send plant images to this API:

```text
POST /ai/analyze-plant
```

## Run

```bash
cd backend/ai-api
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

API will run at:

```text
http://localhost:8000
```

## Endpoint

```bash
curl -X POST -F "file=@plant.jpg" http://localhost:8000/ai/analyze-plant
```
