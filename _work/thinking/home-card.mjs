// 홈에 여섯 번째 트랙 카드를 넣고, 진행 막대를 맞춤:  node _work/thinking/home-card.mjs <끝낸 장 "1,2,3">
import { readFileSync, writeFileSync } from 'node:fs';
const done = (process.argv[2] || '1').split(',').map(Number), N = 14;
const card = `    <a class="track thinking" href="thinking/index.html">
      <div class="ic">🔍</div>
      <div class="t">Critical Thinking</div>
      <div class="bk">Browne · Keeley, Asking the Right Questions, 8th ed. (2007)</div>
      <div class="d">남의 글과 말을 그대로 받아들이지 않고 <b>물어서 가려 받는 법</b>입니다. 질문 열한 개를 한 장에 하나씩 익힙니다. 다른 노트의 "책과 spec 맞춰 보기"가 기대는 읽는 법입니다.</div>
      <div class="bar"><i style="width:${Math.round(done.length / N * 100)}%"></i></div>
      <div class="pg">${done.length} / ${N}장 작성됨 · ${done.map(d => d + '장').join(', ')}</div>
    </a>
`;
const f = 'study/index.html'; let s = readFileSync(f, 'utf8');
s = s.replace(/    <a class="track thinking"[\s\S]*?<\/a>\r?\n/, '');
s = s.replace(/(    <a class="track neteng"[\s\S]*?<\/a>\r?\n)/, '$1' + card);
s = s.replace('책 두 권, spec 두 묶음, 강의 슬라이드 한 벌을 단위별로 공부합니다. 다섯 노트는 같은 틀(원문 → 비유 → 다른 자료 → 확인)이고, 겹치는 절은 서로 링크로 이어집니다.', '책 세 권, spec 두 묶음, 강의 슬라이드 한 벌을 단위별로 공부합니다. 여섯 노트는 같은 틀(원문 → 비유 → 다른 자료 → 확인)이고, 겹치는 절은 서로 링크로 이어집니다. 여섯째 노트는 LTE가 아니라 <b>읽는 법</b>을 다룹니다.');
writeFileSync(f, s); console.log('home card', done.length + '/' + N);
