const questions = [
    {
        question: "1. What is the capital of India?",
        answers: [
            { text: "Mumbai", correct: false},
            { text: "New Delhi", correct: true},
            { text: "Kolkata", correct: false},
            { text: "Chennai", correct: false}
        ]
    },
    {
        question: "2. Which planet is known as the Red Planet?",
        answers: [
            { text: "Jupiter", correct: false},
            { text: "Venus", correct: false},
            { text: "Mars", correct: true},
            { text: "Saturn", correct: false}
        ]
    },
    {
        question: "3. How many continents are there in the world?",
        answers: [
            { text: "Five", correct: false},
            { text: "Six", correct: false},
            { text: "Seven", correct: true},
            { text: "Eight", correct: false}
        ]
    },
    {
        question: "4. Which is the largest mammal on Earth?",
        answers: [
            { text: "Elephant", correct: false},
            { text: "Blue Whale", correct: true},
            { text: "Giraffe", correct: false},
            { text: "Shark", correct: false}
        ]
    },
    {
        question: "5. What is the hardest natural substance on Earth?",
        answers: [
            { text: "Gold", correct: false},
            { text: "Iron", correct: false},
            { text: "Diamond", correct: true},
            { text: "Granite", correct: false}
        ]
    },
    {
        question: "6. Gas plants required during photosynthesis?",
        answers: [
            { text: "Oxygen",correct: false},
            { text: "Nitrogen",correct: false},
            { text: "Hydrogen",correct: false},
            { text: "Carbon Dioxide",correct: true}
        ]
    },
    {
        question: "7. How many colors are there in a rainbow?",
        answers: [
            { text: "Seven", correct: true},
            { text: "Six", correct: false},
            { text: "Nine", correct: false},
            { text: "Eight", correct: false}
        ]
    },
    {
        question: "8. Which is the smallest month of the year?",
        answers: [
            { text: "January", correct: false},
            { text: "February", correct: true},
            { text: "March", correct: false},
            { text: "April", correct: false}
        ]
    },
    {
        question: "9. What shape has three sides?",
        answers: [
            { text: "Square", correct: false},
            { text: "Circle", correct: false},
            { text: "Triangle", correct: true},
            { text: "Rectangle", correct: false}
        ]
    },
    {
        question: "10. What is the opposite of hot?",
        answers: [
            { text: "Warm", correct: false},
            { text: "Cold", correct: true},
            { text: "Sunny", correct: false},
            { text: "Boiling", correct: false}
        ]
    }
]

const questionElement = document.getElementById("question");
const options = document.getElementById("options");
const nextbtn = document.getElementById("next");
const startbtn = document.getElementById("start-btn");
const app = document.querySelector(".app");

let currentQueIdx = 0;
let score = 0;
 
function startQuiz(){
    currentQueIdx = 0;
    score = 0;
    nextbtn.innerHTML = "Next";
    showQuestion();
}

function showQuestion()
{
    options.innerHTML = "";
    nextbtn.style.display = "none";
    app.classList.remove("small");
    let currentQues = questions[currentQueIdx];
    questionElement.innerHTML = currentQues.question;

    currentQues.answers.forEach(answer =>{
        const button = document.createElement("button");
        button.innerHTML = answer.text
        button.classList.add("option");
        options.appendChild(button);
        if(answer.correct)
        {
            button.dataset.correct = "true";
        }
        button.addEventListener("click",selectAnswer);
    });
}

function selectAnswer(e)
{
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if(isCorrect)
    {
        selectedBtn.classList.add("correct");
        score++;
    }
    else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(options.children).forEach(button=>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextbtn.style.display = "block";
}
function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextbtn.innerHTML = "Play Again";
    nextbtn.style.display = "block";
    app.classList.add("small");
}


function handleNextButton()
{
    currentQueIdx++;
    if(currentQueIdx < questions.length)
    {
        showQuestion();
    }
    else{
        showScore();
    }
}

nextbtn.addEventListener("click",()=>{
    if(currentQueIdx < questions.length){
        handleNextButton();
    }
    else{
        startQuiz();
    }
});

function resetState(){
    options.innerHTML = "";
    nextbtn.style.display = "none";
}

questionElement.innerHTML = "Click Start to begin the Quiz!";
options.innerHTML = "";
nextbtn.style.display = "none";
app.classList.add("small");

startbtn.addEventListener("click",()=>{
    startbtn.style.display = "none";
    app.classList.remove("small");
    startQuiz();
});