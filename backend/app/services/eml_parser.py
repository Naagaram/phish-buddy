from email import policy
from email.parser import BytesParser


def parse_eml(content: bytes) -> dict[str, str | None]:
    msg = BytesParser(policy=policy.default).parsebytes(content)

    body = ""
    if msg.is_multipart():
        for part in msg.walk():
            if part.get_content_type() in {"text/plain", "text/html"}:
                body += part.get_content() + "\n"
    else:
        body = msg.get_content()

    headers = "\n".join(f"{k}: {v}" for k, v in msg.items())
    return {"email_body": body.strip(), "email_headers": headers.strip()}
