(function () {
  "use strict";

  var STORAGE_KEY = "aiAvatarGame_v1";

  var chapters = [
    {
      title: "AI란 무엇인가?",
      story: [
        "안녕! 나는 너의 학습 안내자, '피코 선생님'이야.",
        "오늘부터 네 아바타 {name}(이)와 함께 AI(인공지능)에 대해 하나씩 배워볼 거야.",
        "AI는 사람처럼 스스로 학습하고 판단할 수 있도록 만든 컴퓨터 시스템을 말해.",
        "미리 정해둔 규칙만 따르는 게 아니라, 데이터를 보고 패턴을 스스로 찾아내는 게 핵심이지.",
        "그럼 방금 배운 내용으로 간단한 퀴즈를 풀어볼까?"
      ],
      quiz: {
        question: "다음 중 AI(인공지능)에 대한 설명으로 가장 알맞은 것은?",
        options: [
          {
            text: "사람이 미리 정해준 규칙만 그대로 따르는 기계",
            correct: false,
            feedback: "그건 옛날식 규칙 기반 프로그램에 가까워요. AI는 규칙을 넘어서 스스로 패턴을 학습해요."
          },
          {
            text: "데이터를 통해 스스로 패턴을 학습하고 판단할 수 있도록 만든 컴퓨터 시스템",
            correct: true,
            feedback: "맞아요! AI는 데이터를 보고 스스로 패턴을 찾아 학습하고 판단하는 시스템이에요."
          },
          {
            text: "인터넷에 연결된 모든 컴퓨터",
            correct: false,
            feedback: "인터넷 연결 여부와 AI는 관계가 없어요. 핵심은 '학습하고 판단하는 능력'이에요."
          },
          {
            text: "사람의 감정을 완전히 그대로 느끼는 로봇",
            correct: false,
            feedback: "지금의 AI는 감정을 실제로 느끼지 않아요. 데이터를 바탕으로 패턴을 계산할 뿐이에요."
          }
        ]
      }
    },
    {
      title: "머신러닝이란?",
      story: [
        "머신러닝(Machine Learning)은 AI를 만드는 대표적인 방법 중 하나야.",
        "사람이 모든 규칙을 하나하나 정해주는 대신, 컴퓨터에게 많은 데이터를 보여주며 스스로 패턴을 찾게 하는 거지.",
        "예를 들어 고양이 사진 수천 장을 보여주면, '고양이란 이런 특징을 가졌구나'라고 스스로 학습하는 방식이야.",
        "{name}(이)도 이제 머신러닝의 기본 개념을 알게 됐어. 퀴즈로 확인해볼까?"
      ],
      quiz: {
        question: "머신러닝을 가장 잘 설명한 것은?",
        options: [
          {
            text: "데이터로부터 패턴을 스스로 학습해서 예측이나 판단을 하는 방법",
            correct: true,
            feedback: "정답이에요! 데이터에서 규칙을 스스로 찾아내는 것이 머신러닝의 핵심이에요."
          },
          {
            text: "사람이 미리 정해준 규칙만 그대로 따르는 것",
            correct: false,
            feedback: "그건 전통적인 규칙 기반 방식이에요. 머신러닝은 데이터를 통해 규칙을 스스로 찾아내요."
          },
          {
            text: "컴퓨터를 더 빠르게 만드는 하드웨어 기술",
            correct: false,
            feedback: "하드웨어 속도와는 직접 관련이 없어요. 머신러닝은 학습 '방법'에 관한 것이에요."
          },
          {
            text: "인터넷 검색 엔진의 다른 이름",
            correct: false,
            feedback: "검색 엔진은 머신러닝을 활용할 수 있지만, 같은 말은 아니에요."
          }
        ]
      }
    },
    {
      title: "딥러닝이란?",
      story: [
        "딥러닝(Deep Learning)은 머신러닝 중에서도 사람 뇌의 신경망 구조를 본떠 만든 방법이야.",
        "'인공신경망'이라는 구조를 여러 층으로 깊게(deep) 쌓아서, 아주 복잡한 패턴까지 학습할 수 있어.",
        "이미지 인식, 음성 인식, 요즘 유행하는 생성형 AI들도 대부분 딥러닝을 바탕으로 만들어졌어.",
        "다만 딥러닝도 머신러닝의 한 종류라는 걸 기억해줘. 완전히 다른 기술이 아니야."
      ],
      quiz: {
        question: "딥러닝에 대한 설명 중 옳은 것은?",
        options: [
          {
            text: "머신러닝과 전혀 관계가 없는 별개의 기술이다",
            correct: false,
            feedback: "딥러닝은 머신러닝의 한 종류예요. 완전히 별개의 기술이 아니에요."
          },
          {
            text: "인공신경망을 여러 층으로 깊게 쌓아 학습하는 머신러닝의 한 종류다",
            correct: true,
            feedback: "정답이에요! '깊게(deep)' 쌓은 인공신경망으로 복잡한 패턴을 학습하는 것이 딥러닝이에요."
          },
          {
            text: "딥러닝은 항상 사람보다 정확하게 판단한다",
            correct: false,
            feedback: "딥러닝도 실수를 해요. 데이터나 상황에 따라 사람보다 부정확할 수 있어요."
          },
          {
            text: "딥러닝은 데이터가 적을수록 더 잘 작동한다",
            correct: false,
            feedback: "반대예요. 딥러닝은 보통 많은 데이터가 있을 때 더 좋은 성능을 보여요."
          }
        ]
      }
    },
    {
      title: "데이터가 왜 중요할까?",
      story: [
        "AI는 데이터를 보고 배우기 때문에, '어떤 데이터로 학습했는지'가 결과에 큰 영향을 줘.",
        "데이터가 부족하거나 한쪽으로 치우쳐 있으면(편향), AI도 편향된 판단을 내릴 수 있어.",
        "그래서 좋은 AI를 만들려면 다양하고 품질 좋은 데이터를 모으는 게 정말 중요해.",
        "{name}(이)도 이제 데이터의 중요성을 이해했을 거야. 퀴즈로 확인해보자!"
      ],
      quiz: {
        question: "AI 학습에서 데이터의 역할로 가장 알맞은 것은?",
        options: [
          {
            text: "데이터는 학습이 끝난 후에만 필요하다",
            correct: false,
            feedback: "데이터는 학습 과정 내내 핵심적인 역할을 해요. 학습이 끝난 뒤에만 필요한 게 아니에요."
          },
          {
            text: "데이터의 양과 품질은 AI의 성능과 공정성에 큰 영향을 준다",
            correct: true,
            feedback: "맞아요! 데이터가 부족하거나 편향되면 AI의 판단도 부정확하거나 불공정해질 수 있어요."
          },
          {
            text: "데이터는 AI 성능에 영향을 주지 않는다",
            correct: false,
            feedback: "실제로는 정반대예요. 데이터는 AI 성능을 좌우하는 가장 중요한 요소 중 하나예요."
          },
          {
            text: "데이터는 많을수록 무조건 나쁘다",
            correct: false,
            feedback: "양보다 중요한 건 품질과 다양성이지만, 데이터가 많다고 무조건 나쁜 건 아니에요."
          }
        ]
      }
    },
    {
      title: "프롬프트란 무엇인가?",
      story: [
        "프롬프트(Prompt)는 챗봇이나 생성형 AI에게 전달하는 '질문이나 지시문'을 말해.",
        "같은 AI라도 프롬프트를 어떻게 쓰느냐에 따라 결과물의 품질이 크게 달라질 수 있어.",
        "예를 들어 '글 써줘' 보다 '초등학생도 이해할 수 있게 3문장으로 설명해줘'처럼 구체적으로 쓰면 훨씬 좋은 답을 받을 수 있지.",
        "이런 걸 '프롬프트 작성법(프롬프트 엔지니어링)'이라고도 불러."
      ],
      quiz: {
        question: "좋은 프롬프트 작성에 대한 설명으로 가장 알맞은 것은?",
        options: [
          {
            text: "프롬프트는 무조건 짧게 쓸수록 좋다",
            correct: false,
            feedback: "길이보다 중요한 건 '명확함'이에요. 짧아도 모호하면 좋은 답을 받기 어려워요."
          },
          {
            text: "구체적이고 명확하게 원하는 것을 설명할수록 더 좋은 답을 받을 수 있다",
            correct: true,
            feedback: "정답이에요! 원하는 형식, 대상, 목적을 구체적으로 알려줄수록 AI가 더 좋은 답을 줄 수 있어요."
          },
          {
            text: "프롬프트는 AI의 답변에 아무 영향을 주지 않는다",
            correct: false,
            feedback: "프롬프트는 AI 답변의 방향과 품질에 큰 영향을 줘요."
          },
          {
            text: "프롬프트는 한 번 정하면 절대 수정하면 안 된다",
            correct: false,
            feedback: "오히려 반대예요! 답이 마음에 들지 않으면 프롬프트를 수정해서 다시 시도하는 게 좋아요."
          }
        ]
      }
    },
    {
      title: "AI 챗봇은 어떻게 작동할까?",
      story: [
        "챗봇 같은 대화형 AI는 아주 많은 텍스트 데이터를 학습해서, 다음에 올 말을 확률적으로 예측하며 문장을 만들어.",
        "그래서 사람처럼 자연스럽게 대화할 수 있지만, 가끔 그럴듯하지만 틀린 정보를 말하기도 해. 이를 '환각(hallucination)'이라고 불러.",
        "그래서 챗봇의 답변도 중요한 내용은 한 번 더 확인하는 습관이 필요해."
      ],
      quiz: {
        question: "AI 챗봇의 답변에 대한 설명 중 가장 알맞은 것은?",
        options: [
          {
            text: "챗봇은 항상 100% 사실만 말한다",
            correct: false,
            feedback: "챗봇도 틀린 정보를 그럴듯하게 말할 수 있어요(환각). 항상 사실만 말하지는 않아요."
          },
          {
            text: "챗봇은 학습한 패턴을 바탕으로 그럴듯한 답을 생성하며, 때때로 틀린 정보를 말할 수도 있다",
            correct: true,
            feedback: "정답이에요! 그래서 중요한 정보는 다른 출처로 한 번 더 확인하는 습관이 중요해요."
          },
          {
            text: "챗봇은 항상 인터넷을 실시간으로 검색해서 답한다",
            correct: false,
            feedback: "챗봇마다 다르지만, 기본적으로는 학습된 데이터를 바탕으로 답을 생성해요."
          },
          {
            text: "챗봇은 사람의 감정을 실제로 느끼며 대답한다",
            correct: false,
            feedback: "챗봇은 감정을 실제로 느끼지 않아요. 학습한 패턴으로 감정을 표현하는 것처럼 보일 뿐이에요."
          }
        ]
      }
    },
    {
      title: "AI 윤리와 주의할 점",
      story: [
        "AI는 아주 유용하지만, 사용할 때 몇 가지 꼭 기억해야 할 점이 있어.",
        "먼저 개인정보나 민감한 정보를 AI에 함부로 입력하지 않는 것이 중요해.",
        "그리고 AI의 답변에도 편향이 있을 수 있으니, 비판적으로 생각하고 확인하는 습관이 필요해.",
        "{name}(이)와 함께 마지막 퀴즈까지 잘 풀어보자. 이제 진짜 AI 마스터가 될 시간이야!"
      ],
      quiz: {
        question: "AI를 올바르게 사용하는 태도로 가장 알맞은 것은?",
        options: [
          {
            text: "AI가 말하는 것은 모두 검증 없이 그대로 믿고 사용한다",
            correct: false,
            feedback: "AI도 틀리거나 편향된 답을 줄 수 있어요. 그대로 믿기보다 확인하는 습관이 필요해요."
          },
          {
            text: "AI의 답변도 비판적으로 확인하고, 개인정보와 저작권 등을 신경 써서 사용한다",
            correct: true,
            feedback: "정답이에요! 이것이 바로 책임감 있게 AI를 사용하는 태도예요."
          },
          {
            text: "AI에게는 어떤 개인정보를 입력해도 상관없다",
            correct: false,
            feedback: "개인정보나 민감한 정보는 AI에도 함부로 입력하지 않는 것이 안전해요."
          },
          {
            text: "AI 윤리는 개발자만 신경 쓰면 되는 문제다",
            correct: false,
            feedback: "AI를 사용하는 모든 사람이 함께 신경 써야 할 문제예요."
          }
        ]
      }
    }
  ];

  var avatarStages = [
    { minStars: 0, emoji: "🥚", name: "알" },
    { minStars: 1, emoji: "🌱", name: "새싹 AI" },
    { minStars: 3, emoji: "🐣", name: "아기 AI" },
    { minStars: 5, emoji: "🤖", name: "AI 로봇 친구" },
    { minStars: 7, emoji: "🌟🤖", name: "AI 마스터" }
  ];

  var el = {};
  [
    "screen-title", "screen-game", "screen-end",
    "avatar-name-input", "btn-start-new", "btn-continue",
    "avatar-emoji", "avatar-name-display", "avatar-stage-name",
    "xp-bar-fill", "stars-count", "chapter-dots",
    "chapter-index", "chapter-title",
    "story-panel", "story-text", "btn-story-next",
    "quiz-panel", "quiz-question", "quiz-options", "quiz-feedback", "btn-next-chapter",
    "end-avatar-emoji", "end-title", "end-subtitle", "end-badge", "summary-items", "btn-restart"
  ].forEach(function (id) {
    el[id] = document.getElementById(id);
  });

  var state = null;
  var storyIndex = 0;
  var chapterAnsweredWrongOnce = false;
  var justCompletedIndex = -1;
  var lastStageName = null;

  var CONFETTI_COLORS = ["#7c5cff", "#ff6fa8", "#f4b93e", "#1fa971", "#5b3ff2"];

  function spawnConfetti(count) {
    var layer = document.createElement("div");
    layer.className = "confetti-layer";
    for (var i = 0; i < count; i++) {
      var piece = document.createElement("div");
      piece.className = "confetti-piece";
      piece.style.left = Math.random() * 100 + "%";
      piece.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
      piece.style.animationDuration = (2 + Math.random() * 1.5) + "s";
      piece.style.animationDelay = (Math.random() * 0.4) + "s";
      layer.appendChild(piece);
    }
    document.body.appendChild(layer);
    setTimeout(function () { layer.remove(); }, 4000);
  }

  function defaultState(name) {
    return {
      avatarName: name,
      stars: 0,
      perfectChapters: 0,
      currentChapter: 0,
      completed: chapters.map(function () { return false; })
    };
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.currentChapter !== "number") return null;
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function clearState() {
    localStorage.removeItem(STORAGE_KEY);
  }

  function showScreen(id) {
    ["screen-title", "screen-game", "screen-end"].forEach(function (s) {
      el[s].classList.toggle("active", s === id);
    });
  }

  function getStage(stars) {
    var stage = avatarStages[0];
    for (var i = 0; i < avatarStages.length; i++) {
      if (stars >= avatarStages[i].minStars) stage = avatarStages[i];
    }
    return stage;
  }

  function fillTemplate(text) {
    return text.replace(/\{name\}/g, state.avatarName);
  }

  function renderAvatarPanel() {
    var stage = getStage(state.stars);
    el["avatar-emoji"].textContent = stage.emoji;
    el["avatar-name-display"].textContent = state.avatarName;
    el["avatar-stage-name"].textContent = stage.name;
    el["stars-count"].textContent = String(state.stars);
    el["xp-bar-fill"].style.width = Math.round((state.stars / chapters.length) * 100) + "%";

    if (lastStageName !== null && lastStageName !== stage.name) {
      el["avatar-emoji"].classList.remove("levelup");
      void el["avatar-emoji"].offsetWidth;
      el["avatar-emoji"].classList.add("levelup");
      spawnConfetti(50);
    }
    lastStageName = stage.name;

    el["chapter-dots"].innerHTML = "";
    chapters.forEach(function (ch, i) {
      var li = document.createElement("li");
      li.textContent = String(i + 1);
      if (state.completed[i]) li.classList.add("done");
      if (i === state.currentChapter) li.classList.add("current");
      if (i === justCompletedIndex) li.classList.add("just-done");
      el["chapter-dots"].appendChild(li);
    });
    justCompletedIndex = -1;
  }

  function renderTitleScreen() {
    var saved = loadState();
    if (saved && saved.currentChapter > 0 && saved.currentChapter < chapters.length) {
      el["btn-continue"].classList.remove("hidden");
      el["btn-continue"].textContent = "이어서 하기 (" + saved.avatarName + ")";
    } else {
      el["btn-continue"].classList.add("hidden");
    }
  }

  function startNewGame() {
    var input = el["avatar-name-input"].value.trim();
    var name = input || "피코";
    state = defaultState(name);
    saveState();
    enterChapter(0);
    showScreen("screen-game");
  }

  function continueGame() {
    var saved = loadState();
    if (!saved) return;
    state = saved;
    enterChapter(state.currentChapter);
    showScreen("screen-game");
  }

  function enterChapter(index) {
    state.currentChapter = index;
    storyIndex = 0;
    chapterAnsweredWrongOnce = false;
    saveState();

    var chapter = chapters[index];
    el["chapter-index"].textContent = "챕터 " + (index + 1) + " / " + chapters.length;
    el["chapter-title"].textContent = chapter.title;

    el["story-panel"].classList.remove("hidden");
    el["quiz-panel"].classList.add("hidden");
    el["btn-next-chapter"].classList.add("hidden");
    el["quiz-feedback"].textContent = "";
    el["quiz-feedback"].className = "quiz-feedback";

    renderAvatarPanel();
    renderStoryLine();
  }

  function renderStoryLine() {
    var chapter = chapters[state.currentChapter];
    el["story-text"].textContent = fillTemplate(chapter.story[storyIndex]);
    el["btn-story-next"].textContent =
      storyIndex >= chapter.story.length - 1 ? "퀴즈 풀기" : "다음";
  }

  function handleStoryNext() {
    var chapter = chapters[state.currentChapter];
    if (storyIndex < chapter.story.length - 1) {
      storyIndex += 1;
      renderStoryLine();
    } else {
      showQuiz();
    }
  }

  function showQuiz() {
    var chapter = chapters[state.currentChapter];
    el["story-panel"].classList.add("hidden");
    el["quiz-panel"].classList.remove("hidden");
    el["quiz-question"].textContent = chapter.quiz.question;
    el["quiz-feedback"].textContent = "";
    el["quiz-feedback"].className = "quiz-feedback";
    el["btn-next-chapter"].classList.add("hidden");

    var letters = ["A", "B", "C", "D"];
    el["quiz-options"].innerHTML = "";
    chapter.quiz.options.forEach(function (opt, i) {
      var btn = document.createElement("button");
      btn.className = "quiz-option";

      var letterSpan = document.createElement("span");
      letterSpan.className = "option-letter";
      letterSpan.textContent = letters[i] || String(i + 1);

      var textSpan = document.createElement("span");
      textSpan.textContent = opt.text;

      btn.appendChild(letterSpan);
      btn.appendChild(textSpan);
      btn.addEventListener("click", function () { handleAnswer(i, btn); });
      el["quiz-options"].appendChild(btn);
    });
  }

  function handleAnswer(optionIndex, btnEl) {
    var chapter = chapters[state.currentChapter];
    var option = chapter.quiz.options[optionIndex];
    var allButtons = el["quiz-options"].querySelectorAll(".quiz-option");

    if (option.correct) {
      allButtons.forEach(function (b) { b.disabled = true; });
      btnEl.classList.add("correct");
      el["quiz-feedback"].textContent = "✅ " + option.feedback;
      el["quiz-feedback"].className = "quiz-feedback correct";

      var alreadyCompleted = state.completed[state.currentChapter];
      if (!alreadyCompleted) {
        state.completed[state.currentChapter] = true;
        state.stars += 1;
        if (!chapterAnsweredWrongOnce) state.perfectChapters += 1;
        justCompletedIndex = state.currentChapter;
        saveState();
      }
      renderAvatarPanel();

      var isLast = state.currentChapter >= chapters.length - 1;
      el["btn-next-chapter"].textContent = isLast ? "결과 확인하기" : "다음 챕터로";
      el["btn-next-chapter"].classList.remove("hidden");
    } else {
      chapterAnsweredWrongOnce = true;
      btnEl.classList.add("wrong");
      btnEl.disabled = true;
      el["quiz-feedback"].textContent = "❌ " + option.feedback;
      el["quiz-feedback"].className = "quiz-feedback wrong";
    }
  }

  function goToNextChapter() {
    var next = state.currentChapter + 1;
    if (next >= chapters.length) {
      showEnding();
    } else {
      enterChapter(next);
    }
  }

  function showEnding() {
    var stage = getStage(state.stars);
    el["end-avatar-emoji"].textContent = stage.emoji;
    el["end-title"].textContent = state.avatarName + "(이)가 " + stage.name + "가 되었어요!";
    el["end-subtitle"].textContent = "7개의 챕터를 모두 마치고 AI의 기초를 배웠어요.";
    spawnConfetti(120);

    if (state.perfectChapters === chapters.length) {
      el["end-badge"].classList.remove("hidden");
    } else {
      el["end-badge"].classList.add("hidden");
    }

    el["summary-items"].innerHTML = "";
    chapters.forEach(function (ch) {
      var li = document.createElement("li");
      li.textContent = ch.title;
      el["summary-items"].appendChild(li);
    });

    showScreen("screen-end");
  }

  function restartGame() {
    clearState();
    state = null;
    el["avatar-name-input"].value = "";
    renderTitleScreen();
    showScreen("screen-title");
  }

  el["btn-start-new"].addEventListener("click", startNewGame);
  el["btn-continue"].addEventListener("click", continueGame);
  el["btn-story-next"].addEventListener("click", handleStoryNext);
  el["btn-next-chapter"].addEventListener("click", goToNextChapter);
  el["btn-restart"].addEventListener("click", restartGame);
  el["avatar-name-input"].addEventListener("keydown", function (e) {
    if (e.key === "Enter") startNewGame();
  });

  renderTitleScreen();
})();
