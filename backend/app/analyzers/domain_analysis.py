from app.analyzers.url_utils import (
    brand_impersonation,
    extract_urls,
    is_ip_host,
    is_shortener,
    normalize_host,
    suspicious_tld,
)


def analyze_domains(email_body: str) -> dict:
    urls = extract_urls(email_body)
    findings: list[dict] = []

    max_raw_score = 90
    raw_score = 0

    for url in urls:
        host = normalize_host(url)
        reasons: list[str] = []
        score = 0

        impersonates, brand = brand_impersonation(host)
        if impersonates:
            score += 30
            reasons.append(f"Potential brand impersonation detected ({brand}).")

        if suspicious_tld(host):
            score += 20
            reasons.append("Suspicious top-level domain detected.")

        if is_ip_host(host):
            score += 25
            reasons.append("URL uses raw IP address instead of domain.")

        if is_shortener(host):
            score += 15
            reasons.append("URL shortener detected.")

        raw_score += score
        findings.append(
            {
                "url": url,
                "host": host,
                "score": min(score, 100),
                "risk": "high" if score >= 40 else "medium" if score >= 15 else "low",
                "reasons": reasons,
            }
        )

    normalized_score = 0 if not urls else min(int((raw_score / (len(urls) * max_raw_score)) * 100), 100)

    return {"score": normalized_score, "urls": urls, "findings": findings}
