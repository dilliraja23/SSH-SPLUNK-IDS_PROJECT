# SSH Splunk IDS Backend

## Setup Instructions

1. Create a virtual environment (recommended):
   ```bash
   python -m venv venv
   .\venv\Scripts\Activate.ps1  # Windows
   source venv/bin/activate      # Linux/Mac
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Copy `.env.example` to `.env` and fill in your Splunk credentials:
   ```bash
   cp .env.example .env
   ```

4. Run the backend server:
   ```bash
   python main.py
   # OR
   uvicorn main:app --reload
   ```

The backend will be available at http://localhost:8000
