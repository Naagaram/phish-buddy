from typing import Any

from pydantic import BaseModel, Field


class AnalyzeEmailRequest(BaseModel):
    email_body: str = Field(..., min_length=10)
    email_headers: str | None = None


class AnalyzeFindings(BaseModel):
    domains: list[dict[str, Any]]
    suspicious_links: list[dict[str, Any]]
    urgency_phrases: list[dict[str, Any]]
    header_results: dict[str, Any]


class AnalyzeEmailResponse(BaseModel):
    risk_score: int
    verdict: str
    findings: AnalyzeFindings
    score_breakdown: dict[str, float]


class PdfReportRequest(BaseModel):
    email_body: str
    email_headers: str | None = None
