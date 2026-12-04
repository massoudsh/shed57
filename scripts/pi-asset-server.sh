#!/bin/bash
# pi-asset-server.sh
# یک static file server ساده روی Raspberry Pi 400 اجرا می‌کند
# که فونت‌ها و تصاویر سایت را سرو می‌کند.
#
# پیش‌نیاز روی Pi:
#   sudo apt install -y python3   (معمولاً از قبل نصب است)
#
# استفاده:
#   chmod +x scripts/pi-asset-server.sh
#   ./scripts/pi-asset-server.sh [port]
#
# بعد از اجرا: PUBLIC_ASSET_BASE=http://<Pi-IP>:8080 را در .env سرور تنظیم کن

PORT="${1:-8080}"
PUBLIC_DIR="$(cd "$(dirname "$0")/.." && pwd)/public"

echo "================================================"
echo " سوله ۵۷ — Asset Server روی Raspberry Pi"
echo "================================================"
echo " پوشه:   $PUBLIC_DIR"
echo " پورت:   $PORT"
echo ""

# IP آدرس Pi
PI_IP=$(hostname -I | awk '{print $1}')
echo " آدرس:   http://$PI_IP:$PORT"
echo ""
echo " مقدار PUBLIC_ASSET_BASE برای .env سرور:"
echo " PUBLIC_ASSET_BASE=http://$PI_IP:$PORT"
echo "================================================"
echo ""

# اجرا با Python3 (همراه CORS header برای fetch از سرور خارجی)
cd "$PUBLIC_DIR"
python3 - << 'PYEOF'
import http.server, sys, os

class CORSHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'public, max-age=86400')
        super().end_headers()

    def log_message(self, format, *args):
        pass  # بدون لاگ برای سکوت

port = int(os.environ.get('PORT', 8080))
server = http.server.HTTPServer(('0.0.0.0', port), CORSHandler)
print(f'در حال سرو از پوشه: {os.getcwd()}')
print(f'سرور روی پورت {port} فعال است. Ctrl+C برای خروج.\n')
server.serve_forever()
PYEOF
