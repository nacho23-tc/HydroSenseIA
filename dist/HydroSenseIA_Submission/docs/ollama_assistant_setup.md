# HydroSense IA Ollama Assistant

HydroSense IA can use a local Ollama model for the in-app assistant.

## Start Ollama

Install Ollama and pull a model:

```powershell
ollama pull llama3.2
```

Run Ollama:

```powershell
ollama serve
```

The app first calls the HydroSense IA backend proxy:

```text
http://192.168.1.74:8000/ai/chat
http://localhost:8000/ai/chat
http://127.0.0.1:8000/ai/chat
```

That backend then talks to Ollama at:

```text
http://127.0.0.1:11434/api/chat
```

If the proxy is not available, the app can also try these direct Ollama endpoints:

```text
http://192.168.1.74:11434
http://localhost:11434
http://127.0.0.1:11434
```

## App behavior

When the assistant receives a question, it sends the current HydroSense context
to Ollama:

- active crop
- growth stage
- sensor readings
- active recommendations
- irrigation and plant-health context

If Ollama is available, chat messages show:

```text
Ollama local AI
```

If Ollama is unavailable, the app automatically uses the built-in recommendation
engine and shows:

```text
HydroSense recommendation engine
```

This makes the demo reliable while still supporting a real local AI model.
