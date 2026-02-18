def calculate_final_score(
    domain_score: int,
    link_score: int,
    urgency_score: int,
    header_score: int,
) -> tuple[int, str, dict[str, float]]:
    weights = {
        "domain": 0.30,
        "link": 0.20,
        "urgency": 0.25,
        "header": 0.25,
    }

    weighted_score = (
        domain_score * weights["domain"]
        + link_score * weights["link"]
        + urgency_score * weights["urgency"]
        + header_score * weights["header"]
    )

    risk_score = int(round(min(max(weighted_score, 0), 100)))
    verdict = "Safe" if risk_score <= 30 else "Suspicious" if risk_score <= 60 else "Phishing"

    breakdown = {
        "domain": round(domain_score * weights["domain"], 2),
        "link": round(link_score * weights["link"], 2),
        "urgency": round(urgency_score * weights["urgency"], 2),
        "header": round(header_score * weights["header"], 2),
    }

    return risk_score, verdict, breakdown
