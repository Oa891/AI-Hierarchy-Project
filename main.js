
const pages = {
  home: {
    title: "الهيكل التسلسلي للذكاء الاصطناعي",
    subtitle: "اكتشف كيف تتداخل تقنيات الذكاء الاصطناعي وتتطور.",
    sections: [
      ["ما هو الهيكل التسلسلي؟",
       "هو تصور يوضح العلاقة بين الذكاء الاصطناعي وفروعه وتقنياته، من المفهوم الأوسع إلى التطبيقات الأكثر تخصصًا."],
      ["الذكاء الاصطناعي AI",
       "Artificial Intelligence هو المجال الأوسع الذي يهدف إلى إنشاء أنظمة قادرة على أداء مهام تتطلب عادةً قدرات ذكية."],
      ["التعلم الآلي ML",
       "Machine Learning أحد فروع الذكاء الاصطناعي، ويتيح للأنظمة التعلم من البيانات."],
      ["التعلم العميق DL",
       "Deep Learning أحد فروع التعلم الآلي، ويستخدم الشبكات العصبية متعددة الطبقات."]
    ]
  },

  introduction: {
    title: "مقدمة الذكاء الاصطناعي",
    subtitle: "Artificial Intelligence (AI)",
    sections: [
      ["ما هو AI؟",
       "AI اختصار Artificial Intelligence، أي الذكاء الاصطناعي. وهو مجال يهتم بتطوير أنظمة تستطيع تنفيذ مهام مثل التحليل والتعرف على الأنماط واتخاذ القرارات."],
      ["فكرة الذكاء الاصطناعي",
       "تعتمد أنظمة الذكاء الاصطناعي على البيانات والخوارزميات والنماذج لمعالجة المعلومات وإنتاج النتائج."],
      ["الفروع الأساسية",
       "من فروعه التعلم الآلي ML، والتعلم العميق DL، وتوجد تقنيات أخرى مثل معالجة اللغة الطبيعية NLP والرؤية الحاسوبية CV."]
    ]
  },

  ml: {
    title: "التعلم الآلي ML",
    subtitle: "Machine Learning",
    sections: [
      ["ما هو ML؟",
       "ML اختصار Machine Learning، أي التعلم الآلي. وهو فرع من الذكاء الاصطناعي يسمح للأنظمة بالتعلم من البيانات واكتشاف الأنماط."],
      ["كيف يعمل؟",
       "يتم تدريب النموذج باستخدام بيانات مناسبة، ثم يستخدم الأنماط التي تعلمها لإنتاج توقعات أو تصنيفات."],
      ["أنواع التعلم الآلي",
       "التعلم الخاضع للإشراف Supervised Learning، والتعلم غير الخاضع للإشراف Unsupervised Learning، والتعلم بالتعزيز Reinforcement Learning."]
    ]
  },

  dl: {
    title: "التعلم العميق DL",
    subtitle: "Deep Learning",
    sections: [
      ["ما هو DL؟",
       "DL اختصار Deep Learning، أي التعلم العميق. وهو فرع من التعلم الآلي يعتمد على الشبكات العصبية متعددة الطبقات."],
      ["كيف يعمل؟",
       "تعالج الشبكة البيانات عبر طبقات مترابطة، وتتعلم تمثيلات مختلفة للمعلومات أثناء التدريب."],
      ["أمثلة",
       "التعرف على الصور، والتعرف على الكلام، ومعالجة اللغة."]
    ]
  },

  neural: {
    title: "الشبكات العصبية ANN",
    subtitle: "Artificial Neural Networks",
    sections: [
      ["ما هي ANN؟",
       "ANN اختصار Artificial Neural Networks، أي الشبكات العصبية الاصطناعية. وهي نماذج حسابية مستوحاة بصورة مبسطة من طريقة ترابط الخلايا العصبية."],
      ["مكونات الشبكة",
       "تتكون عادةً من طبقة إدخال Input Layer، وطبقات مخفية Hidden Layers، وطبقة إخراج Output Layer."],
      ["علاقتها بالتعلم العميق",
       "التعلم العميق يستخدم شبكات عصبية ذات طبقات متعددة، لكن ليست كل شبكة عصبية نموذج تعلم عميق."]
    ]
  },

  genai: {
    title: "الذكاء الاصطناعي التوليدي",
    subtitle: "Generative AI (GenAI)",
    sections: [
      ["ما هو GenAI؟",
       "GenAI اختصار Generative Artificial Intelligence، أي الذكاء الاصطناعي التوليدي. وهو نوع من أنظمة الذكاء الاصطناعي القادرة على إنشاء محتوى جديد."],
      ["ماذا ينتج؟",
       "يمكنه إنشاء نصوص وصور وأصوات ومقاطع فيديو وأكواد برمجية."],
      ["علاقته بالهيكل",
       "يستخدم كثير من أنظمة الذكاء الاصطناعي التوليدي تقنيات التعلم العميق، لكن لا ينبغي اعتبار كل تطبيق توليدي نسخة واحدة من البنية التقنية."]
    ]
  },

  comparisons: {
    title: "المقارنات التفاعلية",
    subtitle: "افهم الفروق بين التقنيات",
    sections: [
      ["AI مقابل ML",
       "AI هو المجال الأوسع، بينما ML أحد فروعه التي تعتمد على التعلم من البيانات."],
      ["ML مقابل DL",
       "ML يشمل أساليب متنوعة للتعلم، بينما DL يعتمد على شبكات عصبية عميقة متعددة الطبقات."],
      ["DL مقابل GenAI",
       "DL أسلوب وتقنية للتعلم، بينما GenAI يصف أنظمة هدفها الأساسي توليد محتوى جديد."]
    ]
  },

  applications: {
    title: "تطبيقات الذكاء الاصطناعي",
    subtitle: "كيف نرى تقنيات AI في الحياة اليومية؟",
    sections: [
      ["التعرف على الصور",
       "تستخدم نماذج التعلم الآلي والعميق لتحليل الصور واكتشاف العناصر الموجودة فيها."],
      ["المساعدات الذكية",
       "تعتمد أنظمة كثيرة على معالجة اللغة الطبيعية ونماذج التعلم العميق لفهم الأسئلة وإنتاج الردود."],
      ["أنظمة التوصية",
       "تحلل تفضيلات المستخدم والبيانات لتقديم اقتراحات مناسبة."]
    ]
  },

  quiz: {
    title: "اختبر معلوماتك",
    subtitle: "اختبر فهمك للهيكل التسلسلي للذكاء الاصطناعي",
    sections: [
      ["اختبر نفسك",
       "أجب عن الأسئلة التفاعلية في هذه الصفحة لمعرفة مدى فهمك للعلاقات بين AI وML وDL وGenAI."],
      ["المراجع",
       "IBM: https://www.ibm.com/think/topics/artificial-intelligence\nGoogle Cloud: https://cloud.google.com/learn/what-is-artificial-intelligence\nNIST: https://www.nist.gov/"]
    ]
  }
};

const navigation = [
  ["الرئيسية", "index.html", "home"],
  ["المقدمة", "introduction.html", "introduction"],
  ["التعلم الآلي", "machine-learning.html", "ml"],
  ["التعلم العميق", "deep-learning.html", "dl"],
  ["الشبكات العصبية", "neural-networks.html", "neural"],
  ["GenAI", "generative-ai.html", "genai"],
  ["المقارنات", "comparisons.html", "comparisons"],
  ["NEO AI", "neo-ai.html", "neo"],
  ["التطبيقات", "applications.html", "applications"],
  ["الاختبارات", "quiz.html", "quiz"]
];

const currentPage = document.body.dataset.page || "home";

function makeNavigation() {
  return navigation.map(item => `
    <a class="${currentPage === item[2] ? "active" : ""}"
       href="${item[1]}">${item[0]}</a>
  `).join("");
}

function makeSections(data) {
  if (!data || !Array.isArray(data.sections)) return "";

  return data.sections.map(section => `
    <article class="card reveal">
      <span class="tag">AI HIERARCHY</span>
      <h2>${section[0]}</h2>
      <p>${section[1]}</p>
    </article>
  `).join("");
}

function assistantCards() {
  return [
    ["AI Assistant", "مساعد الذكاء الاصطناعي", "ai"],
    ["Software Assistant", "مساعد البرمجيات والبرمجة", "software"],
    ["Cybersecurity Assistant", "مساعد الأمن السيبراني", "cyber"]
  ].map(item => `
    <button class="card assistant-choice"
      type="button"
      data-assistant="${item[2]}">
      <h2>${item[0]}</h2>
      <p>${item[1]}</p>
      <span class="tag">START CHAT</span>
    </button>
  `).join("");
}

function comparisonTable() {
  return `
    <section class="section">
      <h2>مقارنة ML و DL و GenAI</h2>
      <div class="table-wrap">
        <table>
          <tr>
            <th>وجه المقارنة</th>
            <th>ML</th>
            <th>DL</th>
            <th>GenAI</th>
          </tr>
          <tr>
            <td>المعنى</td>
            <td>التعلم الآلي</td>
            <td>التعلم العميق</td>
            <td>الذكاء التوليدي</td>
          </tr>
          <tr>
            <td>الطبيعة</td>
            <td>مجال تقني</td>
            <td>أسلوب تعلم</td>
            <td>نوع من أنظمة AI</td>
          </tr>
          <tr>
            <td>الهدف</td>
            <td>التعلم من البيانات</td>
            <td>تعلم تمثيلات معقدة</td>
            <td>إنشاء محتوى</td>
          </tr>
        </table>
      </div>
    </section>
  `;
}

function renderPage() {
  const root = document.getElementById("app");

  if (!root) {
    document.body.innerHTML = `
      <h2 style="color:red;text-align:center;padding:30px">
        Error: عنصر app غير موجود في صفحة HTML
      </h2>
    `;
    return;
  }

  const data = pages[currentPage];

  if (!data && currentPage !== "neo") {
    root.innerHTML = `
      <div style="text-align:center;padding:50px">
        <h1>الصفحة غير موجودة</h1>
        <a href="index.html">العودة للرئيسية</a>
      </div>
    `;
    return;
  }

  let content = "";

  if (currentPage === "neo") {
    content = `
      <section class="section">
        <div class="grid">
          ${assistantCards()}
        </div>
      </section>

      <section id="assistant-chat" class="section">
        <div class="card chat-box">
          <h2 id="assistant-title">NEO AI</h2>

          <div id="messages" class="messages">
            <div class="message bot">
              أهلاً بك! اختر مساعدًا وابدأ محادثتك.
            </div>
          </div>

          <div class="chat-input">
            <input id="chat-input"
              placeholder="اكتب سؤالك هنا...">
            <button id="send-btn" type="button">إرسال</button>
            <button id="voice-btn" type="button">🎙️</button>
          </div>

          <button id="speak-btn" type="button">إيقاف الصوت</button>
        </div>
      </section>
    `;
  } else if (currentPage === "quiz") {
    content = `
      <section class="section">
        ${makeSections(data)}

        <div class="card">
          <h2>الاختبار التفاعلي</h2>
          <div id="quiz-area"></div>
        </div>
      </section>
    `;
  } else {
    content = `
      <section class="section grid">
        ${makeSections(data)}
      </section>

      ${currentPage === "comparisons" ? comparisonTable() : ""}
    `;
  }

  root.innerHTML = `
    <canvas id="circuit"></canvas>

    <header>
      <div class="container nav">
        <div class="logo">AI HIERARCHY</div>

        <div class="nav-actions">
          <button id="theme-btn" type="button">☀️ / 🌙</button>
          <button id="menu-btn" type="button">☰</button>
        </div>
      </div>

      <nav id="menu" class="menu container">
        ${makeNavigation()}
      </nav>
    </header>

    <main class="container">
      <section class="hero">
        <div class="eyebrow">
          ARTIFICIAL INTELLIGENCE STRUCTURE
        </div>

        <h1>
          <span class="gradient">
            ${data ? data.title : "NEO AI"}
          </span>
        </h1>

        <p>
          ${data ? data.subtitle : "Choose your intelligent assistant"}
        </p>

        <a class="cta" href="introduction.html">
          اكتشف المزيد
        </a>
      </section>

      ${content}
    </main>

    <footer>
      AI HIERARCHY PROJECT
      <p>Educational Technology Experience</p>
    </footer>
  `;

  setupControls();
}

function setupControls() {
  const themeBtn = document.getElementById("theme-btn");
  const menuBtn = document.getElementById("menu-btn");
  const menu = document.getElementById("menu");

  if (localStorage.getItem("ai-theme") === "light") {
    document.body.classList.add("light");
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("light");

      localStorage.setItem(
        "ai-theme",
        document.body.classList.contains("light")
          ? "light"
          : "dark"
      );
    });
  }

  if (menuBtn && menu) {
    menuBtn.addEventListener("click", () => {
      menu.classList.toggle("open");
    });
  }

  if (currentPage === "neo") {
    document.querySelectorAll(".assistant-choice").forEach(btn => {
      btn.addEventListener("click", () => {
        if (typeof window.selectAssistant === "function") {
          window.selectAssistant(btn.dataset.assistant);
        } else {
          console.warn("assistant.js لم يتم تحميله بعد");
        }
      });
    });
  }

  if (currentPage === "quiz") {
    if (typeof window.startQuiz === "function") {
      window.startQuiz();
    } else {
      document.addEventListener("quiz-ready", () => {
        if (typeof window.startQuiz === "function") {
          window.startQuiz();
        }
      }, { once: true });
    }
  }
}

window.addEventListener("error", function(event) {
  console.error("Website error:", event.message);
});

window.addEventListener("unhandledrejection", function(event) {
  console.error("JavaScript promise error:", event.reason);
});

renderPage();
       
