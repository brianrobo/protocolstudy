// 가이드 §22와 12절 표에 2장 진행을 적습니다 (다시 돌려도 같음)
import { readFileSync, writeFileSync } from 'node:fs';
const u = new URL('../STUDY_GUIDE.md', import.meta.url); let s = readFileSync(u, 'utf8');
const add = `- 진행(2026-12-27, 2장): **2장 What Are the Issue and the Conclusion? 완료** (\`study/thinking/ch02-issue-conclusion.html\`, 7절, ⚖️ 4개(2.1, 2.2, 2.5, 2.6), 그림 14개(움직이는 것 7), 절 안의 "써 보기" 5문제 + 퀴즈 10). 책의 절 여섯과 연습 문제를 그대로 일곱 절로 적었습니다. 2.7절은 책의 지문을 싣지 않고 책의 답이 보여 주는 찾는 방법만 적었고, "써 보기" 다섯 문제는 이 노트가 지은 엔지니어링 예입니다(\`q()\`를 📖 블록 안에 넣음). 🤔 2.7은 책의 지문 1 답에 이 장의 도구를 되돌려 쓴 것입니다(책은 prescriptive로 읽었고, descriptive로도 읽힌다는 것은 이 노트의 풀이). 책이 descriptive 질문의 첫머리 낱말을 굵은 글씨로 표시했다는데 글자 추출본으로는 범위를 확인하지 못했다고 페이지에 적었습니다(PDF 쪽을 그림으로 볼 도구가 없음). 📚 2.4의 change request 문장은 3gpp.org의 Change Requests 안내에서 읽은 것만 썼습니다(표지의 칸 이름은 확인하지 못해 쓰지 않음). 장을 잇는 일은 \`wire-ch02.mjs\`처럼 작은 스크립트로 합니다(목차 카드, 앞 장 pager). 다음은 3장 What Are the Reasons?(p.25–35). 2.4절에서 "받침이 다시 받쳐지는 사슬은 3장에서 확인"이라고 적어 두었으니 3장을 쓸 때 맞춰 봅니다. 2.2절의 "5장에서 확인"(가치 전제)도 같습니다.\n`;
if (!s.includes('진행(2026-12-27, 2장)')) { const k = '쓰려면 "다른 책" 블록으로 보탭니다.\n'; if (!s.includes(k)) throw new Error('자리 없음'); s = s.replace(k, k + add); }
s = s.replace('| 황록 | 1장 완료 (1 / 14) |', '| 황록 | 1–2장 완료 (2 / 14) |');
writeFileSync(u, s); console.log('guide ok');
