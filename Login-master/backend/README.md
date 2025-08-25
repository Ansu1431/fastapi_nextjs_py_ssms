# Backend Setup

## Virtual Environment Setup

1. **Setup virtual environment:**
   ```bash
   .\setup_venv.bat
   ```

2. **Activate virtual environment:**
   ```bash
   .\activate.bat
   ```

3. **Run the server:**
   ```bash
   python -m uvicorn main:app --reload --port 8000
   ```

## Quick Start

From the root directory:
```bash
npm run setup:venv
npm run dev:backend
```