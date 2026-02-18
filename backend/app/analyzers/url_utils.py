import ipaddress
import re
from urllib.parse import urlparse

URL_PATTERN = re.compile(r"https?://[^\s)>'\"]+", re.IGNORECASE)

SHORTENERS = {
    "bit.ly",
    "tinyurl.com",
    "goo.gl",
    "t.co",
    "ow.ly",
    "is.gd",
    "buff.ly",
    "rebrand.ly",
}

SUSPICIOUS_TLDS = {"ru", "tk", "top", "xyz", "work", "click", "gq", "cf", "ml", "ga"}

BRANDS = {
    "paypal.com": "PayPal",
    "amazon.com": "Amazon",
    "google.com": "Google",
    "microsoft.com": "Microsoft",
    "apple.com": "Apple",
    "facebook.com": "Meta",
    "instagram.com": "Instagram",
    "linkedin.com": "LinkedIn",
    "netflix.com": "Netflix",
    "bankofamerica.com": "Bank of America",
    "chase.com": "Chase",
    "wellsfargo.com": "Wells Fargo",
}

COMMON_HOMOGLYPHS = str.maketrans(
    {
        "0": "o",
        "1": "l",
        "3": "e",
        "4": "a",
        "5": "s",
        "7": "t",
        "@": "a",
        "!": "i",
        "|": "l",
    }
)


def extract_urls(text: str) -> list[str]:
    return list(dict.fromkeys(match.group(0).rstrip(".,") for match in URL_PATTERN.finditer(text or "")))


def normalize_host(url: str) -> str:
    parsed = urlparse(url)
    return (parsed.hostname or "").lower().strip(".")


def base_domain(host: str) -> str:
    parts = host.split(".")
    if len(parts) <= 2:
        return host
    return ".".join(parts[-2:])


def is_ip_host(host: str) -> bool:
    try:
        ipaddress.ip_address(host)
        return True
    except ValueError:
        return False


def suspicious_tld(host: str) -> bool:
    if "." not in host:
        return False
    return host.rsplit(".", 1)[-1] in SUSPICIOUS_TLDS


def is_shortener(host: str) -> bool:
    return host in SHORTENERS


def brand_impersonation(host: str) -> tuple[bool, str | None]:
    if not host:
        return False, None

    canonical = base_domain(host)
    normalized = canonical.translate(COMMON_HOMOGLYPHS)

    for trusted, brand_name in BRANDS.items():
        if canonical == trusted:
            return False, None

        if trusted.replace("o", "0") == canonical or normalized == trusted:
            return True, brand_name

        trusted_head = trusted.split(".")[0]
        canonical_head = canonical.split(".")[0]
        if trusted_head in canonical_head and canonical != trusted:
            if abs(len(trusted_head) - len(canonical_head)) <= 2:
                return True, brand_name

    return False, None
