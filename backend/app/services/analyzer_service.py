from app.analyzers.domain_analysis import analyze_domains
from app.analyzers.header_analysis import analyze_headers
from app.analyzers.link_mismatch import analyze_link_mismatch
from app.analyzers.nlp_urgency import analyze_urgency
from app.analyzers.risk_scoring import calculate_final_score
from app.schemas import AnalyzeEmailResponse, AnalyzeFindings


def analyze_email(email_body: str, email_headers: str | None) -> AnalyzeEmailResponse:
    if not email_body or len(email_body.strip()) < 10:
        raise ValueError("Email body is too short for reliable analysis.")

    domain = analyze_domains(email_body)
    link = analyze_link_mismatch(email_body)
    urgency = analyze_urgency(email_body)
    header = analyze_headers(email_headers)

    risk_score, verdict, breakdown = calculate_final_score(
        domain_score=domain["score"],
        link_score=link["score"],
        urgency_score=urgency["score"],
        header_score=header["score"],
    )

    return AnalyzeEmailResponse(
        risk_score=risk_score,
        verdict=verdict,
        score_breakdown=breakdown,
        findings=AnalyzeFindings(
            domains=domain["findings"],
            suspicious_links=link["findings"],
            urgency_phrases=urgency["phrases"],
            header_results=header,
        ),
    )
