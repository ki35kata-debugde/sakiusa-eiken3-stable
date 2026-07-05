const dayOne = [
  {
    id: "v1", section: "単語・文法4択", type: "choice", title: "適切な語を選ぼう",
    prompt: "I was very tired, (   ) I went to bed early.",
    choices: ["but", "so", "or", "if"], answer: 1,
    hint: "前半は『とても疲れていた』、後半はその結果です。結果をつなぐ語を考えよう。",
    explanation: "正解は so です。so は『だから／それで』と原因と結果をつなぎます。but は逆接、or は選択、if は条件です。"
  },
  {
    id: "v2", section: "単語・文法4択", type: "choice", title: "会話に合う表現を選ぼう",
    prompt: "A: How often do you play tennis?\nB: (   )",
    choices: ["For two hours.", "Twice a week.", "At the park.", "With my sister."], answer: 1,
    hint: "How often は『どのくらいの頻度で』という質問です。",
    explanation: "正解は Twice a week.（週に2回）です。How often には回数や頻度で答えます。時間の長さは How long、場所は Where、相手は Who と結びつきます。"
  },
  {
    id: "v3", section: "単語・文法4択", type: "choice", title: "動詞の形を選ぼう",
    prompt: "My brother has (   ) to Canada three times.",
    choices: ["go", "went", "been", "going"], answer: 2,
    hint: "has の後ろには過去分詞が来ます。『行ったことがある』の経験を表す形です。",
    explanation: "正解は been です。have/has been to ～ で『～へ行ったことがある』という経験を表します。has gone to は『行ってしまって今ここにいない』という意味になります。"
  },
  {
    id: "v4", section: "単語・文法4択", type: "choice", title: "意味に合う単語を選ぼう",
    prompt: "Please (   ) me how to use this computer.",
    choices: ["say", "tell", "speak", "talk"], answer: 1,
    hint: "『人に～を伝える／教える』は tell + 人 + 内容 の形です。",
    explanation: "正解は tell です。tell me how to ～ で『～の仕方を私に教える』。say は発言内容、speak は言語や一方向の発話、talk は会話を表すことが多いです。"
  },
  {
    id: "v5", section: "単語・文法4択", type: "choice", title: "時制を見分けよう",
    prompt: "When I arrived at the station, the train (   ).",
    choices: ["leaves", "has left", "had left", "will leave"], answer: 2,
    hint: "駅に着いた時点よりも、電車が出たのはさらに前です。『過去より前』の形を使います。",
    explanation: "正解は had left です。過去のある時点より前に完了していたことは had + 過去分詞（過去完了）で表します。"
  },
  {
    id: "v6", section: "単語・文法4択", type: "choice", title: "不定詞の使い方を選ぼう",
    prompt: "I went to the library (   ) a book about animals.",
    choices: ["borrow", "to borrow", "borrowing", "borrowed"], answer: 1,
    hint: "図書館へ行った『目的』を表す形です。『～するために』は to + 動詞の原形を使います。",
    explanation: "正解は to borrow です。to + 動詞の原形は『～するために』という目的を表せます。I went ... to borrow ... で『借りるために行った』となります。"
  },
  {
    id: "w1", section: "Eメール／英作文", type: "writing", title: "週末の予定を伝えよう",
    prompt: "From: Ben\nWhat are you going to do this weekend?\n\n予定と、その理由を2文程度で書きましょう。",
    hint: `① 内容の例
・映画を見る watch a movie
・絵を描く draw pictures
・祖父母を訪ねる visit my grandparents
・友達とテニスをする play tennis with my friends など

② 文の形の例
I am going to ... . First, 理由1の文. Second, 理由2の文.
もしくは
I am going to ... because 理由1. Also, 理由2の文.`,
    models: [
      "I am going to watch a movie this weekend. I like movies because they are exciting, and I can enjoy them with my family.",
      "I am going to draw pictures this weekend. First, drawing is relaxing. Second, I want to make a picture for my mother.",
      "I am going to visit my grandparents this weekend. I am excited because I can talk with them and help them in the garden."
    ],
    checkpoints: ["going to", "because"],
    explanation: "決まっている予定は be going to + 動詞の原形で表します。I am going to の am を落とさないこと、質問に対する予定と理由の両方を書くことが大切です。because の後ろには主語＋動詞を置きます。理由を2つ並べるときは First, ... Second, ... が便利です。"
  },
  {
    id: "r1", section: "長文読解", type: "reading", title: "図書館の新しい活動",
    passage: `A New Saturday Club

Mika likes reading books, but she did not often visit the town library. Last month, her friend Sara told her about a new Saturday club there. In the club, students read a short English story and talk about their favorite part. They can also draw a picture about the story.

Mika joined the club for the first time last Saturday. At first, she was nervous because she did not know the other students. However, a boy named Ken asked her about her picture. They found that they both liked stories about animals. After the club, Mika borrowed two English books. She plans to return next Saturday.`,
    prompt: "文章を読んで、3つの質問に答えましょう。",
    hint: "最初に質問文のキーワードを確認し、本文から同じ意味の部分を探しましょう。人・理由・次の予定に注目です。",
    explanation: "長文は、設問の疑問詞（Who / Why / What）とキーワードを先に確認し、本文中の同じ意味の一文を根拠にして答えます。",
    subquestions: [
      { q: "1. Who told Mika about the Saturday club?", choices: ["Her teacher", "Her friend Sara", "A boy named Ken", "A librarian"], answer: 1, explanation: "第1段落の her friend Sara told her about ... が根拠です。Who を聞かれたら、人名や人物を探します。" },
      { q: "2. Why was Mika nervous at first?", choices: ["She did not like English.", "She forgot her picture.", "She did not know the other students.", "She could not find the library."], answer: 2, explanation: "第2段落の because she did not know the other students がそのまま理由です。Why の答えは because の近くにあることが多いです。" },
      { q: "3. What does Mika plan to do?", choices: ["Visit the club again next Saturday", "Buy two animal books", "Teach English to Ken", "Start a club at school"], answer: 0, explanation: "最後の She plans to return next Saturday. が根拠です。return はここでは『もう一度来る』という意味です。" }
    ]
  },
  {
    id: "i1", section: "面接練習", type: "self", title: "自分のことを答えよう",
    prompt: "質問を声に出して読み、英語で答えてみましょう。\n\nWhat do you like to do after school?",
    hint: "I like to ... after school. と始めます。例：read books / play soccer / listen to music",
    model: "I like to listen to music after school. It helps me relax.",
    explanation: "最初は1～2文で十分です。What do you like to do? には I like to + 動詞の原形 で答えられます。"
  },
  {
    id: "p1", section: "音読練習", type: "self", title: "落ち着いて音読しよう",
    prompt: `次の英文を声に出して読んでください。

Many people enjoy visiting parks on weekends. They walk, play sports, or have lunch with their families. Parks are also good places to learn about trees and birds.`,
    hint: "意味のまとまりごとに少し区切ります。Many people / enjoy visiting parks / on weekends. のように読むと落ち着きます。",
    model: "音読のポイント：enjoy visiting はつなげて読み、walk / play sports / have lunch の3つを同じリズムで読みましょう。",
    explanation: "全部を速く読む必要はありません。句読点と意味のまとまりで区切り、語尾まで声に出せれば十分です。"
  }
];

const standardDays = window.createEikenDays(dayOne);
let problemDays = loadProblemDays();
const startDate = new Date(2026, 6, 5);
const today = new Date();
const automaticDay = ((Math.floor((new Date(today.getFullYear(), today.getMonth(), today.getDate()) - startDate) / 86400000) % 10) + 10) % 10;
let selectedDay = automaticDay;
let activities = problemDays[selectedDay];
const defaultState = { answered: 0, correct: 0, reviewIds: [], history: [], sessions: 0, lastStudied: null, rankScore: 0, rabbitStyle: "normal" };
let study = loadState();
study.rankScore = Math.max(-10, Math.min(9, Number(study.rankScore) || 0));
study.reviewIds = study.reviewIds.filter(id => findActivity(id));
let current = 0;
let selectedChoice = null;
let selectedReading = [];
let answeredCurrent = false;
let hintTimer = null;
let mascotTimer = null;
let mascotIndex = 0;
let reactionTimer = null;
let currentRabbitState = "idle";
let currentAttemptId = createAttemptId();

const $ = id => document.getElementById(id);
const els = {
  sectionLabel: $("sectionLabel"), questionCounter: $("questionCounter"), progressBar: $("progressBar"),
  questionTitle: $("questionTitle"), questionPrompt: $("questionPrompt"), answerArea: $("answerArea"),
  hintButton: $("hintButton"), hintText: $("hintText"), feedback: $("feedback"),
  submitButton: $("submitButton"), nextButton: $("nextButton"), reviewList: $("reviewList"),
  recordSummary: $("recordSummary"), answeredCount: $("answeredCount"), correctCount: $("correctCount"), reviewCount: $("reviewCount"),
  rabbitSpeech: $("rabbitSpeech"), rabbitImage: $("rabbitImage"), rankName: $("rankName"), rankScore: $("rankScore"),
  dashboardRankName: $("dashboardRankName"), daySelect: $("daySelect"), problemEditor: $("problemEditor"), adminMessage: $("adminMessage")
};

function loadProblemDays() {
  try {
    const saved = JSON.parse(localStorage.getItem("eiken3-problem-days"));
    return Array.isArray(saved) && saved.length >= 10 ? saved : structuredClone(standardDays);
  } catch { return structuredClone(standardDays); }
}
function findActivity(id) { return problemDays.flat().find(activity => activity.id === id); }
function loadState() { try { return { ...defaultState, ...JSON.parse(localStorage.getItem("eiken3-study")) }; } catch { return { ...defaultState }; } }
function saveState() { localStorage.setItem("eiken3-study", JSON.stringify(study)); updateDashboard(); }
function createAttemptId() { return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`; }
function startNewAttempt() { currentAttemptId = createAttemptId(); }
function latestAttemptResults() {
  if (!study.history.length) return [];
  const latestAttemptId = study.history[0].attemptId || "legacy";
  const latestItems = study.history.filter(item => (item.attemptId || "legacy") === latestAttemptId);
  const latestByQuestion = new Map();
  latestItems.forEach(item => {
    if (!latestByQuestion.has(item.id)) latestByQuestion.set(item.id, item);
  });
  return [...latestByQuestion.values()];
}
function addReview(id) { if (!study.reviewIds.includes(id)) study.reviewIds.push(id); }
function rankForScore(score = study.rankScore) {
  return window.SAKIUSA_RANKS.reduce((currentRank, rank) => score >= rank.min ? rank : currentRank, window.SAKIUSA_RANKS[0]);
}
function scoreLabel(score) { return score > 0 ? `+${score}` : String(score); }
function applyRankResult(good) {
  const oldScore = study.rankScore;
  const oldRank = rankForScore(oldScore);
  study.rankScore = Math.max(-10, Math.min(9, oldScore + (good ? 1 : -1)));
  const newRank = rankForScore(study.rankScore);
  if (oldRank.name === newRank.name) return null;
  return { rank: newRank, direction: study.rankScore > oldScore ? "up" : "down" };
}
function enableHint() { els.hintButton.disabled = false; els.hintButton.textContent = "ヒントを見る"; }
function say(text) { els.rabbitSpeech.textContent = text; }
function revealHint() { els.hintText.hidden = false; enableHint(); setRabbitState("waiting", 2200); restartMascotTimer(); }

const rabbitImages = {
  idle: "assets/sakiusa-idle.gif", waiting: "assets/sakiusa-waiting.gif", correct: "assets/sakiusa-correct.gif",
  wrong: "assets/sakiusa-wrong.gif", complete: "assets/sakiusa-complete.gif"
};
function rankedIdleImage(score = study.rankScore) {
  if (score >= 9) return "assets/sakiusa-idle-himiko.png";
  if (score >= 7) return "assets/sakiusa-idle-princess.png";
  if (score >= 4) return "assets/sakiusa-idle-strategist.png";
  if (score <= -8) return "assets/sakiusa-idle-fallen.png";
  if (score <= -2) return "assets/sakiusa-idle-kemari.png";
  return rabbitImages.idle;
}
function outfitKeyForScore(score = study.rankScore) {
  if (score >= 9) return "himiko";
  if (score >= 7) return "princess";
  if (score >= 4) return "strategist";
  if (score <= -8) return "fallen";
  if (score <= -2) return "kemari";
  return "default";
}
function rankedRabbitImage(state) {
  const outfit = outfitKeyForScore();
  if (outfit === "default") return rabbitImages[state];
  if (state === "idle" || state === "waiting") return rankedIdleImage();
  if (state === "correct" || state === "complete") return `assets/sakiusa-correct-${outfit}.png`;
  if (state === "wrong") return `assets/sakiusa-wrong-${outfit}.png`;
  return rankedIdleImage();
}
function setRabbitState(state, duration = 0) {
  clearTimeout(reactionTimer);
  currentRabbitState = state;
  const image = rankedRabbitImage(state);
  els.rabbitImage.src = `${image}?state=${state}&rank=${study.rankScore}&v=20260706-1`;
  els.rabbitImage.alt = `${state}のさきうさ`;
  if (duration) reactionTimer = setTimeout(() => setRabbitState("idle"), duration);
}

function mascotLines() {
  return [
    ...window.SAKIUSA_LINES.cheer,
    ...window.SAKIUSA_LINES.tips,
    ...window.SAKIUSA_LINES.jokes,
    ...window.SAKIUSA_LINES.vocabulary,
    ...rankForScore().idle,
    ...window.SAKIUSA_OUTFIT_LINES[outfitKeyForScore()]
  ];
}
function randomLine(group) { return group[Math.floor(Math.random() * group.length)]; }
function nextMascotLine() {
  const lines = mascotLines();
  mascotIndex = (mascotIndex + 37) % lines.length;
  say(lines[mascotIndex]);
  restartMascotTimer();
}
function restartMascotTimer() {
  clearTimeout(mascotTimer);
  mascotTimer = setTimeout(nextMascotLine, 12000);
}

function choiceButtons(choices, onSelect, groupClass = "choices") {
  const wrap = document.createElement("div"); wrap.className = groupClass;
  choices.forEach((choice, index) => {
    const button = document.createElement("button"); button.className = "choice"; button.textContent = `${index + 1}. ${choice}`;
    button.addEventListener("click", () => { if (answeredCurrent) return; onSelect(index, wrap); });
    wrap.appendChild(button);
  });
  return wrap;
}

function renderQuestion() {
  clearTimeout(hintTimer);
  const q = activities[current];
  selectedChoice = null; selectedReading = []; answeredCurrent = false;
  els.sectionLabel.textContent = q.section;
  els.questionCounter.textContent = `${current + 1} / ${activities.length}`;
  els.progressBar.style.width = `${((current + 1) / activities.length) * 100}%`;
  els.questionTitle.textContent = q.title;
  els.questionPrompt.textContent = q.type === "reading" ? `${q.passage}\n\n${q.prompt}` : q.prompt;
  els.feedback.hidden = true; els.feedback.className = "feedback"; els.feedback.innerHTML = "";
  els.nextButton.hidden = true; els.submitButton.hidden = false;
  els.submitButton.textContent = q.type === "self" ? "完了した" : "答える";
  els.hintText.hidden = true; els.hintText.textContent = q.hint;
  els.hintButton.disabled = true; els.hintButton.textContent = "ヒントは3秒後";
  say("まずは問題をよく読むでおじゃ。");
  setRabbitState("idle");

  if (q.type === "choice") {
    els.answerArea.replaceChildren(choiceButtons(q.choices, (index, wrap) => {
      selectedChoice = index;
      wrap.querySelectorAll(".choice").forEach((el, i) => el.classList.toggle("selected", i === index));
    }));
  } else if (q.type === "writing") {
    const textarea = document.createElement("textarea"); textarea.id = "writingAnswer";
    textarea.placeholder = "ここに英語で書いてみよう…"; textarea.setAttribute("aria-label", "英作文の回答");
    els.answerArea.replaceChildren(textarea);
  } else if (q.type === "reading") {
    const container = document.createElement("div"); container.className = "reading-questions";
    q.subquestions.forEach((sub, subIndex) => {
      const block = document.createElement("section"); block.className = "reading-question";
      const heading = document.createElement("h3"); heading.textContent = sub.q; block.appendChild(heading);
      block.appendChild(choiceButtons(sub.choices, (index, wrap) => {
        selectedReading[subIndex] = index;
        wrap.querySelectorAll(".choice").forEach((el, i) => el.classList.toggle("selected", i === index));
      }, "choices reading-choices"));
      container.appendChild(block);
    });
    els.answerArea.replaceChildren(container);
  } else {
    els.answerArea.replaceChildren();
  }
  hintTimer = setTimeout(() => { enableHint(); nextMascotLine(); }, 3000);
}

function submitAnswer() {
  if (answeredCurrent) return;
  const q = activities[current];
  if (q.type === "choice") return submitChoice(q);
  if (q.type === "writing") return submitWriting(q);
  if (q.type === "reading") return submitReading(q);
  return submitSelf(q);
}

function recordResult(good, q, userAnswer = "") {
  const rankChange = applyRankResult(good);
  study.answered++;
  if (good) study.correct++; else addReview(q.id);
  study.lastStudied = new Date().toISOString();
  study.history.unshift({
    at: study.lastStudied,
    attemptId: currentAttemptId,
    day: selectedDay,
    id: q.id,
    section: q.section,
    title: q.title,
    prompt: q.type === "reading" ? `${q.passage}\n\n${q.prompt}` : q.prompt,
    answer: userAnswer || "（自己評価）",
    good,
    rankScore: study.rankScore,
    rankName: rankForScore().name,
    explanation: good ? "" : q.explanation
  });
  study.history = study.history.slice(0, 100);
  saveState();
  if (rankChange) say(rankChange.rank[rankChange.direction]);
  answeredCurrent = true; els.submitButton.hidden = true; els.nextButton.hidden = false;
}

function submitChoice(q) {
  if (selectedChoice === null) return alert("答えを1つ選んでください。");
  const good = selectedChoice === q.answer;
  document.querySelectorAll(".choice").forEach((el, i) => { if (i === q.answer) el.classList.add("correct"); if (i === selectedChoice && !good) el.classList.add("wrong"); });
  if (good) {
    showFeedback("正解！", "よくできました。次の問題へ進みましょう。", true);
    say(randomLine(window.SAKIUSA_LINES.correct)); setRabbitState("correct", 2600);
  } else {
    showFeedback("ここが学びポイント", q.explanation, false);
    say(randomLine(window.SAKIUSA_LINES.wrong)); setRabbitState("wrong", 2800);
  }
  recordResult(good, q, q.choices[selectedChoice]);
}

function submitWriting(q) {
  const answer = $("writingAnswer").value.trim();
  if (answer.length < 8) return alert("短くても大丈夫。まずは英語で1文書いてみよう。");
  const missing = q.checkpoints.filter(word => !answer.toLowerCase().includes(word));
  const good = missing.length === 0;
  const examples = q.models.map((model, index) => `<p class="model-answer"><strong>満点を目指せる例 ${index + 1}</strong><br>${model}</p>`).join("");
  showFeedback(good ? "大切な要素が入っています" : "ここを直すともっと伝わるよ",
    `${missing.length ? `<strong>確認したい表現：</strong> ${missing.join(" / ")}<br>` : ""}${q.explanation}${examples}`, good, true);
  say(good ? "大切な形が入っているでおじゃ！" : "答えの例と比べてみるでおじゃ。");
  setRabbitState(good ? "correct" : "wrong", 2800);
  recordResult(good, q, answer);
}

function submitReading(q) {
  if (selectedReading.filter(v => v !== undefined).length !== q.subquestions.length) return alert("3問すべてに答えてください。");
  let correct = 0;
  const blocks = document.querySelectorAll(".reading-question");
  const details = q.subquestions.map((sub, i) => {
    const good = selectedReading[i] === sub.answer; if (good) correct++;
    blocks[i].querySelectorAll(".choice").forEach((el, choiceIndex) => { if (choiceIndex === sub.answer) el.classList.add("correct"); if (choiceIndex === selectedReading[i] && !good) el.classList.add("wrong"); });
    return `<p><strong>${i + 1}問目：${good ? "正解" : "復習しよう"}</strong><br>${sub.explanation}</p>`;
  }).join("");
  const good = correct === q.subquestions.length;
  const readingAnswer = q.subquestions.map((sub, i) => `${i + 1}: ${sub.choices[selectedReading[i]]}`).join(" / ");
  showFeedback(`${correct} / ${q.subquestions.length} 問正解`, details, good, true);
  say(good ? "全問正解、お見事でおじゃ！" : "根拠の文を一緒に確認するでおじゃ。");
  setRabbitState(good ? "correct" : "wrong", 2800);
  recordResult(good, q, readingAnswer);
}

function submitSelf(q) {
  answeredCurrent = true;
  els.feedback.hidden = false; els.feedback.className = "feedback good";
  els.feedback.innerHTML = `<h3>答えの例・確認ポイント</h3><p class="model-answer">${q.model}</p><p>${q.explanation}</p>
    <div class="self-rating"><button id="selfGood" class="primary-button">できた</button><button id="selfRetry" class="ghost-button">もう一度する</button></div>`;
  els.submitButton.hidden = true;
  $("selfGood").addEventListener("click", () => { say(randomLine(window.SAKIUSA_LINES.selfGood)); setRabbitState("complete", 2800); recordResult(true, q, "できた"); els.nextButton.hidden = false; $("selfGood").disabled = true; $("selfRetry").disabled = true; });
  $("selfRetry").addEventListener("click", () => {
    say("もう一度ゆっくり挑戦するでおじゃ。"); setRabbitState("waiting", 2200);
    recordResult(false, q, "もう一度する");
    answeredCurrent = false; els.feedback.hidden = true; els.submitButton.hidden = false; els.nextButton.hidden = true;
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function showFeedback(title, body, good, html = false) {
  els.feedback.hidden = false; els.feedback.className = `feedback ${good ? "good" : "review"}`;
  els.feedback.innerHTML = `<h3>${title}</h3>${html ? body : `<p>${body}</p>`}`;
}

function nextQuestion() {
  if (current < activities.length - 1) { current++; renderQuestion(); window.scrollTo({ top: 0, behavior: "smooth" }); }
  else { study.sessions++; saveState(); say("一セット完了でおじゃ！本当によく頑張ったでおじゃる。"); setRabbitState("complete", 4000); document.querySelector('[data-view="record"]').click(); }
}

function renderReview(mode = "mistakes") {
  const items = mode === "all" ? activities : study.reviewIds.map(id => findActivity(id)).filter(Boolean);
  if (!items.length) { els.reviewList.innerHTML = '<p class="empty-state">復習する問題はまだありません。</p>'; return; }
  els.reviewList.innerHTML = items.map(q => {
    const examples = q.models ? q.models.map((m, i) => `<p class="model-answer"><strong>答えの例 ${i + 1}：</strong><br>${m}</p>`).join("") : (q.model ? `<p class="model-answer"><strong>答えの例：</strong><br>${q.model}</p>` : "");
    const reading = q.subquestions ? q.subquestions.map((sub, i) => `<p><strong>設問${i + 1}：</strong>${sub.q}<br>${sub.explanation}</p>`).join("") : "";
    return `<div class="review-item"><strong>${q.section}：${q.title}</strong><p>${q.type === "reading" ? q.passage : q.prompt}</p><p><strong>学びポイント：</strong>${q.explanation}</p>${reading}${examples}</div>`;
  }).join("");
}

function initDaySelector() {
  els.daySelect.innerHTML = problemDays.map((_, i) => `<option value="${i}">${i + 1}日目${i === automaticDay ? "（今日）" : ""}</option>`).join("");
  els.daySelect.value = String(selectedDay);
  $("dailyBadge").hidden = selectedDay !== automaticDay;
}

function switchDay(day) {
  selectedDay = Number(day);
  activities = problemDays[selectedDay];
  current = 0;
  startNewAttempt();
  $("dailyBadge").hidden = selectedDay !== automaticDay;
  renderQuestion();
  renderAdmin();
}

function renderAdmin() {
  els.problemEditor.value = JSON.stringify(problemDays[selectedDay], null, 2);
  els.adminMessage.textContent = `${selectedDay + 1}日目を編集中です。`;
}

function saveEditedDay() {
  try {
    const parsed = JSON.parse(els.problemEditor.value);
    if (!Array.isArray(parsed) || parsed.length === 0 || parsed.some(item => !item.id || !item.type || !item.title)) throw new Error("問題の配列として読み取れません");
    problemDays[selectedDay] = parsed;
    activities = problemDays[selectedDay];
    localStorage.setItem("eiken3-problem-days", JSON.stringify(problemDays));
    current = 0; renderQuestion();
    els.adminMessage.textContent = "この日の問題を端末内へ保存しました。";
  } catch (error) { els.adminMessage.textContent = `保存できません：${error.message}`; }
}

function resetProblemDays() {
  if (!confirm("編集した問題をすべて標準の10日分へ戻しますか？")) return;
  problemDays = structuredClone(standardDays);
  localStorage.removeItem("eiken3-problem-days");
  activities = problemDays[selectedDay]; current = 0;
  initDaySelector(); renderQuestion(); renderAdmin();
  els.adminMessage.textContent = "標準問題へ戻しました。";
}

function exportProblemDays() {
  const blob = new Blob([JSON.stringify(problemDays, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a"); link.href = url; link.download = "eiken3-problems-10days.json"; link.click();
  URL.revokeObjectURL(url); els.adminMessage.textContent = "10日分のJSONを書き出しました。";
}

async function importProblemDays(file) {
  try {
    const parsed = JSON.parse(await file.text());
    if (!Array.isArray(parsed) || parsed.length < 10 || parsed.some(day => !Array.isArray(day))) throw new Error("10日分の配列ではありません");
    problemDays = parsed; localStorage.setItem("eiken3-problem-days", JSON.stringify(problemDays));
    selectedDay = 0; activities = problemDays[0]; current = 0;
    initDaySelector(); renderQuestion(); renderAdmin(); els.adminMessage.textContent = "JSONを読み込みました。";
  } catch (error) { els.adminMessage.textContent = `読み込めません：${error.message}`; }
}

function renderRecord() {
  const visibleHistory = latestAttemptResults();
  const latestAnswered = visibleHistory.length;
  const latestCorrect = visibleHistory.filter(item => item.good).length;
  const rate = latestAnswered ? Math.round((latestCorrect / latestAnswered) * 100) : 0;
  const last = study.lastStudied ? new Date(study.lastStudied).toLocaleString("ja-JP") : "まだありません";
  const rank = rankForScore();
  els.recordSummary.innerHTML = `<div class="record-row"><span>現在の階級</span><strong>${rank.name}（${scoreLabel(study.rankScore)}）</strong></div><div class="record-row"><span>今回の回答</span><strong>${latestAnswered}</strong></div><div class="record-row"><span>今回できた</span><strong>${latestCorrect}</strong></div><div class="record-row"><span>今回の正答率</span><strong>${rate}%</strong></div><div class="record-row"><span>完了したセット</span><strong>${study.sessions}回</strong></div><div class="record-row"><span>最後の学習</span><strong>${last}</strong></div>`;
  $("historyBody").innerHTML = visibleHistory.length ? visibleHistory.map(item => `<tr>
    <td>${new Date(item.at).toLocaleString("ja-JP")}</td><td><details><summary><strong>${item.section}</strong><br>${item.title}</summary><p>${escapeHtml(item.prompt || "")}</p></details></td>
    <td>${escapeHtml(item.answer)}</td>
    <td class="${item.good ? "result-good" : "result-review"}">${item.good ? "できた" : "復習"}</td><td>${item.good ? "—" : item.explanation}</td>
  </tr>`).join("") : '<tr><td colspan="5" class="empty-state">回答履歴はまだありません。</td></tr>';
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char]));
}

function updateDashboard() {
  const latest = latestAttemptResults();
  const rank = rankForScore();
  els.answeredCount.textContent = latest.length;
  els.correctCount.textContent = latest.filter(item => item.good).length;
  els.reviewCount.textContent = study.reviewIds.length;
  els.rankScore.textContent = scoreLabel(study.rankScore);
  els.rankName.textContent = rank.name;
  els.dashboardRankName.textContent = rank.name;
  document.querySelectorAll(".style-option").forEach(button => button.classList.remove("selected"));
  $(`${study.rabbitStyle === "gekokujo" ? "gekokujo" : "normal"}Mode`).classList.add("selected");
  if (currentRabbitState === "idle") setRabbitState("idle");
}
document.querySelectorAll(".tab[data-view]").forEach(tab => tab.addEventListener("click", () => {
  document.querySelectorAll(".tab[data-view]").forEach(t => t.classList.toggle("active", t === tab));
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  $(`${tab.dataset.view}View`).classList.add("active"); if (tab.dataset.view === "review") renderReview(); if (tab.dataset.view === "record") renderRecord(); if (tab.dataset.view === "admin") renderAdmin();
}));
function setRabbitStyle(style, score, message) {
  study.rabbitStyle = style;
  study.rankScore = score;
  saveState();
  setRabbitState("idle");
  say(message);
  $("rabbitStylePanel").hidden = true;
  $("rabbitStyleButton").setAttribute("aria-expanded", "false");
  document.querySelectorAll(".style-option").forEach(button => button.classList.remove("selected"));
  $(`${style}Mode`).classList.add("selected");
}
$("rabbitStyleButton").addEventListener("click", () => {
  const panel = $("rabbitStylePanel");
  panel.hidden = !panel.hidden;
  $("rabbitStyleButton").setAttribute("aria-expanded", String(!panel.hidden));
});
$("gekokujoMode").addEventListener("click", () => setRabbitStyle("gekokujo", -10, "石川五右衛門から下剋上の始まりでおじゃ！ 頂まで駆け上がるぞよ。"));
$("normalMode").addEventListener("click", () => setRabbitStyle("normal", 0, "普通のさきうさから始めるでおじゃ。今日も一問ずつ参ろうぞ。"));
els.hintButton.addEventListener("click", () => { if (!els.hintButton.disabled) revealHint(); });
$("rabbitHint").addEventListener("click", () => { nextMascotLine(); setRabbitState("idle"); });
els.submitButton.addEventListener("click", submitAnswer); els.nextButton.addEventListener("click", nextQuestion);
$("clearReview").addEventListener("click", () => { study.reviewIds = []; saveState(); renderReview(); });
$("showMistakes").addEventListener("click", () => { $("showMistakes").classList.add("active"); $("showAllQuestions").classList.remove("active"); renderReview("mistakes"); });
$("showAllQuestions").addEventListener("click", () => { $("showAllQuestions").classList.add("active"); $("showMistakes").classList.remove("active"); renderReview("all"); });
els.daySelect.addEventListener("change", event => switchDay(event.target.value));
$("saveProblems").addEventListener("click", saveEditedDay);
$("resetProblems").addEventListener("click", resetProblemDays);
$("exportProblems").addEventListener("click", exportProblemDays);
$("importProblems").addEventListener("change", event => { if (event.target.files[0]) importProblemDays(event.target.files[0]); });
$("resetRecord").addEventListener("click", () => { if (confirm("学習記録をすべてリセットしますか？")) { study = { ...defaultState }; saveState(); renderRecord(); } });
document.addEventListener("click", event => { if (!event.target.closest(".rabbit-hint")) restartMascotTimer(); });
initDaySelector(); updateDashboard(); renderQuestion(); renderAdmin(); restartMascotTimer();
