const questions = [
  {
    q: "ما هو المجال الأوسع؟",
    a: ["DL", "AI", "ML"],
    correct: 1,
    explanation: "AI هو المجال الأوسع، ويشمل ML كأحد فروعه."
  },
  {
    q: "ما معنى ML؟",
    a: [
      "Machine Learning",
      "Modern Logic",
      "Multiple Language"
    ],
    correct: 0,
    explanation: "ML اختصار Machine Learning أي التعلم الآلي."
  },
  {
    q: "ما الذي يعتمد على الشبكات العصبية متعددة الطبقات؟",
    a: ["DL", "HTML", "CSS"],
    correct: 0,
    explanation: "DL يعتمد على شبكات عصبية ذات طبقات متعددة."
  },
  {
    q: "ما معنى GenAI؟",
    a: [
      "General Network AI",
      "Generative Artificial Intelligence",
      "Global AI"
    ],
    correct: 1,
    explanation: "GenAI اختصار Generative Artificial Intelligence."
  },
  {
    q: "هل كل شبكة عصبية تعتبر تعلمًا عميقًا؟",
    a: ["نعم دائمًا", "لا"],
    correct: 1,
    explanation: "ليس بالضرورة؛ التعلم العميق يعتمد على شبكات متعددة الطبقات."
  }
];

function startQuiz() {
  const area = document.getElementById("quiz-area");

  let index = 0;
  let score = 0;

  function showQuestion() {
    const q = questions[index];

    area.innerHTML = `
      <p>السؤال ${index + 1} من ${questions.length}</p>
      <h3>${q.q}</h3>
      <div id="answers"></div>
      <p id="feedback"></p>
      <button id="next" disabled>السؤال التالي</button>
    `;

    const answers = document.getElementById("answers");

    q.a.forEach((answer, i) => {
      const button = document.createElement("button");
      button.textContent = answer;
      button.style.display = "block";
      button.style.width = "100%";
      button.style.margin = "8px 0";

      button.onclick = () => {
        if (document.getElementById("next").disabled === false) {
          return;
        }

        const correct = i === q.correct;

        if (correct) score++;

        document.getElementById("feedback").textContent =
          (correct ? "إجابة صحيحة! " : "إجابة غير صحيحة. ") +
          q.explanation;

        answers.querySelectorAll("button").forEach(b => {
          b.disabled = true;
        });

        document.getElementById("next").disabled = false;
      };

      answers.appendChild(button);
    });

    document.getElementById("next").onclick = () => {
      index++;

      if (index < questions.length) {
        showQuestion();
      } else {
        area.innerHTML = `
          <h2>انتهى الاختبار!</h2>
          <p>نتيجتك: ${score} من ${questions.length}</p>
          <button id="retry">إعادة الاختبار</button>
        `;

        document.getElementById("retry").onclick = () => {
          index = 0;
          score = 0;
          showQuestion();
        };
      }
    };
  }

  showQuestion();
}

window.startQuiz = startQuiz;
