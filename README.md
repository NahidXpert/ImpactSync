# ImpactSync

ImpactSync is a local hackathon MVP for coordinating development projects under SDG 17. It uses synthetic Bangladesh demonstration data and must not be treated as real-world impact evidence.

## Run locally

### Backend
```powershell
cd backend
py -m pip install -r requirements.txt
py -m uvicorn app.main:app --reload --port 8000
```

### Frontend
```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:5173`.

## Verification
```powershell
cd backend
py -m pytest
cd ../frontend
npm.cmd run build
```

## Demonstration workflow
1. Open Project Manager and register or edit a synthetic project.
2. Open Overlap Analyzer to inspect weighted overlap factors and coordination actions.
3. Open Resource Optimizer to review community unmet demand and proposed redistribution.
4. Use Dashboard to view project coverage, gaps and alerts.

The semantic engine attempts to load `all-MiniLM-L6-v2`. If it cannot download or run on the local CPU, the API transparently reports and uses a TF-IDF cosine-similarity fallback. Results are labeled in the UI/API rather than fabricated.
