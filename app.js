(() => {
  const VIEWS = {
    home: document.getElementById('viewHome'),
    quiz: document.getElementById('viewQuiz'),
    result: document.getElementById('viewResult'),
  };

  const btnStart = document.getElementById('btnStart');
  const btnHow = document.getElementById('btnHow');
  const howto = document.getElementById('howto');
  const btnReset = document.getElementById('btnReset');

  const qText = document.getElementById('qText');
  const qCount = document.getElementById('qCount');
  const qGroup = document.getElementById('qGroup');
  const choicesEl = document.getElementById('choices');
  const progressBar = document.getElementById('progressBar');
  const btnBack = document.getElementById('btnBack');
  const btnNext = document.getElementById('btnNext');

  const typeNameEl = document.getElementById('typeName');
  const typeImageEl = document.getElementById('typeImage');
  const oracleCardEl = document.getElementById('oracleCard');
  const totalScoreEl = document.getElementById('totalScore');
  const typeDescEl = document.getElementById('typeDesc');
  const cardMsgEl = document.getElementById('cardMsg');
  const breakdownEl = document.getElementById('breakdown');

  const ctaTextEl = document.getElementById('ctaText');
  const ctaLineLinkEl = document.getElementById('ctaLineLink');
  const ctaLineNoteEl = document.getElementById('ctaLineNote');


  const btnPrint = document.getElementById('btnPrint');
  const btnRestart = document.getElementById('btnRestart');

  // A=0, B=1, C=2, D=3
  const OPTIONS = [
    { key: 'A', point: 0 },
    { key: 'B', point: 1 },
    { key: 'C', point: 2 },
    { key: 'D', point: 3 },
  ];

  const GROUPS = [
    { id: 'hikari', label: '光（ひかり）', range: [1, 4], image: 'assets/types/hikari.png' },
    { id: 'hibiki', label: '響（ひびき）', range: [5, 8], image: 'assets/types/hibiki.png' },
    { id: 'michi',  label: '道（みち）', range: [9, 12], image: 'assets/types/michi.png' },
    { id: 'nagomi', label: '和（なごみ）', range: [13, 16], image: 'assets/types/nagomi.png' },
    { id: 'sho',    label: '翔（しょう）', range: [17, 20], image: 'assets/types/sho.png' },
  ];

  const TYPES = {
    hikari: {
      name: '① 光（ひかり）タイプ — 解放と希望の案内人 —',
      oracle: '対応オラクルカード：11「魂の目覚め」',
      desc:
`あなたは「本来の自分へ戻る光」を思い出すことで、心の迷いがほどけ、道が自然に開けるタイプ。
他人の期待に合わせて生きてきた過去があったとしても、あなたの奥には、いつも静かな“真実の灯り”が宿っています。
その灯りを信じ始めた瞬間、あなたは一気に軽やかに、自由に、希望の方へと動き出します。
焦りも不安も、あなたの光を曇らせるために来ているのではなく、むしろ光を強めるためのきっかけです。
光タイプは「解放されていくほど強くなる人」。あなたの生き方そのものが、誰かの希望の光になります。`,
      msg:
`あなたの内側で眠っていた光が、静かに、しかし確かに動き出しています。
これまで信じていた限界や制限は、ただの“古い殻”にすぎませんでした。
あなたが本来持っていた直感・才能・希望が、いま再び呼吸しています。
焦らず、しかし止まらず、自分の光を信じて進んでください。
あなたの目覚めは、世界に新しい風を運ぶでしょう。`
    },
    hibiki: {
      name: '② 響（ひびき）タイプ — 感性共鳴・人を癒す響きの人 —',
      oracle: '対応オラクルカード：46「慈愛の泉」',
      desc:
`あなたは心の微細な動きを受け取り、人の痛み・優しさ・変化を深く感じ取れる“共鳴”の人。
その繊細さは時に生きづらさを生むけれど、同時に、誰かを支え、癒し、救う力にもなります。
あなたが自分の心の声を丁寧に扱い始めると、その響きはクリアになり、周囲へ温かい共振を広げます。
誰かのために頑張りすぎた心は、あなたの優しさが本物だった証拠です。
響タイプは「感じる力が才能そのもの」。あなたの優しさが世界を静かに変えていきます。`,
      msg:
`あなたの心は、静かな泉のように深く、豊かな優しさを湛えています。
その優しさはあなたの弱さではなく、むしろ最も強い力です。
人を思う気持ちがあなたを苦しめた時期もあったかもしれません。
しかし今は、その響きが世界を癒し、調和させる源になります。
まずはあなた自身が満たされること、それがすべての始まりです。`
    },
    michi: {
      name: '③ 道（みち）タイプ — 進む力・行動と選択のガイド —',
      oracle: '対応オラクルカード：16「未来への扉」',
      desc:
`あなたは“進む力”を持ったタイプ。選ぶ、決める、動く――これらが人生のテーマです。
時に迷いや恐れが生まれても、あなたが一歩踏み出すと、人生の景色は一気に変わります。
あなたは本質的にまっすぐで強く、魂が望む未来へ自分を連れて行く力を秘めています。
躊躇した時間さえも、あなたが次へ向かうための“助走”に変わります。
道タイプは「選択が現実を動かす人」。あなたの一歩は未来の扉を開きます。`,
      msg:
`目の前に、まだ誰も開けていない“あなただけの扉”があります。
不安や迷いがあっても構いません。
大切なのは、あなたがその扉の前に立っているという事実です。
小さな一歩が、未来の大きな景色を変えていきます。
勇気を持って伸ばしたその手で、扉を開く時が来ています。`
    },
    nagomi: {
      name: '④ 和（なごみ）タイプ — 調和・安心・心のやわらぎの守人 —',
      oracle: '対応オラクルカード：45「宥和の灯（ゆうわのあかり）」',
      desc:
`あなたは“安心とやわらかさ”が本質にある人。一緒にいる人を落ち着かせ、緊張を溶かし、心をゆるめていく存在です。
その雰囲気は意図せずとも誰かを救っており、あなたの時間・言葉・ふるまいは人に安心を与えます。
ただ、自分の気持ちを後回しにしやすいため、まずは「自分を安心させること」が鍵。
あなたがほっと息をつける時間が増えるほど、世界もあなたに合わせてやわらぎます。
和タイプは「やわらぎの力」が最大の魅力。あなたの存在自体が、周囲を癒す贈り物です。`,
      msg:
`あなたの心には、揺るぎない“やさしい灯り”があります。
その灯りは、人の緊張を溶かし、安心を思い出させる不思議な力です。
しかしまずは、あなた自身をその灯りの中で温めてください。
あなたがゆるむほど、世界もあなたに合わせてやわらぎます。
あなたの存在は、それだけで周囲を癒す贈り物です。`
    },
    sho: {
      name: '⑤ 翔（しょう）タイプ — 飛躍・拡大・未来を切り開く先駆者 —',
      oracle: '対応オラクルカード：31「飛翔の刻」',
      desc:
`あなたは“飛躍・拡大・未来創造”がテーマのタイプ。新しい世界へ飛び込む勇気、挑戦する力、変化を楽しむ心を持っています。
ただ、心が重くなると、行動する前に疲れてしまうこともあります。
だからこそ「不要な重り（恐れ・制限）」を外すことが最重要です。
制限が外れた翔タイプは、一気に羽ばたきます。
翔タイプは「未来から呼ばれる人」。あなたの飛躍が周りの人にも風を起こします。`,
      msg:
`あなたの翼はすでに準備が整っており、風も追い風になっています。
これまで感じていた重さや制限は、もうあなたを縛れません。
あなたが一歩踏み出せば、想像よりずっと高く遠くへ飛べるでしょう。
恐れではなく、未来の歓びにフォーカスしてください。
いまこそ、飛び立つとき。あなたの翔ける力は本物です。`
    }
  };

  const QUESTIONS = [
    { q: '【Q01】今のあなたは、自分の直感をどれくらい信じられていますか？',
      a: ['ほとんど信じていない', 'ときどき信じる', 'わりと信じて進める', 'ほぼ完全に信じて動ける'] },
    { q: '【Q02】最近、心が「軽くなった」と感じた瞬間はどれくらいありますか？',
      a: ['まったくない', '月に1回あるかないか', '週に何回かは感じる', 'ほぼ毎日感じている'] },
    { q: '【Q03】人の期待より、自分の本音を優先できていますか？',
      a: ['ほとんどできていない', 'ときどきできる', 'わりとできている', 'しっかりできている'] },
    { q: '【Q04】過去の失敗を思い出したとき、どれくらい心がざわつきますか？',
      a: ['強くざわつく', '少しざわつく', 'あまり気にならない', 'ほぼ気にならない'] },

    { q: '【Q05】あなたは、誰かに遠慮して自分の願いを引っ込めることがありますか？',
      a: ['かなりある', 'まあまあある', 'ときどきある', 'ほぼない'] },
    { q: '【Q06】新しい挑戦を前にしたとき、ワクワクと不安のどちらが大きいですか？',
      a: ['不安が圧倒的', 'やや不安が大きい', 'ワクワクがやや大きい', 'ほぼワクワク'] },
    { q: '【Q07】人の気持ちや空気を読みすぎて疲れることが多いですか？',
      a: ['とても多い', 'ときどきある', 'あまりない', 'ほぼない'] },
    { q: '【Q08】最近、自分の魅力や価値を素直に認められていますか？',
      a: ['まったくない', '少しある', '普通にある', 'よくある'] },

    { q: '【Q09】あなたは、人から褒められた時に「ありがとう」と受け取れますか？',
      a: ['ほぼ受け取れない', '少しなら受け取れる', 'まあまあ受け取れる', '素直に受け取れる'] },
    { q: '【Q10】心がざわつくとき、あなたは自分を落ち着かせる術を持っていますか？',
      a: ['まったく持っていない', '少しある', '普通にある', '十分にある'] },
    { q: '【Q11】「本当はこうしたい」と思っているのに我慢することがありますか？',
      a: ['よくある', 'ときどきある', 'たまにある', 'ほぼない'] },
    { q: '【Q12】大事な選択をするとき、あなたは頭と心、主にどちらを使っていると思いますか？',
      a: ['完全に頭で選ぶ', 'どちらかと言えば頭', 'どちらかと言えば心', 'ほぼ心'] },

    { q: '【Q13】あなたは、人生の流れを信頼して進むほうですか？',
      a: ['まったく信頼できない', '少しは信頼している', 'かなり信頼している', 'ほぼ完全に任せている'] },
    { q: '【Q14】自分を責めるクセが、まだ残っている感じがしますか？',
      a: ['強く残っている', '少し残っている', 'ほとんどない', 'ほぼない（もう卒業した）'] },
    { q: '【Q15】あなたは、ひとりで頑張りすぎる傾向があると思いますか？',
      a: ['かなりある', 'まあまあある', 'あまりない', 'ほぼない'] },
    { q: '【Q16】助けを求めることに抵抗がありますか？',
      a: ['かなりある', '少しある', 'あまりない', 'ほぼない'] },

    { q: '【Q17】自分の感情に気づいた時、その気持ちを大事にしていますか？',
      a: ['ほぼ無視してしまう', 'ときどき大事にできる', 'わりと大事にしてる', 'しっかり大切にしている'] },
    { q: '【Q18】「自分の人生を動かす力は自分にある」と思えていますか？',
      a: ['まったく思えない', '少し思える', 'けっこう思える', '強く思えている'] },
    { q: '【Q19】最近、魂がよろこんでいると感じた瞬間はありますか？',
      a: ['まったくない', '少しあった', 'よくある', 'かなりある'] },
    { q: '【Q20】あなたは、未来に対してどれくらい安心感を持っていますか？',
      a: ['ほぼ不安', 'やや不安', 'わりと安心', 'かなり安心'] },
  ];

  // state
  let idx = 0;
  let answers = new Array(QUESTIONS.length).fill(null); // 0-3 points

  function show(viewName){
    Object.values(VIEWS).forEach(v => v.classList.remove('view-active'));
    VIEWS[viewName].classList.add('view-active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function groupForQuestion(i){
    const qNum = i + 1;
    for (const g of GROUPS){
      if (qNum >= g.range[0] && qNum <= g.range[1]) return g;
    }
    return GROUPS[0];
  }

  

  // Card draw animation: uses the last image (翔) as the card back,
  // then flips to reveal the selected type image.
  function runCardDraw(frontSrc){
    const draw = document.getElementById('cardDraw');
    const card = document.getElementById('card3d');
    const front = document.getElementById('drawFrontImg');
    if(!draw || !card || !front) return;

    // set front image
    front.src = frontSrc;

    // show animation container and hide result image temporarily
    draw.classList.remove('hidden');
    typeImageEl.classList.add('is-hidden');

    // restart animation
    card.classList.remove('animate');
    void card.offsetWidth;
    card.classList.add('animate');

    const onEnd = (e) => {
      if(e.animationName !== 'cardFlip') return;
      card.removeEventListener('animationend', onEnd);
      draw.classList.add('hidden');
      typeImageEl.classList.remove('is-hidden');
    };
    card.addEventListener('animationend', onEnd);
  }

function renderQuestion(){
    const q = QUESTIONS[idx];
    const qNum = idx + 1;
    const g = groupForQuestion(idx);

    qCount.textContent = `Q${String(qNum).padStart(2,'0')} / 20`;
    qGroup.textContent = g.label;
    qText.textContent = q.q;

    const pct = (qNum - 1) / QUESTIONS.length * 100;
    progressBar.style.width = `${pct}%`;

    choicesEl.innerHTML = '';
    const current = answers[idx];

    q.a.forEach((text, optionIndex) => {
      const key = OPTIONS[optionIndex].key;
      const point = OPTIONS[optionIndex].point;

      const div = document.createElement('button');
      div.type = 'button';
      div.className = 'choice' + (current === point ? ' selected' : '');
      div.innerHTML = `<span class="label">${key}</span><span class="txt">${text}</span>`;
      div.addEventListener('click', () => {
        answers[idx] = point;
        // update selection
        [...choicesEl.querySelectorAll('.choice')].forEach(el => el.classList.remove('selected'));
        div.classList.add('selected');
        btnNext.disabled = false;
      });
      choicesEl.appendChild(div);
    });

    btnBack.disabled = idx === 0;
    btnNext.textContent = (idx === QUESTIONS.length - 1) ? '結果を見る' : '次へ';
    btnNext.disabled = (answers[idx] === null);
  }

  function calc(){
    const totals = {
      hikari: 0, hibiki: 0, michi: 0, nagomi: 0, sho: 0
    };

    answers.forEach((pt, i) => {
      const g = groupForQuestion(i);
      totals[g.id] += (pt ?? 0);
    });

    const totalScore = Object.values(totals).reduce((a,b) => a+b, 0);

    // pick highest group; tie-breaker: higher total, then later group
    let bestId = 'hikari';
    let best = -1;
    for (const g of GROUPS){
      const v = totals[g.id];
      if (v > best){
        best = v; bestId = g.id;
      }
    }
    return { totals, totalScore, bestId };
  }

  function renderResult(){
    const { totals, totalScore, bestId } = calc();
    const t = TYPES[bestId];
    const g = GROUPS.find(x => x.id === bestId);

    typeNameEl.textContent = t.name;
    oracleCardEl.textContent = t.oracle;
    totalScoreEl.textContent = `合計：${totalScore} 点（最大60）`;
    typeDescEl.textContent = t.desc;
    cardMsgEl.textContent = t.msg;

    typeImageEl.src = g?.image ?? 'assets/ui/placeholder.png';
    runCardDraw(typeImageEl.src);
    typeImageEl.onerror = () => { typeImageEl.src = 'assets/ui/placeholder.png'; };

if (breakdownEl) {
  breakdownEl.innerHTML = '';
  const maxPerGroup = 12; // 4 questions * 3

  for (const gg of GROUPS){
    const row = document.createElement('div');
    row.className = 'row';

    const name = document.createElement('div');
    name.className = 'name';
    name.textContent = gg.label.split('（')[0];

    const meter = document.createElement('div');
    meter.className = 'meter';

    const fill = document.createElement('div');
    fill.className = 'fill';
    fill.style.width = `${Math.round((totals[gg.id] / maxPerGroup) * 100)}%`;
    meter.appendChild(fill);

    const score = document.createElement('div');
    score.className = 'score';
    score.textContent = `${totals[gg.id]} / ${maxPerGroup}`;

    row.appendChild(name);
    row.appendChild(meter);
    row.appendChild(score);

    breakdownEl.appendChild(row);
  }
}

    progressBar.style.width = `100%`;
  }


    // --- CTA（診断結果の下の案内文） ---
    const CTA_TEXT =
`診断、おつかれさまでした。
ここまで進んでくれたあなただからこそ伝えたいことがあります。

もし今、
「もっと軽やかに進みたい」
「心の制限をゆるめたい」
「本来の自分に戻りたい」
そんな気持ちが少しでも芽生えたなら、

あなたの流れが“動き始めている”サインです。

わたしのLINEでは、ここでは公開していない

・心がふっと軽くなる言葉
・人生がスムーズに流れ始めるコツ
・のんちゃんからのショートメッセージ
・限定オラクルメッセージ

などを、必要なタイミングでお届けしています。

今よりもっと軽く、自由に、そして自分らしいペースで進みたい方は、
こちらから無料で参加できます。

あなたの次のステージは、もうすぐそこです。`;

const LINE_URL = 'https://line.me/R/ti/p/@370wymlk';


    if (ctaTextEl) ctaTextEl.textContent = CTA_TEXT;

    if (ctaLineLinkEl) {
      ctaLineLinkEl.href = LINE_URL;
   ctaLineLinkEl.style.pointerEvents = 'auto';
ctaLineLinkEl.style.opacity = '1';

    }
    if (ctaLineNoteEl) {
      ctaLineNoteEl.textContent = (LINE_URL === 'https://line.me/R/ti/p/@370wymlk')
        ? ''
        : `（${LINE_URL}）`;
    }


  function resetAll(){
    idx = 0;
    answers = new Array(QUESTIONS.length).fill(null);
    if (howto) howto.classList.add('hidden');

    show('home');
  }

  // events
 // ====== Gate overlay control ======
const gateOverlay = document.getElementById('gateOverlay');
const prefersReduced = false; // 提出用：常にアニメON


// 使い方の表示切り替え
if (btnHow && howto) {
  btnHow.addEventListener('click', () => {
    howto.classList.toggle('hidden');
  });
}

// フルスクリーン門を開いてからクイズへ
function startWithGate(){
  if (!gateOverlay || prefersReduced){
    // 演出をスキップ
    idx = 0;
    show('quiz');
    renderQuestion();
    return;
  }

  // アクティブ化 & スクロールロック
  gateOverlay.classList.add('is-active');
  document.body.classList.add('body--lock');

  // 少し間を置いて扉オープン
  setTimeout(() => gateOverlay.classList.add('is-opening'), 250);

  // その後、カメラ前進
  setTimeout(() => gateOverlay.classList.add('is-zoom'), 250 + 2200 + 200);

  // 完了 → 画面遷移
  const total = 250 + 2200 + 200 + 1600 + 150; // = 約4.4s
  setTimeout(() => {
    // 後片付け
    gateOverlay.classList.remove('is-active','is-opening','is-zoom');
    document.body.classList.remove('body--lock');

    // 診断開始
    idx = 0;
    show('quiz');
    renderQuestion();
  }, total);
}

if (btnStart) btnStart.addEventListener('click', startWithGate);


  if (btnReset) btnReset.addEventListener('click', resetAll);

if (btnBack) btnBack.addEventListener('click', () => {
  if (idx === 0) return;
  idx -= 1;
  renderQuestion();
});

if (btnNext) btnNext.addEventListener('click', () => {
  if (answers[idx] === null) return;
  if (idx === QUESTIONS.length - 1){
    show('result');
    renderResult();
    return;
  }
  idx += 1;
  renderQuestion();
});

if (btnRestart) btnRestart.addEventListener('click', () => {
  idx = 0;
  answers = new Array(QUESTIONS.length).fill(null);
  show('quiz');
  renderQuestion();
});

if (btnPrint) btnPrint.addEventListener('click', () => window.print());

  // first paint
  resetAll();
})();
