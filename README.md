# PhishGuard - Phishing Email Detector

PhishGuard is a portfolio-ready cybersecurity web app that evaluates suspicious emails through a 5-layer detection pipeline:

1. Domain and URL analysis
2. Link mismatch detection
3. Social engineering NLP scoring (ML-backed)
4. Email header authentication analysis (SPF/DKIM/DMARC)
5. Weighted final phishing risk score

## Screenshots

- `docs/screenshots/analyzer-dashboard.png` (placeholder)
- `docs/screenshots/risk-report.png` (placeholder)

## Project Structure

```text
phish-buddy/
  backend/
    app/
      analyzers/
      services/
      main.py
      schemas.py
    models/
    requirements.txt
  frontend/
    src/
      components/
      pages/
      services/
      utils/
    package.json
  ml_model/
    train_model.py
  datasets/
    README.md
    enron_spam.csv
    phishing_emails.csv
  README.md
```

## Features

### 1. Domain & URL Analysis
- Extracts URLs from email text
- Flags suspicious TLDs (`.ru`, `.tk`, `.top`, `.xyz`, etc.)
- Detects raw IP links
- Detects URL shorteners
- Detects likely brand impersonation patterns and look-alike domains

### 2. Link Mismatch Detector
- Parses HTML anchor tags
- Compares displayed URL text and destination `href`
- Flags deceptive mismatches as high risk

### 3. Social Engineering NLP Engine
- TF-IDF + Logistic Regression model
- Trained from combined spam/phishing datasets
- Returns urgency probability and suspicious phrase hits
- Fallback keyword engine if model files are not present

### 4. Email Header Analyzer
- Parses raw header blocks
- Explains SPF / DKIM / DMARC outcomes in plain language
- Flags From vs Reply-To mismatch and suspicious relay patterns

### 5. Final Risk Scoring
Weighted scoring formula:

```text
Risk Score =
  Domain Risk   * 0.30 +
  Link Risk     * 0.20 +
  NLP Urgency   * 0.25 +
  Header Risk   * 0.25
```

Verdicts:
- `0-30`: Safe
- `31-60`: Suspicious
- `61-100`: Likely Phishing

## Bonus Features Included

- `.eml` upload endpoint and UI flow
- Local scan history in browser (last 10 scans)
- Downloadable PDF analysis report
- Threat Intelligence Feed sidebar (portfolio-focused simulation)

## Setup Instructions

## 1) Backend

```bash
cd /Users/saisrinaagaramkonakalla/github/phish-buddy/backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

API base URL: `http://127.0.0.1:8000`

## 2) Frontend

```bash
cd /Users/saisrinaagaramkonakalla/github/phish-buddy/frontend
npm install
cp .env.example .env
npm run dev
```

Frontend URL: `http://127.0.0.1:5173`

## 3) Train ML Model

Place datasets into:
- `/Users/saisrinaagaramkonakalla/github/phish-buddy/datasets/enron_spam.csv`
- `/Users/saisrinaagaramkonakalla/github/phish-buddy/datasets/phishing_emails.csv`

Then run:

```bash
cd /Users/saisrinaagaramkonakalla/github/phish-buddy
source backend/.venv/bin/activate
pip install -r ml_model/requirements.txt
python3 ml_model/train_model.py
```

Model artifacts are saved to:
- `/Users/saisrinaagaramkonakalla/github/phish-buddy/backend/models/urgency_model.pkl`
- `/Users/saisrinaagaramkonakalla/github/phish-buddy/backend/models/urgency_vectorizer.pkl`

## API Contract

### `POST /analyze-email`

Request:

```json
{
  "email_body": "string",
  "email_headers": "string (optional)"
}
```

Response:

```json
{
  "risk_score": 74,
  "verdict": "Phishing",
  "score_breakdown": {
    "domain": 20.1,
    "link": 12.0,
    "urgency": 18.7,
    "header": 23.0
  },
  "findings": {
    "domains": [],
    "suspicious_links": [],
    "urgency_phrases": [],
    "header_results": {}
  }
}
```

### `POST /upload-eml`
- Multipart file upload (`.eml` only)
- Returns standard analysis response

### `POST /report-pdf`
- Accepts email payload
- Returns generated PDF security report

## Security Notes

- Scoring is heuristic + statistical and intended for triage, not legal/forensic attribution.
- Model quality depends on dataset quality and class balance.
- Header analysis is educational and best used alongside full mail gateway telemetry.
