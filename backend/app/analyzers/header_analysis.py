import re

HEADER_SPLIT = re.compile(r"\n(?!\s)")


def _parse_headers(headers: str) -> dict[str, str]:
    chunks = HEADER_SPLIT.split(headers.replace("\r\n", "\n"))
    parsed: dict[str, str] = {}

    for chunk in chunks:
        if ":" not in chunk:
            continue
        key, value = chunk.split(":", 1)
        parsed[key.strip().lower()] = value.strip()

    return parsed


def analyze_headers(headers: str | None) -> dict:
    if not headers:
        return {
            "score": 0,
            "status": "not_provided",
            "details": ["No headers provided. SPF/DKIM/DMARC checks skipped."],
        }

    parsed = _parse_headers(headers)
    auth = parsed.get("authentication-results", "").lower()
    received_spf = parsed.get("received-spf", "").lower()
    from_addr = parsed.get("from", "")
    reply_to = parsed.get("reply-to", "")
    received = parsed.get("received", "").lower()

    score = 0
    details: list[str] = []

    if "spf=fail" in auth or "fail" in received_spf:
        score += 35
        details.append("SPF failed: sender is not authorized.")
    elif "spf=pass" in auth or "pass" in received_spf:
        details.append("SPF passed: sender authorization looks valid.")
    else:
        score += 10
        details.append("SPF result missing or unclear.")

    if "dkim=fail" in auth:
        score += 25
        details.append("DKIM failed: message integrity check failed.")
    elif "dkim=pass" in auth:
        details.append("DKIM passed: message signature is valid.")
    else:
        score += 12
        details.append("DKIM missing: integrity not verified.")

    if "dmarc=fail" in auth:
        score += 30
        details.append("DMARC failed: domain alignment policy rejected sender.")
    elif "dmarc=pass" in auth:
        details.append("DMARC passed: domain alignment succeeded.")
    else:
        score += 10
        details.append("DMARC missing or not evaluated.")

    if reply_to and from_addr and reply_to.lower() not in from_addr.lower():
        score += 20
        details.append("From and Reply-To addresses do not match.")

    if any(token in received for token in ["unknown", "dynamic", "pppoe"]):
        score += 10
        details.append("Suspicious sending server pattern found in Received header.")

    return {
        "score": min(score, 100),
        "status": "analyzed",
        "details": details,
        "from": from_addr,
        "reply_to": reply_to,
    }
