from io import BytesIO

from reportlab.lib.pagesizes import LETTER
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer


VERDICT_COLOR = {
    "Safe": "green",
    "Suspicious": "orange",
    "Phishing": "red",
}


def generate_pdf_report(result: dict) -> bytes:
    buffer = BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=LETTER)
    styles = getSampleStyleSheet()

    story = []
    story.append(Paragraph("PhishGuard Analysis Report", styles["Title"]))
    story.append(Spacer(1, 12))
    story.append(Paragraph(f"Risk Score: {result.get('risk_score', 0)}", styles["Heading2"]))
    story.append(
        Paragraph(
            f"Verdict: <font color='{VERDICT_COLOR.get(result.get('verdict', ''), 'black')}'>{result.get('verdict', '')}</font>",
            styles["Heading3"],
        )
    )
    story.append(Spacer(1, 12))

    findings = result.get("findings", {})
    story.append(Paragraph("Key Findings", styles["Heading3"]))

    for detail in findings.get("header_results", {}).get("details", []):
        story.append(Paragraph(f"- {detail}", styles["BodyText"]))

    for phrase in findings.get("urgency_phrases", []):
        story.append(Paragraph(f"- Suspicious phrase: {phrase.get('phrase')}", styles["BodyText"]))

    for domain in findings.get("domains", []):
        if domain.get("reasons"):
            story.append(Paragraph(f"- Domain: {domain.get('host')} ({', '.join(domain.get('reasons'))})", styles["BodyText"]))

    doc.build(story)
    return buffer.getvalue()
