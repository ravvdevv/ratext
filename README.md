# Ratex

A free AI API for text generation. Built with [Hono](https://hono.dev/) and [Bun](https://bun.sh/).

## Features

- **Standard Chat**: Simple POST requests for text generation.
- **System Prompts**: Define AI personas or behavioral guidelines.
- **Streaming Support**: Real-time response streaming using Server-Sent Events (SSE).
- **CORS Enabled**: Ready for frontend integration.

## Getting Started

### Installation

```sh
bun install
```

### Running the Server

```sh
bun run dev
```
The server will start at `http://localhost:3000`.

## API Documentation

### POST `/text`

Generates text based on a prompt.

**Request Body Schema:**

| Parameter | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `prompt` | `string` | Yes | The main text/question for the AI. |
| `system` | `string` | No | Instructions to set the AI's persona or context. |
| `stream` | `boolean` | No | If `true`, the response will be streamed (SSE). |

---

### Examples

#### 1. Standard Request (JSON)
```bash
curl -X POST http://localhost:3000/text \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Who are you?", "system": "You are a helpful assistant."}'
```

#### 2. Streaming Request
```bash
curl -X POST http://localhost:3000/text \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Write a long story...", "stream": true}' \
  --no-buffer
```

#### 3. Python (Streaming)
```python
import requests
import json

url = "http://localhost:3000/text"
payload = {
    "prompt": "Tell me a story",
    "stream": True
}

response = requests.post(url, json=payload, stream=True)
for line in response.iter_lines():
    if line:
        decoded = line.decode('utf-8')
        if decoded.startswith('data: '):
            print(decoded[6:], end='', flush=True)
```

## License
[MIT](LICENSE)
