from pathlib import Path

import joblib

MODEL_PATH = Path(__file__).resolve().parents[2] / "models" / "urgency_model.pkl"
VECTORIZER_PATH = Path(__file__).resolve().parents[2] / "models" / "urgency_vectorizer.pkl"

KEY_PHRASES = [
    "urgent action required",
    "account suspended",
    "verify immediately",
    "click now",
    "limited time",
    "unusual activity detected",
    "payment failed",
    "confirm your identity",
    "reset your password now",
    "security alert",
]

_model = None
_vectorizer = None


def _lazy_load_model() -> tuple | None:
    global _model, _vectorizer
    if _model is not None and _vectorizer is not None:
        return _model, _vectorizer

    if MODEL_PATH.exists() and VECTORIZER_PATH.exists():
        _model = joblib.load(MODEL_PATH)
        _vectorizer = joblib.load(VECTORIZER_PATH)
        return _model, _vectorizer

    return None


def _fallback_score(text: str) -> tuple[int, list[dict]]:
    lower = (text or "").lower()
    hits: list[dict] = []

    for phrase in KEY_PHRASES:
        if phrase in lower:
            hits.append({"phrase": phrase, "weight": 1.0})

    return min(len(hits) * 14, 100), hits


def analyze_urgency(email_body: str) -> dict:
    model_bundle = _lazy_load_model()

    if model_bundle is None:
        score, hits = _fallback_score(email_body)
        return {
            "score": score,
            "probability": round(score / 100, 3),
            "phrases": hits,
            "engine": "keyword_fallback",
        }

    model, vectorizer = model_bundle
    features = vectorizer.transform([email_body or ""])
    probability = float(model.predict_proba(features)[0][1])
    score = int(probability * 100)

    lower = (email_body or "").lower()
    hits = [{"phrase": phrase, "weight": round(probability, 3)} for phrase in KEY_PHRASES if phrase in lower]

    return {
        "score": score,
        "probability": round(probability, 3),
        "phrases": hits,
        "engine": "ml_model",
    }
