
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
let isSending = false;
let isListening = false;
let speaking = false;
let autoSpeak = true;
let lastAssistantReply = "";

const messages = document.getElementById("messages");
const input = document.getElementById("chat-input");
const sendBtn = document.getElementById("send-btn");
const voiceBtn = document.getElementById("voice-btn");
const speakBtn = document.getElementById("speak-btn");

function addMessage(type, text) {
  const div = document.createElement("div");
  div.className = "message " + type;
  div.textContent = text;

  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;

  return div;
}

window.selectAssistant = function(type) {
  if (!assistants[type]) return;

  selectedAssistant = type;

  document.getElementById("assistant-title").textContent =
    assistants[type].name;

  addMessage(
    "bot",
    "تم اختيار " + assistants[type].name +
    ". اكتب سؤالك أو تحدث باستخدام الميكروفون."
  );

  document.getElementById("assistant-chat").scrollIntoView({
    behavior: "smooth"
  });
};

// تحويل الرد إلى صوت
function speakText(text) {
  if (!("speechSynthesis" in window) || !text) return;

  speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "ar-EG";
  speech.rate = 1;
  speech.pitch = 1;

  const voices = speechSynthesis.getVoices();
  const arabicVoice = voices.find(voice =>
    voice.lang.toLowerCase().startsWith("ar")
  );

  if (arabicVoice) {
    speech.voice = arabicVoice;
  }

  speech.onstart = () => {
    speaking = true;
  };

  speech.onend = () => {
    speaking = false;
  };

  speech.onerror = () => {
    speaking = false;
  };

  speechSynthesis.speak(speech);
}

// إرسال الرسالة
async function sendMessage() {
  if (isSending) return;

  const question = input.value.trim();

  if (!question) {
    addMessage("bot", "مسمعتش منك أي كلام. اكتب سؤالك أو استخدم الميكروفون.");
    return;
  }

  isSending = true;
  sendBtn.disabled = true;

  addMessage("user", question);
  input.value = "";

  const thinkingMessage = addMessage("bot", "جاري فهم كلامك والتفكير...");

  try {
    const response = await fetch(
      "https://YOUR-WORKER-URL.workers.dev/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          assistant: selectedAssistant,
          assistantPrompt: assistants[selectedAssistant].prompt,
          message: question
        })
      }
    );

    if (!response.ok) {
      throw new Error("تعذر الاتصال بالخدمة.");
    }

    const data = await response.json();

    thinkingMessage.remove();

    if (
      data.understood === false ||
      data.needsClarification === true
    ) {
      const clarification =
        data.reply || "مش قادر أفهم قصدك كويس. ممكن توضح كلامك أو تعيده؟";

      lastAssistantReply = clarification;
      addMessage("bot", clarification);

      if (autoSpeak) speakText(clarification);
      return;
    }

    const reply = data.reply;

    if (typeof reply !== "string" || !reply.trim()) {
      throw new Error("لم يصل رد مفهوم من المساعد.");
    }

    lastAssistantReply = reply;
    addMessage("bot", reply);

    if (autoSpeak) {
      speakText(reply);
    }

  } catch (error) {
    thinkingMessage.remove();

    const errorMessage =
      "حصلت مشكلة في الاتصال بالمساعد. حاول مرة تانية.";

    lastAssistantReply = errorMessage;
    addMessage("bot", errorMessage);

    if (autoSpeak) speakText(errorMessage);

    console.error(error);

  } finally {
    isSending = false;
    sendBtn.disabled = false;
  }
}

sendBtn.onclick = sendMessage;

input.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    event.preventDefault();
    sendMessage();
  }
});

// التعرف على الصوت
const SpeechRecognition =
  window.SpeechRecognition ||
  window.webkitSpeechRecognition;

let recognition = null;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();

  recognition.lang = "ar-EG";
  recognition.interimResults = false;
  recognition.continuous = false;
  recognition.maxAlternatives = 3;

  recognition.onstart = () => {
    isListening = true;
    addMessage("bot", "أنا بسمعك... اتكلم بوضوح.");
  };

  recognition.onresult = event => {
    const result = event.results[0][0];
    const transcript = result.transcript.trim();
    const confidence = result.confidence;

    if (!transcript) {
      addMessage("bot", "ملقتش كلام واضح. ممكن تعيد كلامك؟");
      return;
    }

    // رفض النتائج شديدة الانخفاض في الثقة فقط
    if (confidence > 0 && confidence < 0.25) {
      addMessage(
        "bot",
        "الصوت مش واضح كفاية. حاول تتكلم تاني وبهدوء."
      );
      return;
    }

    input.value = transcript;
    sendMessage();
  };

  recognition.onnomatch = () => {
    addMessage("bot", "مش قادر أتعرف على الكلام. ممكن تعيده؟");
  };

  recognition.onerror = event => {
    let message = "حصل خطأ أثناء التعرف على الصوت.";

    if (event.error === "no-speech") {
      message = "مسـمعتش أي كلام. حاول تتكلم تاني.";
    } else if (event.error === "not-allowed") {
      message = "لازم تسمح للموقع باستخدام الميكروفون.";
    } else if (event.error === "network") {
      message = "في مشكلة في الاتصال أثناء التعرف على الصوت.";
    } else if (event.error === "audio-capture") {
      message = "مش قادر أوصل للميكروفون.";
    }

    addMessage("bot", message);
  };

  recognition.onend = () => {
    isListening = false;
  };
}

voiceBtn.onclick = () => {
  if (!recognition) {
    addMessage(
      "bot",
      "المتصفح الحالي لا يدعم التعرف على الصوت. جرّب Chrome."
    );
    return;
  }

  if (isListening) {
    recognition.stop();
    return;
  }

  try {
    recognition.start();
  } catch (error) {
    addMessage("bot", "استنى لحظة وحاول تشغيل الميكروفون تاني.");
  }
};

// زر تشغيل أو إيقاف قراءة آخر رد
speakBtn.onclick = () => {
  if (!("speechSynthesis" in window)) {
    addMessage("bot", "تشغيل الصوت غير مدعوم في المتصفح.");
    return;
  }

  if (speaking) {
    speechSynthesis.cancel();
    speaking = false;
    return;
  }

  if (lastAssistantReply) {
    speakText(lastAssistantReply);
  }
};
        
