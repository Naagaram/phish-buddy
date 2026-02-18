from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse

from app.schemas import AnalyzeEmailRequest, AnalyzeEmailResponse, PdfReportRequest
from app.services.analyzer_service import analyze_email
from app.services.eml_parser import parse_eml
from app.services.report_service import generate_pdf_report

app = FastAPI(title="PhishGuard API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/analyze-email", response_model=AnalyzeEmailResponse)
def analyze_email_endpoint(payload: AnalyzeEmailRequest) -> AnalyzeEmailResponse:
    try:
        return analyze_email(payload.email_body, payload.email_headers)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc


@app.post("/upload-eml", response_model=AnalyzeEmailResponse)
async def upload_eml(file: UploadFile = File(...)) -> AnalyzeEmailResponse:
    if not file.filename.lower().endswith(".eml"):
        raise HTTPException(status_code=400, detail="Only .eml files are supported.")

    content = await file.read()
    parsed = parse_eml(content)

    try:
        return analyze_email(parsed.get("email_body", ""), parsed.get("email_headers"))
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc


@app.post("/report-pdf")
def report_pdf(payload: PdfReportRequest) -> StreamingResponse:
    result = analyze_email(payload.email_body, payload.email_headers)
    pdf = generate_pdf_report(result.model_dump())

    return StreamingResponse(
        iter([pdf]),
        media_type="application/pdf",
        headers={"Content-Disposition": "attachment; filename=phishguard-report.pdf"},
    )
