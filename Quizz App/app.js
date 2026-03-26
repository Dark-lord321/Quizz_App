const All_questions = [
  // ---------------- HTML QUESTIONS ----------------
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "Home Tool Markup Language", correct: false },
      { text: "Hyperlinks and Text Markup Language", correct: false },
      { text: "Hyper Transfer Markup Language", correct: false }
    ]
  },
  {
    question: "Which tag is used to create a hyperlink in HTML?",
    answers: [
      { text: "a", correct: true },
      { text: "link", correct: false },
      { text: "href", correct: false },
      { text: "hyper", correct: false }
    ]
  },
  {
    question: "Which attribute specifies an image source in HTML?",
    answers: [
      { text: "src", correct: true },
      { text: "href", correct: false },
      { text: "alt", correct: false },
      { text: "img", correct: false }
    ]
  },
  {
    question: "Which tag is used to create a list with bullets?",
    answers: [
      { text: "ul", correct: true },
      { text: "ol", correct: false },
      { text: "li", correct: false },
      { text: "list", correct: false }
    ]
  },
  {
    question: "Which tag is used for inserting a line break?",
    answers: [
      { text: "br", correct: true },
      { text: "lb", correct: false },
      { text: "break", correct: false },
      { text: "newline", correct: false }
    ]
  },
  {
    question: "What is the correct format for a comment in HTML?",
    answers: [
      { text: "!-- comment --", correct: true },
      { text: "// comment", correct: false },
      { text: "# comment", correct: false },
      { text: "/* comment */", correct: false }
    ]
  },
  {
    question: "Which tag is used to create a numbered list?",
    answers: [
      { text: "ol", correct: true },
      { text: "ul", correct: false },
      { text: "dl", correct: false },
      { text: "list", correct: false }
    ]
  },
  {
    question: "What does the 'alt' attribute in an image tag specify?",
    answers: [
      { text: "Alternative text", correct: true },
      { text: "Image location", correct: false },
      { text: "Image title", correct: false },
      { text: "Image size", correct: false }
    ]
  },
  {
    question: "Which tag is used to define a table row?",
    answers: [
      { text: "tr", correct: true },
      { text: "td", correct: false },
      { text: "th", correct: false },
      { text: "table", correct: false }
    ]
  },
  {
    question: "Which tag defines the largest heading?",
    answers: [
      { text: "h1", correct: true },
      { text: "head", correct: false },
      { text: "heading", correct: false },
      { text: "h6", correct: false }
    ]
  },
  {
    question: "Which tag is used to insert an image?",
    answers: [
      { text: "img", correct: true },
      { text: "image", correct: false },
      { text: "pic", correct: false },
      { text: "src", correct: false }
    ]
  },
  {
    question: "Which tag is used for a paragraph?",
    answers: [
      { text: "p", correct: true },
      { text: "para", correct: false },
      { text: "text", correct: false },
      { text: "par", correct: false }
    ]
  },
  {
    question: "Which element is used for the title of a web page?",
    answers: [
      { text: "title", correct: true },
      { text: "head", correct: false },
      { text: "meta", correct: false },
      { text: "header", correct: false }
    ]
  },
  {
    question: "What is the correct tag for creating a checkbox?",
    answers: [
      { text: "input type='checkbox'", correct: true },
      { text: "checkbox", correct: false },
      { text: "check", correct: false },
      { text: "input checkbox", correct: false }
    ]
  },
  {
    question: "Which tag is used to define a hyperlink destination?",
    answers: [
      { text: "href", correct: true },
      { text: "src", correct: false },
      { text: "link", correct: false },
      { text: "path", correct: false }
    ]
  },
  {
    question: "Which tag is used for inserting a horizontal line?",
    answers: [
      { text: "hr", correct: true },
      { text: "line", correct: false },
      { text: "break", correct: false },
      { text: "border", correct: false }
    ]
  },
  {
    question: "Which tag is used to display preformatted text?",
    answers: [
      { text: "pre", correct: true },
      { text: "code", correct: false },
      { text: "text", correct: false },
      { text: "format", correct: false }
    ]
  },
  {
    question: "Which tag is used to display bold text?",
    answers: [
      { text: "b", correct: true },
      { text: "strong", correct: false },
      { text: "bold", correct: false },
      { text: "bt", correct: false }
    ]
  },
  {
    question: "Which tag is used for italic text?",
    answers: [
      { text: "i", correct: true },
      { text: "em", correct: false },
      { text: "italic", correct: false },
      { text: "it", correct: false }
    ]
  },
  {
    question: "Which element contains metadata in HTML?",
    answers: [
      { text: "head", correct: true },
      { text: "meta", correct: false },
      { text: "header", correct: false },
      { text: "body", correct: false }
    ]
  },

  // ---------------- CSS QUESTIONS ----------------
  {
    question: "What does CSS stand for?",
    answers: [
      { text: "Cascading Style Sheets", correct: true },
      { text: "Creative Style System", correct: false },
      { text: "Computer Style Sheets", correct: false },
      { text: "Colorful Style Sheets", correct: false }
    ]
  },
  {
    question: "Which property changes text color?",
    answers: [
      { text: "color", correct: true },
      { text: "font-color", correct: false },
      { text: "text-color", correct: false },
      { text: "style-color", correct: false }
    ]
  },
  {
    question: "Which property changes the background color?",
    answers: [
      { text: "background-color", correct: true },
      { text: "color", correct: false },
      { text: "bgcolor", correct: false },
      { text: "background-style", correct: false }
    ]
  },
  {
    question: "Which property changes the font size?",
    answers: [
      { text: "font-size", correct: true },
      { text: "text-size", correct: false },
      { text: "font-height", correct: false },
      { text: "size", correct: false }
    ]
  },
  {
    question: "Which property sets the text alignment?",
    answers: [
      { text: "text-align", correct: true },
      { text: "align", correct: false },
      { text: "text-position", correct: false },
      { text: "horizontal-align", correct: false }
    ]
  },
  {
    question: "How do you select all elements with class 'example'?",
    answers: [
      { text: ".example", correct: true },
      { text: "#example", correct: false },
      { text: "example", correct: false },
      { text: "*example", correct: false }
    ]
  },
  {
    question: "How do you select an element with id 'header'?",
    answers: [
      { text: "#header", correct: true },
      { text: ".header", correct: false },
      { text: "header", correct: false },
      { text: "*header", correct: false }
    ]
  },
  {
    question: "Which property adds space inside an element?",
    answers: [
      { text: "padding", correct: true },
      { text: "margin", correct: false },
      { text: "border", correct: false },
      { text: "gap", correct: false }
    ]
  },
  {
    question: "Which property adds space outside an element?",
    answers: [
      { text: "margin", correct: true },
      { text: "padding", correct: false },
      { text: "border", correct: false },
      { text: "spacing", correct: false }
    ]
  },
  {
    question: "Which property controls bold text?",
    answers: [
      { text: "font-weight", correct: true },
      { text: "text-bold", correct: false },
      { text: "weight", correct: false },
      { text: "bold", correct: false }
    ]
  },
  {
    question: "Which property controls italic text?",
    answers: [
      { text: "font-style", correct: true },
      { text: "text-italic", correct: false },
      { text: "style", correct: false },
      { text: "italic", correct: false }
    ]
  },
  {
    question: "Which property controls underline?",
    answers: [
      { text: "text-decoration", correct: true },
      { text: "underline", correct: false },
      { text: "font-line", correct: false },
      { text: "text-line", correct: false }
    ]
  },
  {
    question: "Which property is used for rounded corners?",
    answers: [
      { text: "border-radius", correct: true },
      { text: "corner", correct: false },
      { text: "border-round", correct: false },
      { text: "radius", correct: false }
    ]
  },
  {
    question: "Which property controls line spacing?",
    answers: [
      { text: "line-height", correct: true },
      { text: "text-height", correct: false },
      { text: "spacing", correct: false },
      { text: "height", correct: false }
    ]
  },
  {
    question: "Which unit is relative to the parent font size?",
    answers: [
      { text: "em", correct: true },
      { text: "px", correct: false },
      { text: "cm", correct: false },
      { text: "pt", correct: false }
    ]
  },
  {
    question: "Which property sets a background image?",
    answers: [
      { text: "background-image", correct: true },
      { text: "bg-image", correct: false },
      { text: "image-background", correct: false },
      { text: "background-src", correct: false }
    ]
  },
  {
    question: "Which property adds a shadow to text?",
    answers: [
      { text: "text-shadow", correct: true },
      { text: "shadow-text", correct: false },
      { text: "font-shadow", correct: false },
      { text: "word-shadow", correct: false }
    ]
  },
  {
    question: "Which property adds shadow to a box?",
    answers: [
      { text: "box-shadow", correct: true },
      { text: "shadow-box", correct: false },
      { text: "element-shadow", correct: false },
      { text: "border-shadow", correct: false }
    ]
  },
  {
    question: "Which property changes the cursor style?",
    answers: [
      { text: "cursor", correct: true },
      { text: "pointer", correct: false },
      { text: "mouse", correct: false },
      { text: "icon", correct: false }
    ]
  },
  {
    question: "Which property sets element display type?",
    answers: [
      { text: "display", correct: true },
      { text: "type", correct: false },
      { text: "position", correct: false },
      { text: "layout", correct: false }
    ]
  },

  // ---------------- JAVASCRIPT QUESTIONS ----------------
  {
    question: "What does JS stand for?",
    answers: [
      { text: "JavaScript", correct: true },
      { text: "JavaSource", correct: false },
      { text: "JustScript", correct: false },
      { text: "JScript", correct: false }
    ]
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    answers: [
      { text: "//", correct: true },
      { text: "#", correct: false },
      { text: "--", correct: false },
      { text: "/* */", correct: false }
    ]
  },
  {
    question: "Which keyword is used to declare a variable?",
    answers: [
      { text: "var", correct: true },
      { text: "let", correct: false },
      { text: "const", correct: false },
      { text: "int", correct: false }
    ]
  },
  {
    question: "How do you write 'Hello World' in an alert box?",
    answers: [
      { text: "alert('Hello World');", correct: true },
      { text: "msg('Hello World');", correct: false },
      { text: "prompt('Hello World');", correct: false },
      { text: "console('Hello World');", correct: false }
    ]
  },
  {
    question: "Which operator is used for addition?",
    answers: [
      { text: "+", correct: true },
      { text: "-", correct: false },
      { text: "*", correct: false },
      { text: "/", correct: false }
    ]
  },
  {
    question: "Which operator checks equality without type conversion?",
    answers: [
      { text: "===", correct: true },
      { text: "==", correct: false },
      { text: "!=", correct: false },
      { text: "=", correct: false }
    ]
  },
  {
    question: "Which method converts a string to uppercase?",
    answers: [
      { text: "toUpperCase()", correct: true },
      { text: "upper()", correct: false },
      { text: "makeUpper()", correct: false },
      { text: "convertUpper()", correct: false }
    ]
  },
  {
    question: "Which method adds an element to the end of an array?",
    answers: [
      { text: "push()", correct: true },
      { text: "pop()", correct: false },
      { text: "shift()", correct: false },
      { text: "unshift()", correct: false }
    ]
  },
  {
    question: "Which method removes the last element from an array?",
    answers: [
      { text: "pop()", correct: true },
      { text: "push()", correct: false },
      { text: "delete()", correct: false },
      { text: "remove()", correct: false }
    ]
  },
  {
    question: "Which function is used to print in the console?",
    answers: [
      { text: "console.log()", correct: true },
      { text: "print()", correct: false },
      { text: "log()", correct: false },
      { text: "show()", correct: false }
    ]
  },
  {
    question: "Which data type is used for true or false values?",
    answers: [
      { text: "boolean", correct: true },
      { text: "integer", correct: false },
      { text: "float", correct: false },
      { text: "string", correct: false }
    ]
  },
  {
    question: "Which keyword defines a constant variable?",
    answers: [
      { text: "const", correct: true },
      { text: "let", correct: false },
      { text: "var", correct: false },
      { text: "constant", correct: false }
    ]
  },
  {
    question: "Which operator is used for concatenation?",
    answers: [
      { text: "+", correct: true },
      { text: "&", correct: false },
      { text: "*", correct: false },
      { text: "%", correct: false }
    ]
  },
  {
    question: "How do you create a function in JavaScript?",
    answers: [
      { text: "function myFunction() {}", correct: true },
      { text: "def myFunction()", correct: false },
      { text: "create myFunction()", correct: false },
      { text: "function:myFunction()", correct: false }
    ]
  },
  {
    question: "Which loop runs at least once even if the condition is false?",
    answers: [
      { text: "do...while", correct: true },
      { text: "while", correct: false },
      { text: "for", correct: false },
      { text: "repeat", correct: false }
    ]
  },
  {
    question: "What is used to store multiple values in one variable?",
    answers: [
      { text: "Array", correct: true },
      { text: "Object", correct: false },
      { text: "String", correct: false },
      { text: "Loop", correct: false }
    ]
  },
  {
    question: "Which keyword is used to exit a loop?",
    answers: [
      { text: "break", correct: true },
      { text: "exit", correct: false },
      { text: "return", correct: false },
      { text: "stop", correct: false }
    ]
  },
  {
    question: "Which event occurs when a user clicks an element?",
    answers: [
      { text: "onclick", correct: true },
      { text: "onhover", correct: false },
      { text: "onpress", correct: false },
      { text: "onchange", correct: false }
    ]
  }
  
];

  
  

const questionElement = document.getElementById("question");
const answerButtonsElement = document.getElementById("answer");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;
let questions=[];

// Function to pick random questions
function pickRandomQuestions() {
  const shuffled = All_questions.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 10); // Pick 10 random questions
}
// Start Quiz
function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  questions = pickRandomQuestions();
  showQuestion();
}

// Show Questions
function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButtonsElement.appendChild(button);
    button.dataset.correct = answer.correct ? "true" : "false";
    button.addEventListener("click", selectAnswer);
  });
}

// Reset before showing new question
function resetState() {
  nextButton.style.display = "none";
  while (answerButtonsElement.firstChild) {
    answerButtonsElement.removeChild(answerButtonsElement.firstChild);
  }
}

// When user selects an answer
function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }

  Array.from(answerButtonsElement.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });

  nextButton.style.display = "block";
}

// Show score
function showScore() {
  resetState();
  questionElement.innerHTML = ` You scored ${score} out of ${questions.length}!`;
  nextButton.innerHTML = "Play Again";
  nextButton.style.display = "block";
}

// Handle Next Button Click
function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

// Add event listener (outside all functions)
nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz(); // Restart the quiz with new questions
  }
});

startQuiz();

