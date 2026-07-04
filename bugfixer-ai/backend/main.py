from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import anthropic
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = anthropic.Anthropic(api_key=os.environ.get("ANTHROPIC_API_KEY"))

class FixRequest(BaseModel):
    code: str
    error: str
    language: str

@app.get("/")
def root():
    return {"status": "BugFixer AI backend is running"}

@app.post("/fix")
def fix_code(request: FixRequest):
    if not request.code.strip():
        raise HTTPException(status_code=400, detail="Code cannot be empty")
    if not request.error.strip():
        raise HTTPException(status_code=400, detail="Error message cannot be empty")

    prompt = f"""You are an expert debugging assistant. A developer has shared broken {request.language} code and the error they are seeing.

Your job is to:
1. Explain clearly what is causing the bug
2. Provide the fully fixed code

Return your response in EXACTLY this format:

## 🔍 What's Wrong
Explain the bug in simple, clear terms. What caused it and why it's happening.

## 🛠️ How to Fix It
Briefly explain the fix you made (1-3 sentences).

## ✅ Fixed Code
```{request.language.lower()}
(paste the complete fixed code here — every line, nothing missing)
```

Here is the broken code:

```{request.language.lower()}
{request.code}
```

Here is the error message:

{request.error}

Be clear, friendly, and make sure the fixed code is complete and runnable."""

    message = client.messages.create(
        model="claude-sonnet-4-6",
        max_tokens=2000,
        messages=[{"role": "user", "content": prompt}]
    )

    return {"result": message.content[0].text}
