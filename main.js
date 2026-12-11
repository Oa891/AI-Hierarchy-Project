
/* =========================================
   AI HIERARCHY - MAIN.JS
   Complete stable version
   ========================================= */

/* =========================================
   1. PAGE CONTENT
   ========================================= */

const pages = {
  home: {
    title: "الهيكل التسلسلي للذكاء الاصطناعي",
    subtitle: "رحلة لفهم العلاقة بين تقنيات الذكاء الاصطناعي من المجال الأوسع إلى التقنيات المتخصصة.",
    sections: [
      [
        "مرحبًا بك في مشروع AI Hierarchy",
        "يقدم هذا المشروع خريطة مبسطة توضح كيف ترتبط تقنيات الذكاء الاصطناعي ببعضها، وما الفرق بين فروعها واستخداماتها."
      ],
      [
        "كيف تقرأ الهيكل؟",
        "ابدأ بالذكاء الاصطناعي AI، ثم تعرّف على التعلم الآلي ML والتعلم العميق DL، واكتشف كيف ترتبط بها تقنيات الذكاء الاصطناعي التوليدي GenAI."
      ]
    ]
  },

  introduction: {
    title: "مقدمة الذكاء الاصطناعي",
    subtitle: "Artificial Intelligence (AI)",
    sections: [
      [
        "ما هو AI؟",
        "AI اختصار Artificial Intelligence، أي الذكاء الاصطناعي. وهو مجال يهتم بتطوير أنظمة تستطيع تنفيذ مهام مثل التحليل والتعرف على الأنماط واتخاذ القرارات."
      ],
      [
        "فكرة الذكاء الاصطناعي",
        "تعتمد أنظمة الذكاء الاصطناعي على البيانات والخوارزميات والنماذج لمعالجة المعلومات وإنتاج النتائج."
      ],
      [
        "الفروع الأساسية",
        "من فروعه التعلم الآلي ML، والتعلم العميق DL، وتوجد تقنيات أخرى مثل معالجة اللغة الطبيعية NLP والرؤية الحاسوبية CV."
      ]
    ]
  },

  ml: {
    title: "التعلم الآلي ML",
    subtitle: "Machine Learning",
    sections: [
      [
        "ما هو ML؟",
        "ML اختصار Machine Learning، أي التعلم الآلي. وهو فرع من الذكاء الاصطناعي يسمح للأنظمة بالتعلم من البيانات واكتشاف الأنماط."
      ],
      [
        "كيف يعمل؟",
        "يتم تدريب النموذج باستخدام بيانات مناسبة، ثم يستخدم الأنماط التي تعلمها لإنتاج توقعات أو تصنيفات."
      ],
      [
        "أنواع التعلم الآلي",
        "التعلم الخاضع للإشراف Supervised Learning، والتعلم غير الخاضع للإشراف Unsupervised Learning، والتعلم بالتعزيز Reinforcement Learning."
      ]
    ]
  },

  dl: {
    title: "التعلم العميق DL",
    subtitle: "Deep Learning",
    sections: [
      [
        "ما هو DL؟",
        "DL اختصار Deep Learning، أي التعلم العميق. وهو فرع من التعلم الآلي يعتمد على الشبكات العصبية متعددة الطبقات."
      ],
      [
        "كيف يعمل؟",
        "تعالج الشبكة البيانات عبر طبقات مترابطة، وتتعلم تمثيلات مختلفة للمعلومات أثناء التدريب."
      ],
      [
        "أمثلة",
        "التعرف على الصور، والتعرف على الكلام، ومعالجة اللغة."
      ]
    ]
  },

  neural: {
    title: "الشبكات العصبية ANN",
    subtitle: "Artificial Neural Networks",
    sections: [
      [
        "ما هي ANN؟",
        "ANN اختصار Artificial Neural Networks، أي الشبكات العصبية الاصطناعية. وهي نماذج حسابية مستوحاة بصورة مبسطة من طريقة ترابط الخلايا العصبية."
      ],
      [
        "مكونات الشبكة",
        "تتكون عادةً من طبقة إدخال Input Layer، وطبقات مخفية Hidden Layers، وطبقة إخراج Output Layer."
      ],
      [
        "علاقتها بالتعلم العميق",
        "التعلم العميق يستخدم شبكات عصبية ذات طبقات متعددة، لكن ليست كل شبكة عصبية نموذج تعلم عميق."
      ]
    ]
  },

  genai: {
    title: "الذكاء الاصطناعي التوليدي",
    subtitle: "Generative AI (GenAI)",
    sections: [
      [
        "ما هو GenAI؟",
        "GenAI اختصار Generative Artificial Intelligence، أي الذكاء الاصطناعي التوليدي. وهو نوع من أنظمة الذكاء الاصطناعي القادرة على إنشاء محتوى جديد."
      ],
      [
        "ماذا ينتج؟",
        "يمكنه إنشاء نصوص وصور وأصوات ومقاطع فيديو وأكواد برمجية."
      ],
      [
        "علاقته بالهيكل",
        "يستخدم كثير من أنظمة الذكاء الاصطناعي التوليدي تقنيات التعلم العميق، لكن لا ينبغي اعتبار كل تطبيق توليدي نسخة واحدة من البنية التقنية."
      ]
    ]
  },

  comparisons: {
    title: "المقارنات التفاعلية",
    subtitle: "افهم الفروق بين التقنيات",
    sections: [
      [
        "AI مقابل ML",
        "AI هو المجال الأوسع، بينما ML أحد فروعه التي تعتمد على التعلم من البيانات."
      ],
      [
        "ML مقابل DL",
        "ML يشمل أساليب متنوعة للتعلم، بينما DL يعتمد على شبكات عصبية عميقة متعددة الطبقات."
      ],
      [
        "DL مقابل GenAI",
        "DL أسلوب وتقنية للتعلم، بينما GenAI يصف أنظمة هدفها الأساسي توليد محتوى جديد."
      ]
    ]
  },

  applications: {
    title: "تطبيقات الذكاء الاصطناعي",
    subtitle: "كيف نرى تقنيات AI في الحياة اليومية؟",
    sections: [
      [
        "التعرف على الصور",
        "تستخدم نماذج التعلم الآلي والعميق لتحليل الصور واكتشاف العناصر الموجودة فيها."
      ],
      [
        "المساعدات الذكية",
        "تعتمد أنظمة كثيرة على معالجة اللغة الطبيعية ونماذج التعلم العميق لفهم الأسئلة وإنتاج الردود."
      ],
      [
        "أنظمة التوصية",
        "تحلل تفضيلات المستخدم والبيانات لتقديم اقتراحات مناسبة."
      ]
    ]
  },

  quiz: {
    title: "اختبر معلوماتك",
    subtitle: "اختبر فهمك للهيكل التسلسلي للذكاء الاصطناعي",
    sections: []
  }
};


/* =========================================
   2. NAVIGATION
   ========================================= */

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
    <a
      href="${item[1]}"
      class="${currentPage === item[2] ? "active" : ""}">
      ${item[0]}
    </a>
  `).join("");
}


/* =========================================
   3. PAGE SECTIONS
   ========================================= */

function makeSections(data) {
  if (!data || !Array.isArray(data.sections)) {
    return "";
  }

  return data.sections.map(section => `
    <article class="card">
      <span class="tag">AI HIERARCHY</span>
      <h2>${section[0]}</h2>
      <p>${section[1]}</p>
    </article>
  `).join("");
}


/* =========================================
   4. HOME - SOLAR SYSTEM
   ========================================= */

function makeSolarSystem() {
  return `
    <section class="solar-section">

      <div class="solar-heading">
        <span class="tag">EXPLORE THE AI UNIVERSE</span>

        <h2>استكشف عالم الذكاء الاصطناعي</h2>

        <p>
          اضغط على أي كوكب لاكتشاف أحد فروع وتقنيات الذكاء الاصطناعي.
        </p>
      </div>

      <div class="solar-system">

        <div class="orbit orbit-one">
          <a class="planet planet-ml"
             href="machine-learning.html"
             aria-label="التعلم الآلي">
            <span class="planet-symbol">ML</span>
            <span class="planet-name">التعلم الآلي</span>
          </a>
        </div>

        <div class="orbit orbit-two">
          <a class="planet planet-dl"
             href="deep-learning.html"
             aria-label="التعلم العميق">
            <span class="planet-symbol">DL</span>
            <span class="planet-name">التعلم العميق</span>
          </a>
        </div>

        <div class="orbit orbit-three">
          <a class="planet planet-ann"
             href="neural-networks.html"
             aria-label="الشبكات العصبية">
            <span class="planet-symbol">ANN</span>
            <span class="planet-name">الشبكات العصبية</span>
          </a>
        </div>

        <div class="orbit orbit-four">
          <a class="planet planet-genai"
             href="generative-ai.html"
             aria-label="الذكاء الاصطناعي التوليدي">
            <span class="planet-symbol">GenAI</span>
            <span class="planet-name">الذكاء التوليدي</span>
          </a>
        </div>

        <a href="introduction.html" class="sun-core">
          <span class="sun-glow"></span>
          <span class="sun-title">AI</span>
          <span class="sun-subtitle">الذكاء الاصطناعي</span>
        </a>

      </div>

      <div class="solar-extra-links">
        <a href="comparisons.html" class="cta">
          اكتشف المقارنات
        </a>

        <a href="applications.html" class="cta">
          شاهد التطبيقات
        </a>
      </div>

    </section>
  `;
}


/* =========================================
   5. REFERENCES
   ========================================= */

function makeReferences() {
  return `
    <section class="references-section">

      <div class="card">

        <span class="tag">LEARNING SOURCES</span>

        <h2>المراجع والمصادر</h2>

        <p>
          يمكنك الرجوع إلى المصادر التالية للحصول على معلومات إضافية.
        </p>

        <div class="reference-links">

          <a href="https://www.ibm.com/think/topics/artificial-intelligence"
             target="_blank"
             rel="noopener noreferrer">
            IBM - Artificial Intelligence
          </a>

          <a href="https://cloud.google.com/learn/what-is-artificial-intelligence"
             target="_blank"
             rel="noopener noreferrer">
            Google Cloud - What is AI?
          </a>

          <a href="https://www.nist.gov/"
             target="_blank"
             rel="noopener noreferrer">
            NIST - National Institute of Standards and Technology
          </a>

        </div>

      </div>

    </section>
  `;
}


/* =========================================
   6. NEO AI ASSISTANT
   ========================================= */

function assistantCards() {
  const assistants = [
    ["AI Assistant", "مساعد الذكاء الاصطناعي", "ai"],
    ["Software Assistant", "مساعد البرمجيات والبرمجة", "software"],
    ["Cybersecurity Assistant", "مساعد الأمن السيبراني", "cyber"]
  ];

  return assistants.map(item => `
    <button
      class="card assistant-choice"
      type="button"
      data-assistant="${item[2]}">

      <h2>${item[0]}</h2>
      <p>${item[1]}</p>
      <span class="tag">START CHAT</span>

    </button>
  `).join("");
}


/* =========================================
   7. COMPARISON TABLE
   ========================================= */

function comparisonTable() {
  return `
    <section class="section">

      <div class="card">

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

      </div>

    </section>
  `;
}


/* =========================================
   8. PAGE NAVIGATION
   ========================================= */

function makePageNavigation() {
  const currentIndex = navigation.findIndex(
    item => item[2] === currentPage
  );

  if (currentIndex === -1) return "";

  const previous = navigation[currentIndex - 1];
  const next = navigation[currentIndex + 1];

  return `
    <section class="page-navigation">

      <div class="page-nav-side">
        ${previous ? `
          <a class="page-nav-btn previous-btn"
             href="${previous[1]}">

            <span>→</span>

            <span>
              <small>الصفحة السابقة</small>
              <strong>${previous[0]}</strong>
            </span>

          </a>
        ` : ""}
      </div>

      <a class="page-nav-home" href="index.html">
        <span>⌂</span>
        الرئيسية
      </a>

      <div class="page-nav-side next-side">
        ${next ? `
          <a class="page-nav-btn next-btn"
             href="${next[1]}">

            <span>
              <small>الصفحة التالية</small>
              <strong>${next[0]}</strong>
            </span>

            <span>←</span>

          </a>
        ` : ""}
      </div>

    </section>
  `;
}


/* =========================================
   9. PAGE CONTENT
   ========================================= */

function makePageContent(data) {

  if (currentPage === "neo") {
    return `
      <section class="section">

        <div class="cards-grid">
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

            <input
              id="chat-input"
              type="text"
              placeholder="اكتب سؤالك هنا...">

            <button id="send-btn" type="button">
              إرسال
            </button>

            <button id="voice-btn" type="button">
              🎙️
            </button>

          </div>

          <button id="speak-btn" type="button">
            تشغيل / إيقاف الصوت
          </button>

        </div>

      </section>
    `;
  }

  if (currentPage === "quiz") {
    return `
      <section class="section">

        <div class="card quiz-main-card">

          <span class="tag">KNOWLEDGE TEST</span>

          <h2>الاختبار التفاعلي</h2>

          <p>
            اختبر فهمك للعلاقة بين تقنيات الذكاء الاصطناعي.
          </p>

          <div id="quiz-area">
            <p>جاري تجهيز الاختبار...</p>
          </div>

        </div>

      </section>

      ${makeReferences()}
    `;
  }

  if (currentPage === "home") {
    return `
      ${makeSolarSystem()}

      <section class="section">

        <div class="cards-grid">
          ${makeSections(data)}
        </div>

      </section>
    `;
  }

  return `
    <section class="section">

      <div class="cards-grid">
        ${makeSections(data)}
      </div>

    </section>

    ${currentPage === "comparisons" ? comparisonTable() : ""}
  `;
}


/* =========================================
   10. RENDER PAGE
   ========================================= */

function renderPage() {

  const root = document.getElementById("app");

  if (!root) {
    document.body.innerHTML = `
      <h2 style="color:red;text-align:center;padding:30px">
        خطأ: عنصر app غير موجود في صفحة HTML.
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

  const title = data ? data.title : "NEO AI";
  const subtitle = data ? data.subtitle : "اختر مساعدك الذكي وابدأ المحادثة";

  const content = makePageContent(data);

  root.innerHTML = `

    <canvas id="circuit"></canvas>

    <header>

      <div class="header-inner">

        <div class="logo">
          AI HIERARCHY
        </div>

        <div class="header-controls">

          <button id="theme-btn" type="button" aria-label="تغيير المظهر">
            ☀️ / 🌙
          </button>

          <button id="menu-btn" class="menu-toggle"
                  type="button" aria-label="فتح القائمة">
            ☰
          </button>

        </div>

      </div>

      <nav id="menu">
        ${makeNavigation()}
      </nav>

    </header>

    <main>

      <section class="hero">

        <div class="eyebrow">
          ARTIFICIAL INTELLIGENCE STRUCTURE
        </div>

        <h1>
          <span class="gradient">${title}</span>
        </h1>

        <p>${subtitle}</p>

        ${currentPage === "home" ? `
          <a class="primary-btn" href="introduction.html">
            اكتشف المزيد
          </a>
        ` : ""}

      </section>

      ${content}

      ${makePageNavigation()}

    </main>

    <footer>
      AI HIERARCHY PROJECT
      <p>Educational Technology Experience</p>
    </footer>

  `;

  setupControls();
}


/* =========================================
   11. CONTROLS
   ========================================= */

function setupControls() {

  const themeBtn = document.getElementById("theme-btn");
  const menuBtn = document.getElementById("menu-btn");
  const menu = document.getElementById("menu");

  // Theme
  try {
    const savedTheme = localStorage.getItem("ai-theme");

    if (savedTheme === "light") {
      document.body.classList.add("light");
    }
  } catch (error) {
    console.warn("تعذر قراءة إعدادات المظهر.", error);
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {

      document.body.classList.toggle("light");

      try {
        localStorage.setItem(
          "ai-theme",
          document.body.classList.contains("light")
            ? "light"
            : "dark"
        );
      } catch (error) {
        console.warn("تعذر حفظ إعدادات المظهر.", error);
      }

    });
  }

  // Mobile menu
  if (menuBtn && menu) {
    menuBtn.addEventListener("click", () => {
      menu.classList.toggle("open");
    });
  }

  // NEO AI
  if (currentPage === "neo") {

    document.querySelectorAll(".assistant-choice").forEach(button => {

      button.addEventListener("click", () => {

        if (typeof window.selectAssistant === "function") {
          window.selectAssistant(button.dataset.assistant);
        } else {
          console.warn("لم يتم تحميل assistant.js أو لم يتم تعريف selectAssistant.");
        }

      });

    });

  }

  // Quiz
  if (currentPage === "quiz") {

    function initializeQuiz() {
      if (typeof window.startQuiz === "function") {
        window.startQuiz();
      } else {
        console.warn("لم يتم العثور على startQuiz في quiz.js");
      }
    }

    if (typeof window.startQuiz === "function") {
      initializeQuiz();
    } else {
      document.addEventListener(
        "quiz-ready",
        initializeQuiz,
        { once: true }
      );
    }

  }

}


/* =========================================
   12. ERROR REPORTING
   ========================================= */

window.addEventListener("error", function(event) {
  console.error("Website error:", event.message);
});

window.addEventListener("unhandledrejection", function(event) {
  console.error("JavaScript promise error:", event.reason);
});


/* =========================================
   13. START WEBSITE
   ========================================= */

renderPage();
   
