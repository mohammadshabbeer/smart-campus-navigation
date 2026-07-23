// ===== VOICE MODULE =====
let isMuted = false;
let recognition = null;

let voiceQueue = [];
let isSpeaking = false;

function speak(text, delay = 0) {
  if (isMuted) return;
  if (!window.speechSynthesis) return;

  voiceQueue.push({ text, delay });
  processVoiceQueue();
}

function processVoiceQueue() {
  if (isSpeaking || voiceQueue.length === 0) return;

  const { text, delay } = voiceQueue.shift();
  isSpeaking = true;

  setTimeout(() => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-IN";
    u.rate = 0.95;

    u.onend = () => {
      isSpeaking = false;
      processVoiceQueue(); // 🔁 next message
    };

    speechSynthesis.speak(u);
  }, delay);
}

// 🎤 START VOICE SEARCH
function startVoice() {

  if (!window.webkitSpeechRecognition) {
    alert("Voice recognition not supported in this browser");
    return;
  }

  // stop old instance
  if (recognition) {
    recognition.stop();
    recognition = null;
  }

  recognition = new webkitSpeechRecognition();
  recognition.lang = "en-IN";
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onstart = () => {
    console.log("Voice listening...");
    speak("Listening");
  };

  recognition.onresult = (event) => {
    const spoken =
      event.results[0][0].transcript.toLowerCase().trim();

    console.log("VOICE INPUT:", spoken);

    askCampusAIFromVoice(spoken); // 🔗 VERY IMPORTANT
  };

  recognition.onerror = (e) => {
  console.error("Voice error:", e.error);

  if (e.error === "network") {
    speak("Voice service not available. Please try again.");
  } else if (e.error === "not-allowed") {
    speak("Microphone permission denied");
  } else {
    speak("Please speak clearly");
  }
};
  recognition.onend = () => {
    console.log("Voice ended");
  };

  recognition.start();
}

// 🔇 MUTE
function toggleMute() {
  isMuted = !isMuted;
  document.getElementById("muteBtn").innerText = isMuted ? "🔇" : "🔊";
}
function speakAction(text) {
  setTimeout(() => speak(text), 200);
}
