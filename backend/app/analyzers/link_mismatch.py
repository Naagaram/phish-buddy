import re
from urllib.parse import urlparse

from bs4 import BeautifulSoup

URL_TEXT_PATTERN = re.compile(r"https?://", re.IGNORECASE)


def _normalize(url: str) -> str:
    parsed = urlparse(url.strip())
    host = (parsed.hostname or "").lower()
    path = parsed.path or ""
    return f"{host}{path}".rstrip("/")


def analyze_link_mismatch(email_body: str) -> dict:
    soup = BeautifulSoup(email_body or "", "lxml")
    findings: list[dict] = []
    raw_score = 0

    for anchor in soup.find_all("a"):
        href = (anchor.get("href") or "").strip()
        visible_text = anchor.get_text(" ", strip=True)

        if not href:
            continue

        if URL_TEXT_PATTERN.search(visible_text):
            if _normalize(visible_text) and _normalize(visible_text) != _normalize(href):
                raw_score += 70
                findings.append(
                    {
                        "visible_text": visible_text,
                        "href": href,
                        "risk": "high",
                        "reason": "Displayed link does not match destination.",
                    }
                )
                continue

        if visible_text.lower() in {"click here", "verify", "open", "login"}:
            raw_score += 20
            findings.append(
                {
                    "visible_text": visible_text,
                    "href": href,
                    "risk": "medium",
                    "reason": "Generic CTA text hides destination context.",
                }
            )

    return {"score": min(raw_score, 100), "findings": findings}
