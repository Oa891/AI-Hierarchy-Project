const assistants = {
  ai: {
    name: "AI Assistant",
    prompt: "أنت مساعد متخصص في الذكاء الاصطناعي."
  },
  software: {
    name: "Software Assistant",
    prompt: "أنت مساعد متخصص في البرمجة والبرمجيات."
  },
  cyber: {
    name: "Cybersecurity Assistant",
    prompt: "أنت مساعد متخصص في الأمن السيبراني الدفاعي وحماية الأنظمة."
  }
};

let selectedAssistant = "ai";

window.selectAssistant = function(type) {
  if (!assistants[type]) return;

  selectedAssistant = type;

  document.getElementById("assistant-title").textContent =
    assistants[type].name;

  addMessage(
    "bot",
    "تم اختيار " + assistants[type].name + ". اكتب سؤالك أو استخدم الميكروفون."
  );

  document.getElementById("assistant-chat").scrollIntoView({
    behavior: "smooth"
  });
};

function addMessage(type, text) {
  const messages = document.getElementById("messages");
  const div = document.createElement("div");

  div.className = "message " + type;
  div.textContent = text;

  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

async function sendMessage() {
  const input = document.getElementById("chat-input");
  const question = input.value.trim();

  if (!question) return;

  addMessage("user", question);
  input.value = "";

  try {
    addMessage("bot", "جاري التفكير...");

    const response = await fetch(
      "https://YOUR-WORKER-URL.workers.dev/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          assistant: selectedAssistant,
          message: question
        })
      }
    );

    if (!response.ok) {
      throw new Error("تعذر الاتصال بالخدمة.");
    }

    const data = await response.json();

    const messages = document.getElementById("messages");
    messages.lastElementChild.remove();

    addMessage("bot", data.reply || "لم يصل رد من المساعد.");

  } catch (error) {
    const messages = document.getElementById("messages");

    if (messages.lastElementChild?.textContent === "جاري التفكير...") {
      messages.lastElementChild.remove();
    }

    addMessage(
      "bot",
      "تعذر الاتصال بالمساعد. تأكد من إعداد خدمة الذكاء الاصطناعي."
    );
  }
}

document.getElementById("send-btn").onclick = sendMessage;

document.getElementById("chat-input").addEventListener(
  "keydown",
  event => {
    if (event.key === "Enter") sendMessage();
  }
);

// Voice recognition

const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

let recognition = null;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = "ar-EG";
  recognition.interimResults = false;

  recognition.onresult = event => {
    document.getElementById("chat-input").value =
      event.results[0][0].transcript;

    sendMessage();
  };

  recognition.onerror = () => {
    addMessage("bot", "لم أتمكن من التعرف على الكلام.");
  };
}

document.getElementById("voice-btn").onclick = () => {
  if (!recognition) {
    addMessage(
      "bot",
      "التعرف على الصوت غير مدعوم في هذا المتصفح."
    );
    return;
  }

  recognition.start();
};

// Read assistant replies aloud

let speaking = false;

document.getElementById("speak-btn").onclick = () => {
  if (speaking) {
    speechSynthesis.cancel();
    speaking = false;
    return;
  }

  const messages = document.querySelectorAll(".message.bot");

  if (!messages.length) return;

  const lastMessage = messages[messages.length - 1];

  const speech = new SpeechSynthesisUtterance(
    lastMessage.textContent
  );

  speech.lang = "ar-EG";
  speech.rate = 1;

  speech.onend = () => {
    speaking = false;
  };

  speaking = true;
  speechSynthesis.speak(speech);
};
