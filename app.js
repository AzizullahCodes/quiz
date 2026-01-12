let questions = [
    {
        question: "Which language runs in browser?",
        a: "HTML",
        b: "CSS",
        c: "JavaScript",
        correct: "c"
    },
    {
        question: "HTML is used for?",
        a: "Styling",
        b: "Structure",
        c: "Logic",
        correct: "b"
    },
    {
        question: "CSS stands for?",
        a: "Creative Style Sheet",
        b: "Computer Style Sheet",
        c: "Cascading Style Sheet",
        correct: "c"
    },
    {
        question: "Which tag is used for JavaScript?",
        a: "<js>",
        b: "<javascript>",
        c: "<script>",
        correct: "c"
    },
    {
        question: "Which symbol is used for comments in JS?",
        a: "//",
        b: "<!-- -->",
        c: "**",
        correct: "a"
    }
];

let index = 0;
let score = 0;

function loadQuestion() {
    document.getElementById("question").innerText = questions[index].question;
    document.getElementById("opt1").innerText = questions[index].a;
    document.getElementById("opt2").innerText = questions[index].b;
    document.getElementById("opt3").innerText = questions[index].c;
    document.getElementById("result").innerText = "";
}

loadQuestion();

function checkAnswer(ans) {

    if (ans === questions[index].correct) {
        document.getElementById("result").innerText = "Correct ✅";
        score++;
    } else {
        document.getElementById("result").innerText = "Wrong ❌";
    }

    index++;

    if (index < questions.length) {
        setTimeout(loadQuestion, 1000);
    } else {
        setTimeout(showResult, 1000);
    }
}

function showResult() {
    document.getElementById("question").innerText = "Quiz Finished 🎉";
    document.getElementById("result").innerText =
        `Obtained Marks: ${score} / ${questions.length}`;

    document.getElementById("opt1").style.display = "none";
    document.getElementById("opt2").style.display = "none";
    document.getElementById("opt3").style.display = "none";
}
