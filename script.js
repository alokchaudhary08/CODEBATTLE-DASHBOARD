
function toggleTheme() {
  const body = document.body;
  if (body.classList.contains("dark")) {
    body.classList.remove("dark");
    body.classList.add("light");
    localStorage.setItem("theme", "light");
  } else {
    body.classList.remove("light");
    body.classList.add("dark");
    localStorage.setItem("theme", "dark");
  }
}

window.onload = function () {
  const savedTheme = localStorage.getItem("theme") || "dark";
  document.body.classList.add(savedTheme);
};


function generateBars() {
  const bars = document.getElementById("bars");
  bars.innerHTML = "";
  for (let i = 0; i < 30; i++) {
    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = `${Math.floor(Math.random() * 100) + 50}px`;
    bars.appendChild(bar);
  }
}

generateBars();
function runSelectedSort() {
  const algo = document.getElementById("algo").value;
  if (algo === "bubble") bubbleSort();
  else if (algo === "selection") selectionSort();
  else if (algo === "insertion") insertionSort();
}


async function selectionSort() {
  const bars = document.querySelectorAll(".bar");
  for (let i = 0; i < bars.length; i++) {
    let minIndex = i;
    bars[i].style.background = "orange";

    for (let j = i + 1; j < bars.length; j++) {
      bars[j].style.background = "yellow";
      await new Promise(r => setTimeout(r, 30));

      if (parseInt(bars[j].style.height) < parseInt(bars[minIndex].style.height)) {
        minIndex = j;
      }
      bars[j].style.background = "var(--accent)";
    }

    const temp = bars[i].style.height;
    bars[i].style.height = bars[minIndex].style.height;
    bars[minIndex].style.height = temp;
    bars[i].style.background = "var(--accent)";
  }
}


async function insertionSort() {
  const bars = document.querySelectorAll(".bar");
  for (let i = 1; i < bars.length; i++) {
    let j = i;
    let key = parseInt(bars[i].style.height);
    bars[i].style.background = "orange";

    while (j > 0 && parseInt(bars[j - 1].style.height) > key) {
      bars[j].style.height = bars[j - 1].style.height;
      bars[j].style.background = "yellow";
      j--;

      await new Promise(r => setTimeout(r, 30));
    }

    bars[j].style.height = `${key}px`;
    bars[i].style.background = "var(--accent)";
  }
}


async function bubbleSort() {
  const bars = document.querySelectorAll(".bar");
  for (let i = 0; i < bars.length; i++) {
    for (let j = 0; j < bars.length - i - 1; j++) {
      bars[j].style.background = "orange";
      bars[j + 1].style.background = "orange";
      await new Promise(resolve => setTimeout(resolve, 50));

      if (
        parseInt(bars[j].style.height) >
        parseInt(bars[j + 1].style.height)
      ) {
        const temp = bars[j].style.height;
        bars[j].style.height = bars[j + 1].style.height;
        bars[j + 1].style.height = temp;
      }

      bars[j].style.background = "var(--accent)";
      bars[j + 1].style.background = "var(--accent)";
    }
  }
}


const sentence = document.getElementById("sentence").textContent;
const typed = document.getElementById("typed");
typed.addEventListener("input", () => {
  const result = document.getElementById("result");
  if (typed.value === sentence) {
    result.textContent = "✅ Great job!";
  } else {
    result.textContent = "Keep typing...";
  }
});


function checkAnswer() {
  const answer = document.getElementById("quizAnswer").value.trim().toLowerCase();
  const result = document.getElementById("quizResult");
  result.textContent =
    answer === "hyper text markup language"
      ? "✅ Correct!"
      : "❌ Incorrect, try again.";
}


function getWeather() {
  const city = document.getElementById("city").value;
  const weather = document.getElementById("weather");
  weather.textContent = `${city}: 🌤️ 28°C (Mock Data)`;
}

function fetchGitHubStats() {
  const user = document.getElementById("githubUser").value;
  const output = document.getElementById("githubOutput");

  fetch(`https://api.github.com/users/${user}`)
    .then(res => res.json())
    .then(data => {
      if (data.message === "Not Found") {
        output.textContent = "User not found.";
      } else {
        output.textContent = `👤 ${data.login}\n📁 Repos: ${data.public_repos}\n👥 Followers: ${data.followers}\n🌐 Profile: ${data.html_url}`;
      }
    })
    .catch(err => {
      output.textContent = "Error fetching data.";
    });
}


function addGoal() {
  const input = document.getElementById("goalInput");
  const list = document.getElementById("goalList");
  if (!input.value.trim()) return;

  const li = document.createElement("li");
  li.textContent = input.value;
  li.onclick = () => li.classList.toggle("completed");
  list.appendChild(li);
  input.value = "";
}


const questions = [
  "Write a function to reverse a string.",
  "Check if a number is prime.",
  "Find factorial of a number.",
  "Print Fibonacci series up to n terms."
];

document.getElementById("questionText").textContent =
  questions[Math.floor(Math.random() * questions.length)];

async function runCode() {
  const code = document.getElementById("code").value;
  const lang = document.getElementById("lang").value;
  const langMap = {
    cpp: 54,
    python: 71,
    javascript: 63,
  };

  const response = await fetch(
    "https://judge0-ce.p.rapidapi.com/submissions?base64_encoded=false&wait=true",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-RapidAPI-Key": "YOUR_RAPIDAPI_KEY",
        "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com",
      },
      body: JSON.stringify({
        source_code: code,
        language_id: langMap[lang],
      }),
    }
  );

  const data = await response.json();
  document.getElementById("output").textContent =
    data.stdout || data.stderr || "Error or no output.";
}
