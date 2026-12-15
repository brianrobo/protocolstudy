# 학습 페이지 렌더링 확인 (Git Bash)
#   bash _work/render.sh ch02-idle-mode.html [light|dark] [height]
# 결과: _work/render/<이름>_<mode>.png 와 2400px씩 자른 _p0.png, _p1.png ...
R="$(cd "$(dirname "$0")/.." && pwd -W)"   # D:/... 형식
PAGE="$1"; MODE="${2:-light}"; H="${3:-24000}"
OUT="$R/_work/render"; mkdir -p "$OUT"
NAME="${PAGE%.html}_$MODE"
EXTRA=""; [ "$MODE" = dark ] && EXTRA="--force-dark-mode --blink-settings=preferredColorScheme=0"
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu --hide-scrollbars $EXTRA \
  --user-data-dir="$OUT/chrome-prof-$NAME" --window-size=1280,$H \
  --screenshot="$OUT/$NAME.png" "file:///$R/study/$PAGE" 2>&1 | tail -1
powershell -NoProfile -ExecutionPolicy Bypass -File "$(cygpath -w "$R/_work/split.ps1")" "$(cygpath -w "$OUT/$NAME.png")"
