
const questions = [
    "What is your name?",
    "Where are you from?",
    "What is your favorite food?",
    "What do you do every day?",
    "Do you have any hobbies?",
    "Describe your best friend.",
    "What is your favorite movie?",
    "What makes you happy?",
    "What did you do yesterday?",
    "What is your dream job?",
    "Describe your hometown.",
    "What do you usually do on weekends?"
];

const spinBtn = document.getElementById("spinBtn");
const question = document.getElementById("question");
const instruction = document.getElementById("instruction");
const micBtn = document.getElementById("micBtn");
const status = document.getElementById("status");

let recognition;
let isListening = false;

spinBtn.addEventListener("click", () => {

    const randomIndex = Math.floor(
        Math.random() * questions.length
    );

    question.textContent = questions[randomIndex];

    instruction.textContent =
        "Speak in English for 30 seconds!";

    status.textContent = "Your microphone is waiting...";
});

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (SpeechRecognition) {

    recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onstart = () => {
        isListening = true;
        status.textContent = "🎤 Listening... Speak English!";
        micBtn.textContent = "⏹ Stop Speaking";
    };

    recognition.onresult = (event) => {

        let transcript = "";

        for (let i = event.resultIndex;
             i < event.results.length;
             i++) {

            transcript += event.results[i][0].transcript;
        }

        status.textContent = "You said: " + transcript;
    };

    recognition.onend = () => {
        isListening = false;
        micBtn.textContent = "🎤 Start Speaking";
    };

    recognition.onerror = (event) => {
        status.textContent = "Microphone error: " + event.error;
    };

    micBtn.addEventListener("click", () => {

        if (isListening) {
            recognition.stop();
        } else {
            recognition.start();
        }

    });

} else {
    micBtn.disabled = true;
    status.textContent =
        "Speech recognition is not supported in this browser.";
}
