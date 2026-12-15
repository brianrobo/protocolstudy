# 스마트폰 폭(기본 390px)에서 페이지를 찍어 봅니다 (Git Bash)
#   bash _work/mobile.sh radio/ch03-rrc.html [light|dark] [height] [width]   (study/ 기준 경로)
# 결과: _work/render/<이름>_<mode>_m.png 와 _m_p0.png ... (2배 해상도)
R="$(cd "$(dirname "$0")/.." && pwd -W)"
PAGE="$1"; MODE="${2:-light}"; H="${3:-6000}"; W="${4:-390}"
OUT="$R/_work/render"; mkdir -p "$OUT"
NAME="$(echo "${PAGE%.html}" | tr / -)_${MODE}_m"
EXTRA=""; [ "$MODE" = dark ] && EXTRA="--force-dark-mode --blink-settings=preferredColorScheme=0"
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu --hide-scrollbars $EXTRA \
  --force-device-scale-factor=2 --allow-file-access-from-files \
  --user-data-dir="$OUT/chrome-prof-$NAME" --window-size=$W,$H --virtual-time-budget=4000 \
  --screenshot="$OUT/$NAME.png" "file:///$R/_work/mobile.html?p=$PAGE&w=$W&h=$H" 2>&1 | tail -1
powershell -NoProfile -ExecutionPolicy Bypass -File "$(cygpath -w "$R/_work/split.ps1")" "$(cygpath -w "$OUT/$NAME.png")"
