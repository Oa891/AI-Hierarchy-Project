
const questions = [
  // المستوى الأول: سهل (4 أسئلة)
  {
    level: "سهل",
    q: "ما المجال الأوسع الذي تندرج تحته تقنيات التعلم الآلي والتعلم العميق؟",
    a: ["التعلم العميق DL", "الذكاء الاصطناعي AI", "الشبكات العصبية ANN", "الذكاء الاصطناعي التوليدي GenAI"],
    correct: 1,
    explanation: "الذكاء الاصطناعي AI هو المجال الأوسع، ويضم عدة فروع منها التعلم الآلي والتعلم العميق."
  },
  {
    level: "سهل",
    q: "ما المقصود بالاختصار ML؟",
    a: ["Machine Learning", "Modern Logic", "Multiple Learning", "Machine Language"],
    correct: 0,
    explanation: "ML تعني Machine Learning، أي التعلم الآلي."
  },
  {
    level: "سهل",
    q: "أي تقنية تعتمد على الشبكات العصبية متعددة الطبقات؟",
    a: ["قواعد البيانات", "التعلم العميق DL", "HTML", "أنظمة التشغيل"],
    correct: 1,
    explanation: "التعلم العميق يعتمد على شبكات عصبية ذات طبقات متعددة لمعالجة البيانات."
  },
  {
    level: "سهل",
    q: "ما الهدف الأساسي من الذكاء الاصطناعي التوليدي GenAI؟",
    a: ["تخزين الملفات فقط", "إنشاء محتوى جديد", "إيقاف البرامج", "زيادة سرعة الإنترنت"],
    correct: 1,
    explanation: "الذكاء الاصطناعي التوليدي يستطيع إنتاج محتوى جديد مثل النصوص والصور والصوت."
  },

  // المستوى الثاني: متوسط (5 أسئلة)
  {
    level: "متوسط",
    q: "ما العلاقة الصحيحة بين AI و ML؟",
    a: [
      "ML أوسع من AI",
      "AI فرع من ML",
      "ML أحد فروع AI",
      "لا توجد أي علاقة"
    ],
    correct: 2,
    explanation: "التعلم الآلي ML فرع من الذكاء الاصطناعي AI."
  },
  {
    level: "متوسط",
    q: "ما الذي يميز التعلم العميق عن كثير من أساليب التعلم الآلي التقليدية؟",
    a: [
      "لا يحتاج إلى بيانات",
      "يعتمد على شبكات عصبية متعددة الطبقات",
      "لا يستخدم الحاسوب",
      "يعمل دون أي تدريب"
    ],
    correct: 1,
    explanation: "التعلم العميق يستخدم شبكات عصبية متعددة الطبقات لاكتشاف الأنماط المعقدة."
  },
  {
    level: "متوسط",
    q: "إذا أردنا تدريب نظام للتعرف على صور القطط والكلاب، فما الذي يحتاجه النظام غالبًا؟",
    a: [
      "مجموعة صور للتدريب",
      "ملف صوتي فقط",
      "متصفح إنترنت فقط",
      "شاشة أكبر"
    ],
    correct: 0,
    explanation: "يحتاج نموذج التصنيف إلى أمثلة من الصور ليتعلم الأنماط التي تميز الفئات."
  },
  {
    level: "متوسط",
    q: "أي مما يلي يُعد مثالًا على تطبيق للشبكات العصبية؟",
    a: [
      "مصباح كهربائي عادي",
      "نموذج يتعرف على الكلام",
      "ملف نصي ثابت",
      "آلة حاسبة بسيطة"
    ],
    correct: 1,
    explanation: "يمكن للشبكات العصبية تعلم الأنماط الموجودة في الصوت واستخدامها في التعرف على الكلام."
  },
  {
    level: "متوسط",
    q: "هل كل نظام ذكاء اصطناعي يستخدم التعلم العميق؟",
    a: [
      "نعم، دائمًا",
      "لا، توجد أساليب أخرى",
      "نعم، إذا كان متصلًا بالإنترنت",
      "لا، لأن التعلم العميق ليس من AI"
    ],
    correct: 1,
    explanation: "يمكن بناء أنظمة AI باستخدام قواعد أو خوارزميات وأساليب أخرى دون استخدام التعلم العميق."
  },

  // المستوى الثالث: صعب (6 أسئلة)
  {
    level: "صعب",
    q: "شركة تريد إنشاء نظام يتوقع أسعار المنازل اعتمادًا على المساحة والموقع. ما الاختيار الأقرب؟",
    a: [
      "التعلم الآلي باستخدام بيانات سابقة",
      "الذكاء الاصطناعي التوليدي فقط",
      "الشبكات العصبية غير المدربة",
      "نظام تشغيل جديد"
    ],
    correct: 0,
    explanation: "يمكن تدريب نموذج تعلم آلي على بيانات المنازل السابقة لتوقع الأسعار."
  },
  {
    level: "صعب",
    q: "ما العلاقة الأكثر دقة بين الشبكات العصبية ANN والتعلم العميق DL؟",
    a: [
      "كل ANN تعلم عميق بالضرورة",
      "التعلم العميق يستخدم شبكات عصبية متعددة الطبقات",
      "ANN لا علاقة لها بالذكاء الاصطناعي",
      "DL هو الاسم الآخر لقواعد البيانات"
    ],
    correct: 1,
    explanation: "التعلم العميق يعتمد على شبكات عصبية متعددة الطبقات، لكن ليس كل نموذج عصبي بالضرورة نموذج تعلم عميق."
  },
  {
    level: "صعب",
    q: "نموذج يتعلم من أمثلة كثيرة ثم يكتشف أنماطًا لم يحددها المبرمج يدويًا. أي مفهوم يصف ذلك؟",
    a: [
      "التعلم الآلي",
      "التنسيق المرئي",
      "تخزين البيانات",
      "تصميم صفحات الويب"
    ],
    correct: 0,
    explanation: "التعلم الآلي يسمح للنظام باكتشاف الأنماط من البيانات بدلًا من كتابة كل قاعدة يدويًا."
  },
  {
    level: "صعب",
    q: "ما الفرق الأساسي بين نموذج تصنيف الصور ونموذج توليد الصور؟",
    a: [
      "كلاهما يؤدي المهمة نفسها",
      "التصنيف يحدد فئة الصورة، والتوليد ينشئ صورة جديدة",
      "التوليد لا يستخدم أي نموذج",
      "التصنيف ينشئ صورًا دائمًا"
    ],
    correct: 1,
    explanation: "التصنيف يتعرف على محتوى صورة موجودة، بينما التوليد ينتج محتوى بصريًا جديدًا."
  },
  {
    level: "صعب",
    q: "إذا زادت طبقات الشبكة العصبية، فما النتيجة المحتملة؟",
    a: [
      "تحسن الأداء تلقائيًا في كل الحالات",
      "قد تتعلم أنماطًا أكثر تعقيدًا، لكن التدريب قد يصبح أصعب",
      "لن تحتاج إلى بيانات",
      "ستصبح الشبكة غير قادرة على التعلم"
    ],
    correct: 1,
    explanation: "زيادة الطبقات قد تزيد قدرة النموذج على تمثيل الأنماط، لكنها لا تضمن تحسن الأداء وقد تزيد تعقيد التدريب."
  },
  {
    level: "صعب",
    q: "أي عبارة تصف العلاقة بين GenAI و ML بدقة؟",
    a: [
      "GenAI منفصل تمامًا عن ML",
      "GenAI يعتمد غالبًا على نماذج تعلم آلي",
      "ML فرع من GenAI دائمًا",
      "لا يمكن تدريب GenAI"
    ],
    correct: 1,
    explanation: "الذكاء الاصطناعي التوليدي يعتمد غالبًا على نماذج تعلم آلي، وقد يستخدم تقنيات التعلم العميق."
  },

  // المستوى الرابع: متقدم (5 أسئلة)
  {
    level: "متقدم",
    q: "نموذج يتعرف على صور طبية بدقة عالية أثناء التدريب، لكنه يفشل مع صور جديدة من مستشفى مختلف. ما المشكلة المحتملة؟",
    a: [
      "التعميم الضعيف أو فرط التوافق",
      "زيادة حجم الشاشة",
      "غياب واجهة المستخدم",
      "سرعة المعالج فقط"
    ],
    correct: 0,
    explanation: "قد يكون النموذج حفظ تفاصيل بيانات التدريب بدلًا من تعلم أنماط قابلة للتعميم على بيانات جديدة."
  },
  {
    level: "متقدم",
    q: "لديك بيانات قليلة ومهمة بسيطة نسبيًا. هل اختيار نموذج تعلم عميق ضخم هو الأفضل دائمًا؟",
    a: [
      "نعم، لأن الأكبر أفضل دائمًا",
      "لا، قد يكون نموذج أبسط أنسب",
      "نعم، لأنه لا يحتاج إلى تدريب",
      "لا، لأن التعلم العميق لا يتعامل مع البيانات"
    ],
    correct: 1,
    explanation: "اختيار النموذج يعتمد على طبيعة المهمة والبيانات والموارد، وليس على حجم النموذج فقط."
  },
  {
    level: "متقدم",
    q: "نظام يولد إجابات لغوية جديدة اعتمادًا على سياق المحادثة. أي وصف هو الأدق؟",
    a: [
      "نظام تخزين نصوص فقط",
      "تطبيق للذكاء الاصطناعي التوليدي",
      "قاعدة بيانات تقليدية",
      "برنامج تنسيق صفحات"
    ],
    correct: 1,
    explanation: "إنتاج نصوص جديدة استجابة للسياق من أشهر تطبيقات الذكاء الاصطناعي التوليدي."
  },
  {
    level: "متقدم",
    q: "باحث يقارن نموذجًا بسيطًا للتعلم الآلي بنموذج تعلم عميق. ما العامل الأهم في المقارنة العادلة؟",
    a: [
      "لون واجهة النموذج",
      "استخدام بيانات اختبار مناسبة ومقاييس تقييم موحدة",
      "عدد أزرار البرنامج",
      "اسم الشركة المنتجة فقط"
    ],
    correct: 1,
    explanation: "يجب تقييم النماذج على بيانات اختبار مناسبة وبمقاييس موحدة حتى تكون المقارنة ذات معنى."
  },
  {
    level: "متقدم",
    q: "أي عبارة تشرح الهيكل التسلسلي بصورة أكثر دقة؟",
    a: [
      "كل تقنيات AI فروع مباشرة من DL",
      "AI مجال واسع، وML فرع منه، وDL مجال متخصص ضمن ML، مع وجود تقنيات وتطبيقات مترابطة أخرى",
      "GenAI هو المجال الأوسع ويشمل AI",
      "ANN وML وAI مصطلحات متطابقة"
    ],
    correct: 1,
    explanation: "هذا هو التصور العام للعلاقة بين AI وML وDL، مع ملاحظة أن GenAI مجال تطبيقي يرتبط غالبًا بنماذج التعلم العميق."
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function startQuiz() {
  const area = document.getElementById("quiz-area");
  if (!area) return;

  currentQuestion = 0;
  score = 0;
  answered = false;

  showQuestion();
}

function showQuestion() {
  const area = document.getElementById("quiz-area");
  if (!area) return;

  if (currentQuestion >= questions.length) {
    showResult();
    return;
  }

  const question = questions[currentQuestion];
  const progress = (currentQuestion / questions.length) * 100;

  area.innerHTML = `
    <div class="quiz-status">
      <p>السؤال ${currentQuestion + 1} من ${questions.length}</p>
      <p>المستوى: ${question.level}</p>
    </div>

    <div class="quiz-progress">
      <div class="quiz-progress-bar" style="width:${progress}%"></div>
    </div>

    <h3 class="quiz-question">${question.q}</h3>

    <div class="quiz-options">
      ${question.a.map((answer, index) => `
        <button class="quiz-option" data-index="${index}">
          ${answer}
        </button>
      `).join("")}
    </div>

    <div id="quiz-feedback" aria-live="polite"></div>
    <div id="quiz-explanation"></div>
    <div id="quiz-next"></div>
  `;

  area.querySelectorAll(".quiz-option").forEach(button => {
    button.addEventListener("click", () => {
      chooseAnswer(Number(button.dataset.index));
    });
  });
}

function chooseAnswer(index) {
  if (answered) return;
  answered = true;

  const question = questions[currentQuestion];
  const buttons = document.querySelectorAll(".quiz-option");
  const feedback = document.getElementById("quiz-feedback");
  const explanation = document.getElementById("quiz-explanation");
  const next = document.getElementById("quiz-next");

  buttons.forEach((button, i) => {
    button.disabled = true;

    if (i === question.correct) {
      button.classList.add("correct");
    } else if (i === index) {
      button.classList.add("wrong");
    }
  });

  if (index === question.correct) {
    score++;
    feedback.innerHTML = `<div class="quiz-feedback">✅ إجابة صحيحة! أحسنت.</div>`;
  } else {
    feedback.innerHTML = `<div class="quiz-feedback">❌ إجابة غير صحيحة. الإجابة الصحيحة: ${question.a[question.correct]}</div>`;
  }

  explanation.innerHTML = `
    <div class="quiz-explanation">
      <strong>التفسير:</strong>
      ${question.explanation}
    </div>
  `;

  next.innerHTML = `
    <button class="primary-btn" id="next-question">
      ${currentQuestion === questions.length - 1 ? "عرض النتيجة" : "السؤال التالي ←"}
    </button>
  `;

  document.getElementById("next-question").addEventListener("click", () => {
    currentQuestion++;
    answered = false;
    showQuestion();
  });
}

function showResult() {
  const area = document.getElementById("quiz-area");
  if (!area) return;

  const percentage = Math.round((score / questions.length) * 100);

  let message = "بداية جيدة! راجع الشرح وحاول مرة أخرى.";
  if (percentage >= 90) {
    message = "ممتاز جدًا! فهمك للهيكل التسلسلي قوي.";
  } else if (percentage >= 75) {
    message = "أداء رائع! أنت فاهم معظم المفاهيم.";
  } else if (percentage >= 50) {
    message = "نتيجة جيدة، لكن ما زال هناك مجال للتحسن.";
  }

  area.innerHTML = `
    <div class="quiz-result">
      <div class="eyebrow">YOUR FINAL RESULT</div>
      <h2>انتهى الاختبار 🎉</h2>
      <p class="quiz-score">نتيجتك: ${score} / ${questions.length}</p>
      <p class="quiz-percentage">${percentage}%</p>
      <p>${message}</p>

      <div class="quiz-progress">
        <div class="quiz-progress-bar" style="width:${percentage}%"></div>
      </div>

      <button class="primary-btn" id="retry-quiz">
        إعادة الاختبار
      </button>
    </div>
  `;

  document.getElementById("retry-quiz").addEventListener("click", startQuiz);
}

window.startQuiz = startQuiz;
document.dispatchEvent(new Event("quiz-ready"));

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startQuiz, { once: true });
} else {
  startQuiz();
}
