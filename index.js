// Quiz Game System

let questions = [
    {
        question: "What is the capital of Pakistan?",
        options: ["A) Karachi", "B) Islamabad", "C) Lahore"],
        answer: "B"
    },
    {
        question: "Which language runs in the browser?",
        options: ["A) Java", "B) C++", "C) JavaScript"],
        answer: "C"
    },
    {
        question: "2 + 2 equals?",
        options: ["A) 3", "B) 4", "C) 5"],
        answer: "B"
    }
];

function startQuiz() {
    let score = 0;

    for (let i = 0; i < questions.length; i++) {
        console.log("\nQuestion " + (i + 1));
        console.log(questions[i].question);

        for (let j = 0; j < questions[i].options.length; j++) {
            console.log(questions[i].options[j]);
        }

        let userAnswer = prompt("Enter A, B, or C:");

        if (userAnswer.toUpperCase() === questions[i].answer) {
            console.log("Correct answer!");
            score++;
        } else {
            console.log("Wrong answer!");
        }
    }

    showResult(score);
}

function showResult(score) {
    console.log("\nQuiz finished!");
    console.log("Your score: " + score + "/" + questions.length);

    if (score === questions.length) {
        console.log("Excellent performance!");
    } else if (score >= 2) {
        console.log("Good job!");
    } else {
        console.log("Try again to improve.");
    }
}

// Start the quiz
startQuiz();

