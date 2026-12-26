import { readFileSync, writeFileSync } from 'node:fs';
const f = '_work/STUDY_GUIDE.md'; let s = readFileSync(f, 'utf8');
if (s.includes('## 22.')) { console.log('already'); process.exit(0); }
s = s.replace(/(\| 🧭 네트워크 공학 \|[^\n]*\n)/, `$1| 🔍 Critical Thinking | \`study/thinking/\` | Browne · Keeley, Asking the Right Questions 8판 (22절) | 황록 | 1장 완료 (1 / 14) |\n`);
s = s.replace('트랙 순서(사용자 지정): 무선 프로토콜 → Idle Mode → LTE Security → NTN → 네트워크 공학.', '트랙 순서(사용자 지정): 무선 프로토콜 → Idle Mode → LTE Security → NTN → 네트워크 공학 → Critical Thinking.');
s = s.replace('│  ├─ neteng/            ← 🧭 네트워크 공학(Keshav) 노트: index.html, chNN-….html\n', m => m + '│  ├─ thinking/          ← 🔍 Critical Thinking 노트: index.html, chNN-….html\n');
s += `
## 22. 여섯 번째 트랙: Critical Thinking (2026-12-27 추가)

- 사용자 지시: "Asking the Right Questions로 여섯 번째 트랙 만들어줘". 예전부터 공부하고 싶던 critical thinking을 LTE 노트 옆에 둡니다. 폴더 \`study/thinking/\`, 색 황록(\`#7a6c10\`, dark \`#d8c75c\`), 머리줄 이름 "🔍 Critical Thinking", 상호 링크 클래스 \`a.xlink.to-thinking\`. 공통 파일 등록은 \`node _work/thinking/wire-track.mjs\`(다시 돌려도 같음).
- **교재**: M. Neil Browne · Stuart M. Keeley, *Asking the Right Questions: A Guide to Critical Thinking*, 8판 (Pearson Prentice Hall, 2007). 14장 + Final Word, 본문 207쪽. 원본은 이 폴더 밖(\`D:/__Ebook/Asking the right question/\`)에 있고, 링크가 다른 책과 같은 꼴이 되도록 프로젝트 루트에 \`Asking the Right Questions 8th ed (Browne, Keeley).pdf\`로 **복사**해 두었습니다(\`*.pdf\`라 올라가지 않음). 원본 폴더에는 사용자가 2009–2010년에 만든 마인드맵 두 개(\`.mm\`)도 있습니다(아직 읽지 않음).
- **쪽 번호**: PDF 쪽 = 책 쪽 **+ 14**, 1장부터 끝까지 같습니다(머리글로 확인, \`_work/book_text/arq_pagemap.txt\`). 본문 텍스트는 \`_work/book_text/arq_FULL.txt\`(pdftotext -layout, 쪽 경계는 form feed). 장 시작 PDF 쪽: 15, 29, 39, 51, 67, 85, 97, 117, 131, 151, 169, 181, 195, 207, Final Word 219.
- **맨 앞의 영상(사용자 지시)**: 트랙 목차 맨 위 \`div.block.start#start\`에 YouTube Shorts 링크(\`C8GA_n9sweI\`, 제목 "우리가 반드시 책을 읽고 생각을 해야 하는 이유", 채널 쿼카씨네)를 둡니다. 접히지 않는 상자입니다(\`.block.start\`, 링크가 바로 보여야 함). 영상은 보지 못했으므로 내용을 옮겨 적지 않았고, 제목과 채널만 oEmbed로 확인했습니다. 이중사고(doublethink, Orwell 1984)는 영상과 따로 적은 개념입니다.
- **블록 순서** (절마다): 📖 \`block book\` 책 내용(쪽 링크) → 🤔 \`block why\` "왜 그럴까, 정말 그럴까"(책의 주장에 되묻기. 이 책이 가르치는 strong-sense를 책 자신에게 씀) → ⚖️ \`block trade\`(절의 절반 이상. 6장 기법에 꼭 맞지 않으면 \`ne\`를 빼고 "링크하지 않았다"고 적음) → 🚗 \`block analogy\` 비유 + 그림 → 📚 \`block ref\` "엔지니어의 일에서는"(책의 질문을 기술 문서, 측정, 설계 검토에 옮김. 다른 트랙의 실제 절로 링크). 📜 spec 블록은 없습니다(맨 위 "이 장에서 쓰는 자료" 표만 \`block spec\`).
- **비유는 트랙 전체가 하나**: **중고차 매장**(판매자의 말 = 글쓴이의 주장, 손님 = 읽는 사람). 열한 질문 ↔ 매장에서 묻는 말 대응표는 1장 1.9절. 뒤 장을 쓰면서 맞지 않는 대응은 고칩니다.
- **책과 노트를 가르는 규칙**: 책에 있는 것은 쪽을 적고, 없는 것은 "이 노트의 풀이"라고 적습니다(근거 줄 필수). 책의 예문은 옮겨 싣지 않고 요지만 씁니다(저작권). 영어 원문 인용은 Attention 상자와 짧은 문장 몇 개만, \`quote()\`로 쪽과 함께. 목차의 PART 1–4 묶음과 "네 걸음"은 책에 없는 이 노트의 구분입니다.
- **공개 사이트에서 지킬 것**: 📚 블록에는 일반적인 엔지니어링 관행과 이 사이트의 공개된 노트만 씁니다. 사용자의 회사, 특허 아이디어, 다른 개인 프로젝트의 내용은 쓰지 않습니다(21절과 같은 까닭).
- **도구** (\`_work/thinking/\`): \`tlib.mjs\`(블록 함수. 그림 함수는 \`neteng/nlib.mjs\` 것을 다시 내보냄: \`pg(책쪽)\`, \`book\`, \`quote\`, \`why\`, \`trade\`, \`ana\`, \`eng\`, \`note\`, \`q\`, \`x(트랙, 주소, 글자)\`) · \`chNNa.mjs\`, \`chNNb.mjs\`(절 원본) · \`chNNbuild.mjs\`(머리, 정리, 퀴즈를 붙여 \`study/thinking/chNN-….html\`을 씀) · \`home-card.mjs "1,2"\`(홈 카드와 진행 막대). 목차 카드는 \`<div class="ch"><span class="badge">예정</span>\`을 \`<a class="ch ready" href="…"><span class="badge">작성됨</span>…</a>\`로 손으로 바꿉니다.
- **검사**: \`node _work/check-page.mjs thinking/chNN-….html\` → \`node _work/check-links.mjs thinking/chNN-….html\`(2026-12-27에 \`%20\`이 든 파일 이름을 풀도록 고침) → \`node _work/check-anim.mjs study/thinking/chNN-….html\` → \`node _work/neteng/nshot.mjs thinking/chNN-….html <폴더>\`(그림 글자 넘침, 겹침) + \`tile.ps1\`로 모아 보기 → \`node _work/mobile-check.mjs 390 thinking\`.
- 진행(2026-12-27): **트랙 뼈대와 1장 The Benefit of Asking the Right Questions 완료** (\`study/thinking/ch01-benefit.html\`, 9절, ⚖️ 5개, 그림 17개(움직이는 것 9), 퀴즈 10). 책의 14절을 9절로 묶었습니다. Mill 인용의 출처(On Liberty 2장)는 원문을 열어 확인하지 않았다고 페이지에 적었습니다. 다음은 2장 What Are the Issue and the Conclusion?(p.15–23). 2장부터는 장 끝에 Practice Exercises가 있습니다. 책의 지문은 싣지 않고, 같은 기술을 쓰는 이 노트의 문제(엔지니어링 예)로 "써 보기"를 만듭니다. 지금 폴더에 있는 다른 critical thinking 책(\`D:/___공부방법론/\`의 Think More Think Better, Smart Thinking 등)은 읽지 않았고, 쓰려면 "다른 책" 블록으로 보탭니다.
`;
writeFileSync(f, s); console.log('guide updated', s.length);
