from pathlib import Path

import joblib
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline

DATA_DIR = Path(__file__).resolve().parents[1] / "datasets"
MODEL_DIR = Path(__file__).resolve().parents[1] / "backend" / "models"
MODEL_DIR.mkdir(parents=True, exist_ok=True)


def _load_dataset(path: Path) -> pd.DataFrame:
    df = pd.read_csv(path)

    text_column = None
    label_column = None
    for col in df.columns:
        c = col.lower()
        if c in {"text", "body", "email", "message"}:
            text_column = col
        if c in {"label", "class", "target", "is_phishing"}:
            label_column = col

    if text_column is None or label_column is None:
        raise ValueError(f"Dataset {path.name} must contain text/message and label columns.")

    result = df[[text_column, label_column]].rename(columns={text_column: "text", label_column: "label"})
    return result.dropna(subset=["text", "label"])


def load_combined_data() -> pd.DataFrame:
    files = [
        DATA_DIR / "enron_spam.csv",
        DATA_DIR / "phishing_emails.csv",
    ]

    frames = []
    for file in files:
        if file.exists() and file.stat().st_size > 0:
            frames.append(_load_dataset(file))

    if not frames:
        raise FileNotFoundError(
            "No datasets found. Add datasets/enron_spam.csv and datasets/phishing_emails.csv first."
        )

    data = pd.concat(frames, ignore_index=True)
    data["label"] = data["label"].astype(str).str.lower().map(
        {
            "phishing": 1,
            "spam": 1,
            "1": 1,
            "true": 1,
            "legit": 0,
            "ham": 0,
            "safe": 0,
            "0": 0,
            "false": 0,
        }
    )
    data = data.dropna(subset=["label"])
    data["label"] = data["label"].astype(int)
    return data


def main() -> None:
    data = load_combined_data()
    X_train, X_test, y_train, y_test = train_test_split(
        data["text"],
        data["label"],
        test_size=0.2,
        random_state=42,
        stratify=data["label"],
    )

    vectorizer = TfidfVectorizer(stop_words="english", max_features=12000, ngram_range=(1, 2))
    model = LogisticRegression(max_iter=1200, class_weight="balanced")

    pipeline = Pipeline([("tfidf", vectorizer), ("clf", model)])
    pipeline.fit(X_train, y_train)

    preds = pipeline.predict(X_test)
    print(classification_report(y_test, preds, digits=4))

    trained_vectorizer = pipeline.named_steps["tfidf"]
    trained_model = pipeline.named_steps["clf"]

    joblib.dump(trained_vectorizer, MODEL_DIR / "urgency_vectorizer.pkl")
    joblib.dump(trained_model, MODEL_DIR / "urgency_model.pkl")
    print(f"Saved artifacts to: {MODEL_DIR}")


if __name__ == "__main__":
    main()
