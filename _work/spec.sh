# spec/book 텍스트 검색 도우미 (Git Bash)
#   source _work/spec.sh   후 사용
#   텍스트 파일: specs/_text/*.txt (ETSI PDF를 pdftotext로 변환), _work/book_text/*.txt
#
# pg   FILE LINE        : 그 줄이 있는 PDF 페이지 번호 (form feed 개수 + 1). ETSI spec은 이 값이 그대로 #page=N
# hd   FILE REGEX [N]   : 목차(....)를 뺀 본문 제목 찾기 → [파일 L줄 p페이지] 제목
# show FILE REGEX [N]   : 처음 매치된 곳부터 N줄(기본 20) 출력
pg(){ awk -v L=$2 'NR<=L{n+=gsub(/\f/,"")} END{print n+1}' $1; }
hd(){ grep -n -E "$2" $1 | grep -v '\.\.\.\.' | head -${3:-1} | while IFS=: read l rest; do echo "[$1 L$l p$(pg $1 $l)] $rest" | sed 's/  \+/ /g'; done; }
show(){ l=$(grep -n -E "$2" $1 | grep -v '\.\.\.\.' | head -1 | cut -d: -f1); echo "### $1 L$l p$(pg $1 $l)"; sed -n "${l},$((l+${3:-20}))p" $1 | sed 's/  \+/ /g' | grep -v '^\s*$'; }
