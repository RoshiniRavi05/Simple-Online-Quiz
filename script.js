// 📚 Question Bank (you can add more later)
let questionBank = [
    { q: "What is HTML?", options: ["Markup Language", "Programming Language", "Database"], correct: 0 },
    { q: "What is CSS used for?", options: ["Styling", "Logic", "Database"], correct: 0 },
    { q: "What is JavaScript?", options: ["Browser", "Programming Language", "OS"], correct: 1 },
    { q: "Which is a programming language?", options: ["HTML", "Python", "CSS"], correct: 1 },
    { q: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Personal Unit", "Core Process Unit"], correct: 0 },
    { q: "Which one is an OS?", options: ["Windows", "HTML", "Google"], correct: 0 },
    { q: "What is RAM?", options: ["Memory", "Processor", "Hard Disk"], correct: 0 },
    { q: "Which is not a database?", options: ["MySQL", "MongoDB", "HTML"], correct: 2 },
    { q: "What is Git?", options: ["Version Control", "Browser", "OS"], correct: 0 },
    { q: "Which is a frontend language?", options: ["Python", "Java", "JavaScript"], correct: 2 },
    { q: "What is HTTP?", options: ["Protocol", "Language", "Browser"], correct: 0 },
    { q: "Which one is backend?", options: ["CSS", "Python", "HTML"], correct: 1 }
];

// 🔀 Shuffle the question bank
questionBank = questionBank.sort(() => Math.random() - 0.5);

// 🎯 Pick ONLY 10 questions (or less if bank is smaller)
let questions = questionBank.slice(0, 10);

let index = 0;
let score = 0;

function loadQuestion() {
    document.getElementById("question").innerText = questions[index].q;
    document.getElementById("opt0").innerText = questions[index].options[0];
    document.getElementById("opt1").innerText = questions[index].options[1];
    document.getElementById("opt2").innerText = questions[index].options[2];
}

function checkAnswer(choice) {
    if (choice === questions[index].correct) {
        score++;
    }

    index++;

    if (index < questions.length) {
        loadQuestion();
    } else {
        document.querySelector(".options").style.display = "none";
        document.getElementById("question").innerText = "Quiz Finished!";
        document.getElementById("score").innerText =
            "Your Score: " + score + " / " + questions.length;
    }
}

// ▶️ Start quiz
loadQuestion();
