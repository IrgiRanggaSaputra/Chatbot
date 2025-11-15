let data = [];
let dataLoaded = false;

fetch("data.json")
  .then(res => res.json())
  .then(json => {
    data = json;
    dataLoaded = true;
    console.log("Data chatbot berhasil dimuat!");
  })
  .catch(err => console.error("Gagal memuat data.json:", err));

const input = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const messages = document.getElementById("messages");

sendBtn.addEventListener("click", sendMessage);
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
});

function sendMessage() {
    const text = input.value.trim();
    if (!text) return;

    addMessage("user", text);
    input.value = "";

    if (!dataLoaded) {
        addMessage("bot", "Sedang memuat data... coba lagi sebentar.");
        return;
    }

    const reply = findBestMatch(text.toLowerCase());
    setTimeout(() => addMessage("bot", reply), 300);
}

function addMessage(sender, text) {
    const div = document.createElement("div");
    div.className = "msg " + sender;
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
}

function findBestMatch(msg) {
    let exact = data.find(item => msg === item.question.toLowerCase());
    if (exact) return exact.answer;

    let best = null;
    let score = 0;

    for (let item of data) {
        let question = item.question.toLowerCase();
        let matchCount = 0;

        question.split(" ").forEach(word => {
            if (msg.includes(word)) matchCount++;
        });

        if (matchCount > score) {
            score = matchCount;
            best = item;
        }
    }

    return best ? best.answer : "Maaf, saya belum punya jawaban untuk itu.";
}
