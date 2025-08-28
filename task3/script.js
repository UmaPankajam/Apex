// ---------------- Contact Form Validation ----------------
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("⚠️ Please fill in all fields.");
    return;
  }

  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("⚠️ Invalid email format!");
    return;
  }

  alert("✅ Form submitted successfully!");
});

// ---------------- To-Do List ----------------
function addTask() {
  let taskInput = document.getElementById("taskInput");
  let taskText = taskInput.value.trim();
  if (!taskText) { alert("⚠️ Enter a task!"); return; }

  let li = document.createElement("li");
  li.textContent = taskText;

  let delBtn = document.createElement("button");
  delBtn.textContent = "❌";
  delBtn.onclick = () => li.remove();

  li.appendChild(delBtn);
  document.getElementById("taskList").appendChild(li);
  taskInput.value = "";
}

// ---------------- Quiz ----------------
const quizData = [
  { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks Text Management Language"], answer: 0 },
  { question: "Which CSS property changes text color?", options: ["font-style", "color", "background"], answer: 1 },
  { question: "Which tag is used for JavaScript?", options: ["<js>", "<script>", "<javascript>"], answer: 1 }
];

let quizContainer = document.getElementById("quizContainer");
quizData.forEach((q, index) => {
  let div = document.createElement("div");
  div.innerHTML = `<p>${q.question}</p>`;
  q.options.forEach((opt, i) => {
    div.innerHTML += `<label><input type="radio" name="q${index}" value="${i}"> ${opt}</label><br>`;
  });
  quizContainer.appendChild(div);
});

function submitQuiz() {
  let score = 0;
  quizData.forEach((q, index) => {
    let answer = document.querySelector(`input[name="q${index}"]:checked`);
    if (answer && parseInt(answer.value) === q.answer) score++;
  });
  document.getElementById("quizResult").textContent = `You scored ${score} / ${quizData.length}`;
}

// ---------------- Image Carousel ----------------
let images = [
  "https://via.placeholder.com/400x200?text=Image+1",
  "https://via.placeholder.com/400x200?text=Image+2",
  "https://via.placeholder.com/400x200?text=Image+3"
];
let currentIndex = 0;
function showImage() {
  document.getElementById("carouselImage").src = images[currentIndex];
}
function nextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  showImage();
}
function prevImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage();
}

// ---------------- API Fetch ----------------
async function fetchJoke() {
  let response = await fetch("https://v2.jokeapi.dev/joke/Any?safe-mode&type=single");
  let data = await response.json();
  document.getElementById("joke").textContent = data.joke;
}
