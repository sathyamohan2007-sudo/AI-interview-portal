<<<<<<< HEAD
/* ===================================
   INTERVIEW QUESTION DATABASE
=================================== */

const questions = {

    "Software Engineer": [
        "Explain OOP principles.",
        "What is polymorphism?",
        "Difference between stack and queue?",
        "What is recursion?",
        "Explain REST API.",
        "What is multithreading?",
        "Difference between SQL and NoSQL?",
        "What is dependency injection?",
        "Explain design patterns.",
        "What is Big-O notation?"
    ],

    "Data Analyst": [
        "What is data cleaning?",
        "Explain data visualization.",
        "Difference between mean and median?",
        "What is ETL?",
        "What is SQL used for?",
        "Explain data normalization.",
        "What is regression analysis?",
        "Difference between correlation and causation?",
        "What is Power BI?",
        "Explain KPI."
    ],

    "AI Engineer": [
        "What is machine learning?",
        "Difference between AI and ML?",
        "What is overfitting?",
        "Explain neural networks.",
        "What is deep learning?",
        "What is NLP?",
        "What is reinforcement learning?",
        "Explain gradient descent.",
        "What is transfer learning?",
        "What are transformers?"
    ],

    "Web Developer": [
        "What is HTML?",
        "Difference between CSS Grid and Flexbox?",
        "What is JavaScript?",
        "Explain DOM.",
        "What is responsive design?",
        "What is localStorage?",
        "Difference between let and var?",
        "What is AJAX?",
        "What is API integration?",
        "Explain event bubbling."
    ]
};

/* ===================================
   VARIABLES
=================================== */

const startBtn = document.getElementById("startInterview");
const roleSelect = document.getElementById("jobRole");

const interviewSection =
    document.getElementById("interviewSection");

const questionText =
    document.getElementById("questionText");

const answerInput =
    document.getElementById("answerInput");

const nextBtn =
    document.getElementById("nextBtn");

const feedbackSection =
    document.getElementById("feedbackSection");

const feedbackContent =
    document.getElementById("feedbackContent");

const progressBar =
    document.getElementById("progressBar");

const timerElement =
    document.getElementById("timer");

const questionCount =
    document.getElementById("questionCount");

/* ===================================
   STATE VARIABLES
=================================== */

let selectedQuestions = [];
let currentQuestion = 0;
let answers = [];
let scores = [];

let timer;
let timeLeft = 60;

/* ===================================
   START INTERVIEW
=================================== */

startBtn.addEventListener("click", () => {

    const role = roleSelect.value;

    if(!role){
        alert("Please select a job role.");
        return;
    }

    selectedQuestions = questions[role];

    document.querySelector(".home-section")
        .classList.add("hidden");

    interviewSection.classList.remove("hidden");

    loadQuestion();
});

/* ===================================
   LOAD QUESTION
=================================== */

function loadQuestion(){

    questionText.textContent =
        selectedQuestions[currentQuestion];

    questionCount.textContent =
        currentQuestion + 1;

    answerInput.value = "";

    updateProgress();

    startTimer();
}

/* ===================================
   TIMER
=================================== */

function startTimer(){

    clearInterval(timer);

    timeLeft = 60;

    timerElement.textContent = timeLeft;

    timer = setInterval(() => {

        timeLeft--;

        timerElement.textContent = timeLeft;

        if(timeLeft <= 0){

            clearInterval(timer);

            saveAnswer();
        }

    },1000);
}

/* ===================================
   NEXT BUTTON
=================================== */

nextBtn.addEventListener("click", saveAnswer);

function saveAnswer(){

    clearInterval(timer);

    const answer = answerInput.value.trim();

    answers.push(answer);

    const result = evaluateAnswer(answer);

    scores.push(result.score);

    currentQuestion++;

    if(currentQuestion < selectedQuestions.length){

        loadQuestion();

    }else{

        finishInterview();
    }
}

/* ===================================
   AI EVALUATION (SIMULATED)
=================================== */

function evaluateAnswer(answer){

    let score = 0;

    if(answer.length > 20){
        score = 8;
    }

    if(answer.length > 60){
        score = 10;
    }

    if(answer.length < 10){
        score = 4;
    }

    return {
        score,
        suggestion:
        answer.length > 30
        ? "Good answer. Add more technical examples."
        : "Provide more details and practical examples."
    };
}

/* ===================================
   FINISH INTERVIEW
=================================== */

function finishInterview(){

    interviewSection.classList.add("hidden");

    feedbackSection.classList.remove("hidden");

    let total =
        scores.reduce((a,b)=>a+b,0);

    let average =
        (total / scores.length).toFixed(1);

    let html = `
        <h3>Final Score: ${average}/10</h3>
        <br>
    `;

    answers.forEach((ans,index)=>{

        let result = evaluateAnswer(ans);

        html += `
            <div style="margin-bottom:20px">
                <strong>Q${index+1}</strong><br>
                Score: ${result.score}/10<br>
                Suggestion:
                ${result.suggestion}
            </div>
        `;
    });

    feedbackContent.innerHTML = html;

    updateDashboard(average);
}

/* ===================================
   PROGRESS BAR
=================================== */

function updateProgress(){

    let percent =
    ((currentQuestion) /
    selectedQuestions.length) * 100;

    progressBar.style.width =
        percent + "%";
}

/* ===================================
   DASHBOARD
=================================== */

function updateDashboard(score){

    let interviews =
        JSON.parse(
            localStorage.getItem("interviews")
        ) || [];

    interviews.push({
        date:new Date().toLocaleDateString(),
        score:parseFloat(score)
    });

    localStorage.setItem(
        "interviews",
        JSON.stringify(interviews)
    );

    loadDashboard();
}

function loadDashboard(){

    let interviews =
        JSON.parse(
            localStorage.getItem("interviews")
        ) || [];

    document.getElementById(
        "totalInterviews"
    ).textContent =
        interviews.length;

    let avg = 0;

    if(interviews.length > 0){

        avg =
        interviews.reduce(
            (sum,item)=>sum+item.score,
            0
        ) / interviews.length;
    }

    document.getElementById(
        "averageScore"
    ).textContent =
        avg.toFixed(1);

    const history =
        document.getElementById(
            "historyList"
        );

    history.innerHTML = "";

    interviews.slice().reverse()
    .forEach(item=>{

        const li =
            document.createElement("li");

        li.textContent =
        `${item.date} - Score: ${item.score}/10`;

        history.appendChild(li);
    });
}

/* ===================================
   DARK MODE
=================================== */

document
.getElementById("darkModeToggle")
.addEventListener("change", () => {

    document.body.classList.toggle(
        "dark-mode"
    );
});

/* ===================================
   INITIAL DASHBOARD LOAD
=================================== */

=======
/* ===================================
   INTERVIEW QUESTION DATABASE
=================================== */

const questions = {

    "Software Engineer": [
        "Explain OOP principles.",
        "What is polymorphism?",
        "Difference between stack and queue?",
        "What is recursion?",
        "Explain REST API.",
        "What is multithreading?",
        "Difference between SQL and NoSQL?",
        "What is dependency injection?",
        "Explain design patterns.",
        "What is Big-O notation?"
    ],

    "Data Analyst": [
        "What is data cleaning?",
        "Explain data visualization.",
        "Difference between mean and median?",
        "What is ETL?",
        "What is SQL used for?",
        "Explain data normalization.",
        "What is regression analysis?",
        "Difference between correlation and causation?",
        "What is Power BI?",
        "Explain KPI."
    ],

    "AI Engineer": [
        "What is machine learning?",
        "Difference between AI and ML?",
        "What is overfitting?",
        "Explain neural networks.",
        "What is deep learning?",
        "What is NLP?",
        "What is reinforcement learning?",
        "Explain gradient descent.",
        "What is transfer learning?",
        "What are transformers?"
    ],

    "Web Developer": [
        "What is HTML?",
        "Difference between CSS Grid and Flexbox?",
        "What is JavaScript?",
        "Explain DOM.",
        "What is responsive design?",
        "What is localStorage?",
        "Difference between let and var?",
        "What is AJAX?",
        "What is API integration?",
        "Explain event bubbling."
    ]
};

/* ===================================
   VARIABLES
=================================== */

const startBtn = document.getElementById("startInterview");
const roleSelect = document.getElementById("jobRole");

const interviewSection =
    document.getElementById("interviewSection");

const questionText =
    document.getElementById("questionText");

const answerInput =
    document.getElementById("answerInput");

const nextBtn =
    document.getElementById("nextBtn");

const feedbackSection =
    document.getElementById("feedbackSection");

const feedbackContent =
    document.getElementById("feedbackContent");

const progressBar =
    document.getElementById("progressBar");

const timerElement =
    document.getElementById("timer");

const questionCount =
    document.getElementById("questionCount");

/* ===================================
   STATE VARIABLES
=================================== */

let selectedQuestions = [];
let currentQuestion = 0;
let answers = [];
let scores = [];

let timer;
let timeLeft = 60;

/* ===================================
   START INTERVIEW
=================================== */

startBtn.addEventListener("click", () => {

    const role = roleSelect.value;

    if(!role){
        alert("Please select a job role.");
        return;
    }

    selectedQuestions = questions[role];

    document.querySelector(".home-section")
        .classList.add("hidden");

    interviewSection.classList.remove("hidden");

    loadQuestion();
});

/* ===================================
   LOAD QUESTION
=================================== */

function loadQuestion(){

    questionText.textContent =
        selectedQuestions[currentQuestion];

    questionCount.textContent =
        currentQuestion + 1;

    answerInput.value = "";

    updateProgress();

    startTimer();
}

/* ===================================
   TIMER
=================================== */

function startTimer(){

    clearInterval(timer);

    timeLeft = 60;

    timerElement.textContent = timeLeft;

    timer = setInterval(() => {

        timeLeft--;

        timerElement.textContent = timeLeft;

        if(timeLeft <= 0){

            clearInterval(timer);

            saveAnswer();
        }

    },1000);
}

/* ===================================
   NEXT BUTTON
=================================== */

nextBtn.addEventListener("click", saveAnswer);

function saveAnswer(){

    clearInterval(timer);

    const answer = answerInput.value.trim();

    answers.push(answer);

    const result = evaluateAnswer(answer);

    scores.push(result.score);

    currentQuestion++;

    if(currentQuestion < selectedQuestions.length){

        loadQuestion();

    }else{

        finishInterview();
    }
}

/* ===================================
   AI EVALUATION (SIMULATED)
=================================== */

function evaluateAnswer(answer){

    let score = 0;

    if(answer.length > 20){
        score = 8;
    }

    if(answer.length > 60){
        score = 10;
    }

    if(answer.length < 10){
        score = 4;
    }

    return {
        score,
        suggestion:
        answer.length > 30
        ? "Good answer. Add more technical examples."
        : "Provide more details and practical examples."
    };
}

/* ===================================
   FINISH INTERVIEW
=================================== */

function finishInterview(){

    interviewSection.classList.add("hidden");

    feedbackSection.classList.remove("hidden");

    let total =
        scores.reduce((a,b)=>a+b,0);

    let average =
        (total / scores.length).toFixed(1);

    let html = `
        <h3>Final Score: ${average}/10</h3>
        <br>
    `;

    answers.forEach((ans,index)=>{

        let result = evaluateAnswer(ans);

        html += `
            <div style="margin-bottom:20px">
                <strong>Q${index+1}</strong><br>
                Score: ${result.score}/10<br>
                Suggestion:
                ${result.suggestion}
            </div>
        `;
    });

    feedbackContent.innerHTML = html;

    updateDashboard(average);
}

/* ===================================
   PROGRESS BAR
=================================== */

function updateProgress(){

    let percent =
    ((currentQuestion) /
    selectedQuestions.length) * 100;

    progressBar.style.width =
        percent + "%";
}

/* ===================================
   DASHBOARD
=================================== */

function updateDashboard(score){

    let interviews =
        JSON.parse(
            localStorage.getItem("interviews")
        ) || [];

    interviews.push({
        date:new Date().toLocaleDateString(),
        score:parseFloat(score)
    });

    localStorage.setItem(
        "interviews",
        JSON.stringify(interviews)
    );

    loadDashboard();
}

function loadDashboard(){

    let interviews =
        JSON.parse(
            localStorage.getItem("interviews")
        ) || [];

    document.getElementById(
        "totalInterviews"
    ).textContent =
        interviews.length;

    let avg = 0;

    if(interviews.length > 0){

        avg =
        interviews.reduce(
            (sum,item)=>sum+item.score,
            0
        ) / interviews.length;
    }

    document.getElementById(
        "averageScore"
    ).textContent =
        avg.toFixed(1);

    const history =
        document.getElementById(
            "historyList"
        );

    history.innerHTML = "";

    interviews.slice().reverse()
    .forEach(item=>{

        const li =
            document.createElement("li");

        li.textContent =
        `${item.date} - Score: ${item.score}/10`;

        history.appendChild(li);
    });
}

/* ===================================
   DARK MODE
=================================== */

document
.getElementById("darkModeToggle")
.addEventListener("change", () => {

    document.body.classList.toggle(
        "dark-mode"
    );
});

/* ===================================
   INITIAL DASHBOARD LOAD
=================================== */

>>>>>>> a0358a709eabbe1305a953d9f259574aaccd18f5
loadDashboard();