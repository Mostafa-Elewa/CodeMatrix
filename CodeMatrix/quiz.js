// Quiz 
const quizData = {
    input: {
        title: "Input Quiz",
        questions: [
            {
                question: "Which function is used to get user input in Python?",
                options: ["get()", "input()", "scan()", "read()"],
                correct: 1
            },
            {
                question: "What data type does input() return by default?",
                options: ["Integer", "Float", "String", "Boolean"],
                correct: 2
            },
            {
                question: "How do you convert user input to an integer?",
                options: ["str(input())", "int(input())", "float(input())", "bool(input())"],
                correct: 1
            }
        ]
    },
    operators: {
        title: "Operators Quiz",
        questions: [
            {
                question: "What is the result of 10 // 3 in Python?",
                options: ["3.33", "3", "4", "3.0"],
                correct: 1
            },
            {
                question: "Which operator gives the remainder of division?",
                options: ["/", "//", "%", "**"],
                correct: 2
            },
            {
                question: "What is the result of 2 ** 3?",
                options: ["5", "6", "8", "9"],
                correct: 2
            }
        ]
    },
    conditions: {
        title: "Conditions Quiz",
        questions: [
            {
                question: "Which keyword is used for 'else if' in Python?",
                options: ["elseif", "elif", "else if", "ei"],
                correct: 1
            },
            {
                question: "What operator checks if two values are equal?",
                options: ["=", "==", "!=", "==="],
                correct: 1
            },
            {
                question: "How many spaces should you indent code blocks in Python?",
                options: ["2", "3", "4", "8"],
                correct: 2
            }
        ]
    },
    loops: {
        title: "Loops Quiz",
        questions: [
            {
                question: "Which loop is used when you know the number of iterations?",
                options: ["while", "for", "do-while", "repeat"],
                correct: 1
            },
            {
                question: "What does range(5) generate?",
                options: ["1, 2, 3, 4, 5", "0, 1, 2, 3, 4", "0, 1, 2, 3, 4, 5", "1, 2, 3, 4"],
                correct: 1
            },
            {
                question: "Which keyword exits a loop immediately?",
                options: ["stop", "exit", "break", "end"],
                correct: 2
            }
        ]
    },
    output: {
        title: "Output Quiz",
        questions: [
            {
                question: "Which function displays output in Python?",
                options: ["echo()", "display()", "print()", "show()"],
                correct: 2
            },
            {
                question: "What does f-string start with?",
                options: ["s", "f", "p", "str"],
                correct: 1
            },
            {
                question: "How do you format a number to 2 decimal places?",
                options: ["{:.2f}", "{:2f}", "{.2f}", "{2.f}"],
                correct: 0
            }
        ]
    }
};

// Quiz state
let currentQuiz = null;
let currentQuestion = 0;
let score = 0;
let userAnswers = [];

// Start quiz
function startQuiz(topic) {
    currentQuiz = quizData[topic];
    currentQuestion = 0;
    score = 0;
    userAnswers = [];
    
    // Hide , show quiz
    document.getElementById('quiz-topics').style.display = 'none';
    document.querySelector('.quiz-intro').style.display = 'none';
    document.getElementById('quiz-container').style.display = 'block';
    document.getElementById('results-container').style.display = 'none';
    
    // Set title
    document.getElementById('quiz-title').textContent = currentQuiz.title;
    
    //first q ans
    showQuestion();
}

//  current question
function showQuestion() {
    const question = currentQuiz.questions[currentQuestion];
    
    // Update progress
    const progress = ((currentQuestion + 1) / currentQuiz.questions.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
    document.getElementById('question-counter').textContent = 
        `Question ${currentQuestion + 1} of ${currentQuiz.questions.length}`;
    
    // Display q
    document.getElementById('question-text').textContent = question.question;
    
    // view options
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = option;
        optionDiv.onclick = () => selectOption(index, optionDiv);
        optionsContainer.appendChild(optionDiv);
    });
    
    // Hide buttons initially
    document.getElementById('next-btn').style.display = 'none';
    document.getElementById('submit-btn').style.display = 'none';
}

// Select an option
function selectOption(selectedIndex, selectedElement) {
    // Remove previous selection
    const options = document.querySelectorAll('.option');
    options.forEach(opt => {
        opt.classList.remove('selected');
        opt.style.pointerEvents = 'auto';
    });
    
    // Mark selected
    selectedElement.classList.add('selected');
    
    // Store answer
    userAnswers[currentQuestion] = selectedIndex;
    
    // Check if correct
    const question = currentQuiz.questions[currentQuestion];
    if (selectedIndex === question.correct) {
        selectedElement.classList.add('correct');
        score++;
    } else {
        selectedElement.classList.add('wrong');
        options[question.correct].classList.add('correct');
    }
    
    // Disable all options
    options.forEach(opt => opt.style.pointerEvents = 'none');
    
    // Show appropriate button
    if (currentQuestion < currentQuiz.questions.length - 1) {
        document.getElementById('next-btn').style.display = 'inline-block';
    } else {
        document.getElementById('submit-btn').style.display = 'inline-block';
    }
}

//  next question
function nextQuestion() {
    currentQuestion++;
    showQuestion();
}

// Submit quiz, show results
function submitQuiz() {
    // Hide quiz container
    document.getElementById('quiz-container').style.display = 'none';
    
    // Show results
    const resultsContainer = document.getElementById('results-container');
    resultsContainer.style.display = 'block';
    
    // Calculate percentage
    const percentage = Math.round((score / currentQuiz.questions.length) * 100);
    
    // Display score
    document.getElementById('score-text').textContent = `${score}/${currentQuiz.questions.length}`;
    
    // Display message based on score
    let message = '';
    if (percentage >= 80) {
        message = '🎉 Excellent work! You have mastered this topic!';
    } else if (percentage >= 60) {
        message = '👍 Good job! Keep practicing to improve!';
    } else {
        message = '📚 Keep studying! Review the lessons and try again!';
    }
    document.getElementById('result-message').textContent = message;
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Retake the same quiz
function retakeQuiz() {
    currentQuestion = 0;
    score = 0;
    userAnswers = [];
    
    document.getElementById('results-container').style.display = 'none';
    document.getElementById('quiz-container').style.display = 'block';
    
    showQuestion();
}

// Go back to topic selection
function backToTopics() {
    document.getElementById('results-container').style.display = 'none';
    document.getElementById('quiz-topics').style.display = 'grid';
    document.querySelector('.quiz-intro').style.display = 'block';
    
    window.scrollTo(0, 0);
}