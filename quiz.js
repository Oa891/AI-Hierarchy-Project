
const questions = [
  {
    q: "ما هو المجال الأوسع في الهيكل التسلسلي؟",
    a: ["التعلم العميق DL", "الذكاء الاصطناعي AI", "التعلم الآلي ML"],
    correct: 1,
    explanation: "AI هو المجال الأوسع، ويشمل التعلم الآلي ML كأحد فروعه."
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
    a: ["التعلم العميق DL", "HTML", "CSS"],
    correct: 0,
    explanation: "التعلم العميق DL يعتمد على شبكات عصبية ذات طبقات متعددة."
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
    explanation: "ليس بالضرورة؛ التعلم العميق يعتمد على شبكات عصبية متعددة الطبقات."
  }
];

function startQuiz() {
  const area = document.getElementById("quiz-area");

  if (!area) {
    console.error("لم يتم العثور على quiz-area");
    return;
  }

  let index = 0;
  let score = 0;
  let answered = false;

  function showQuestion() {
    answered = false;
    const q = questions[index];

    area.innerHTML = `
      <div class="quiz-progress">
        السؤال ${index + 1} من ${questions.length}
      </div>

      <h3>${q.q}</h3>

      <div id="answers" class="quiz-answers"></div>

      <p id="feedback" aria-live="polite"></p>

      <button id="next" type="button" disabled>
        السؤال التالي
      </button>
    `;

    const answers = document.getElementById("answers");

    q.a.forEach((answer, i) => {
      const button = document.createElement("button");

      button.type = "button";
      button.textContent = answer;
      button.className = "quiz-answer";

      button.onclick = () => {
        if (answered) return;

        answered = true;

        const correct = i === q.correct;

        if (correct) score++;

        document.getElementById("feedback").textContent =
          (correct ? "إجابة صحيحة! " : "إجابة غير صحيحة. ") +
          q.explanation;

        answers.querySelectorAll("button").forEach((b, j) => {
          b.disabled = true;

          if (j === q.correct) {
            b.classList.add("correct-answer");
          } else if (j === i && !correct) {
            b.classList.add("wrong-answer");
          }
        });

        document.getElementById("next").disabled = false;
      };

      answers.appendChild(button);
    });

    document.getElementById("next").onclick = () => {
      if (!answered) return;

      index++;

      if (index < questions.length) {
        showQuestion();
      } else {
        showResult();
      }
    };
  }

  function showResult() {
    const percentage = Math.round((score / questions.length) * 100);

    area.innerHTML = `
      <div class="quiz-result">
        <h2>انتهى الاختبار!</h2>

        <h3>نتيجتك: ${score} من ${questions.length}</h3>

        <p>نسبة إجاباتك الصحيحة: ${percentage}%</p>

        <p>
          ${score === questions.length
            ? "ممتاز! أجبت عن جميع الأسئلة بشكل صحيح."
            : score >= 3
              ? "أداء جيد! راجع بعض المفاهيم وحاول مرة أخرى."
              : "حاول مراجعة صفحات الشرح ثم أعد الاختبار."}
        </p>

        <button id="retry" type="button">
          إعادة الاختبار
        </button>
      </div>
    `;

    document.getElementById("retry").onclick = () => {
      index = 0;
      score = 0;
      showQuestion();
    };
  }

  showQuestion();
}

window.startQuiz = startQuiz;

document.dispatchEvent(new Event("quiz-ready"));
