"""Generate printable QR codes for the Sundown menu. Usage: python tools/make_qr.py [url]"""
import sys
import segno

url = sys.argv[1] if len(sys.argv) > 1 else "https://tnaiyakul-lgtm.github.io/sundown/"
qr = segno.make(url, error="h")
# Black on white = most reliable to scan; print on a dark table card with a white margin.
qr.save("assets/qr/sundown-qr.svg", scale=10, border=4)
qr.save("assets/qr/sundown-qr.png", scale=20, border=4)
print("QR ->", url)
