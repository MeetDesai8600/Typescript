var container = document.querySelector('.container');
var questionBox = document.querySelector('.question');
var choicesBox = document.querySelector('.choices');
var prevBtn = document.querySelector('.prevBtn');
var nextBtn = document.querySelector('.nextBtn');
var result = document.querySelector("#result");
var userAnswers = [];
var quiz = [
    {
        question: "Which of the following is not a css box model property?",
        choice: ["margin", "padding", "border-radius", "border-collapse"],
        answer: "border-collapse"
    },
    {
        question: "What is JS?",
        choice: ["JavaScript", "Script", "Java", "JScript"],
        answer: "JavaScript"
    },
    {
        question: "Which of the following is not a css box model property?",
        choice: ["margin", "padding", "border-radius", "border-collapse"],
        answer: "border-collapse"
    },
    {
        question: "What is JS?",
        choice: ["JavaScript", "Script", "Java", "JScript"],
        answer: "JavaScript"
    }
];
var currentQuestionIndex = 0;
// ✅ Show questions
var showQuestions = function () {
    var questionDetails = quiz[currentQuestionIndex];
    questionBox.textContent = questionDetails.question;
    choicesBox.innerHTML = "";
    questionDetails.choice.forEach(function (choice) {
        var choiceDiv = document.createElement("div");
        choiceDiv.textContent = choice;
        choiceDiv.classList.add("choice");
        // ✅ restore previous answer
        var savedAnswer = userAnswers[currentQuestionIndex];
        if (savedAnswer) {
            if (choice === questionDetails.answer) {
                choiceDiv.style.backgroundColor = "green";
            }
            if (choice === savedAnswer && choice !== questionDetails.answer) {
                choiceDiv.style.backgroundColor = "red";
            }
        }
        choiceDiv.addEventListener("click", function () {
            // ✅ allow changing answers
            userAnswers[currentQuestionIndex] = choice;
            var allChoices = choicesBox.querySelectorAll("div");
            allChoices.forEach(function (c) {
                var el = c;
                el.style.backgroundColor = ""; // reset
            });
            if (choice === questionDetails.answer) {
                choiceDiv.style.backgroundColor = "green";
            }
            else {
                choiceDiv.style.backgroundColor = "red";
            }
            // highlight correct
            allChoices.forEach(function (c) {
                var el = c;
                if (el.textContent === questionDetails.answer) {
                    el.style.backgroundColor = "green";
                }
            });
        });
        choicesBox.appendChild(choiceDiv);
    });
    // buttons state
    prevBtn.disabled = currentQuestionIndex === 0;
};
// ✅ Show result
var showResult = function () {
    container.style.display = "none";
    result.classList.remove("hide");
    // ✅ calculate score properly
    var score = 0;
    quiz.forEach(function (q, index) {
        if (userAnswers[index] === q.answer) {
            score++;
        }
    });
    var output = "<h2>Quiz Result</h2>";
    output += "<h1>".concat(score, " / ").concat(quiz.length, "</h1>");
    quiz.forEach(function (q, index) {
        output += "<div style=\"margin-bottom:20px;\">";
        output += "<p><strong>Q".concat(index + 1, ": ").concat(q.question, "</strong></p>");
        q.choice.forEach(function (opt) {
            var color = "";
            var userAnswer = userAnswers[index];
            if (opt === q.answer)
                color = "green";
            if (opt === userAnswer && opt !== q.answer)
                color = "red";
            output += "\n            <div style=\"\n                border:1px solid white;\n                margin:5px;\n                padding:8px;\n                border-radius:5px;\n                background-color:".concat(color || "transparent", ";\n            \">\n                ").concat(opt, "\n            </div>");
        });
        output += "</div>";
    });
    result.innerHTML = output;
};
// ✅ Previous button
prevBtn.addEventListener('click', function () {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestions();
    }
});
// ✅ Next button
nextBtn.addEventListener('click', function () {
    if (!userAnswers[currentQuestionIndex])
        return; // must answer first
    if (currentQuestionIndex < quiz.length - 1) {
        currentQuestionIndex++;
        showQuestions();
    }
    else {
        showResult();
    }
});
// start
showQuestions();
// type Answer = {
//     text: string;
//     correct: boolean;
// };
// type Question = {
//     question: string;
//     answers: Answer[];
// };
// const questions: Question[] = [
//     {
//         question: "What does HTML stand for?",
//         answers: [
//             { text: "Hyper Trainer Markup Language", correct: false },
//             { text: "Hyper Text Markup Language", correct: true },
//             { text: "Hyper Links Markup Language", correct: false },
//             { text: "Hyper Text Marketing Language", correct: false }
//         ]
//     },
//     {
//         question: "Which tag is used to define an image in HTML?",
//         answers: [
//             { text: "<picture>", correct: false },
//             { text: "<img>", correct: true },
//             { text: "<image>", correct: false },
//             { text: "<src>", correct: false }
//         ]
//     }
// ];
// // DOM Elements with type assertions
// const questionElement = document.getElementById("question") as HTMLElement;
// const answerButtonsElement = document.getElementById("answer-buttons") as HTMLElement;
// const nextButton = document.getElementById("next-btn") as HTMLButtonElement;
// const resultContainer = document.getElementById("result-container") as HTMLElement;
// const scoreDisplay = document.getElementById("score-display") as HTMLElement;
// let currentQuestionIndex: number = 0;
// let score: number = 0;
// function startQuiz(): void {
//     currentQuestionIndex = 0;
//     score = 0;
//     nextButton.style.display = "none";
//     resultContainer.style.display = "none";
//     questionElement.style.display = "block";
//     showQuestion();
// }
// function showQuestion(): void {
//     resetState();
//     const currentQuestion: Question = questions[currentQuestionIndex];
//     questionElement.innerText = currentQuestion.question;
//     currentQuestion.answers.forEach((answer: Answer) => {
//         const button: HTMLButtonElement = document.createElement("button");
//         button.innerText = answer.text;
//         button.classList.add("btn");
//         if (answer.correct) {
//             button.dataset.correct = "true";
//         }
//         button.addEventListener("click", selectAnswer);
//         answerButtonsElement.appendChild(button);
//     });
// }
// function resetState(): void {
//     nextButton.style.display = "none";
//     while (answerButtonsElement.firstChild) {
//         answerButtonsElement.removeChild(answerButtonsElement.firstChild);
//     }
// }
// function selectAnswer(e: Event): void {
//     const selectedButton = e.target as HTMLButtonElement;
//     const correct: boolean = selectedButton.dataset.correct === "true";
//     if (correct) {
//         score++;
//         selectedButton.classList.add("correct");
//     } else {
//         selectedButton.classList.add("incorrect");
//     }
//     Array.from(answerButtonsElement.children).forEach(button => {
//         (button as HTMLButtonElement).disabled = true;
//     });
//     if (currentQuestionIndex < questions.length - 1) {
//         nextButton.style.display = "block";
//     } else {
//         showResults();
//     }
// }
// function showResults(): void {
//     resetState();
//     questionElement.style.display = "none";
//     resultContainer.style.display = "block";
//     scoreDisplay.innerText = `You scored ${score} out of ${questions.length}!`;
// }
// nextButton.addEventListener("click", (): void => {
//     currentQuestionIndex++;
//     showQuestion();
// });
// startQuiz();
