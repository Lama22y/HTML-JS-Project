//--------------------Requrement1: Dynamic Greeting in Index page------------------------
var today = new Date();          
var hourNow = today.getHours();  
var greeting;                    

if (hourNow < 12) {
    greeting = "Good Morning!";
}
else if (hourNow < 18) {
    greeting = "Good Afternoon!";
}
else {
    greeting = "Good Evening!";
}

document.getElementById("greet").innerHTML = greeting+" Welcome to Lama's Website"; 


//--------------------Requrement2: Page Load Event in Gallery page------------------------

function showMessage() {
    window.alert("Page is Loaded!\n Welcome to the Gallery Page"); 
}

//--------------------Requrement3: Quizes in Quiz page------------------------

function startQuiz() {
  var correctAnswersCount = 0;     
  var wrongAnswersCount = 0;       
  var questionNumber;              
  var userAnswer;                  
  var correctAnswer;               

  for (questionNumber = 1; questionNumber <= 3; questionNumber++) {
 
    var firstNumber = Math.floor(Math.random() * 10) + 1;
    var secondNumber = Math.floor(Math.random() * 10) + 1;
    var operators = ['+', '-', '*'];
    var chosenOperator = operators[Math.floor(Math.random() * operators.length)];

    if (chosenOperator === '+'){
      correctAnswer = firstNumber + secondNumber; 
    }
    else if (chosenOperator === '-'){
      correctAnswer = firstNumber - secondNumber; 
    }
    else {
    correctAnswer = firstNumber * secondNumber;
    }

    // Ask the user the question
    userAnswer = window.prompt(
      "Question " + questionNumber + ":\n" +
      "What is " + firstNumber + " " + chosenOperator + " " + secondNumber + " ?"
    );

    // Check if the user's answer is correct
    if (parseInt(userAnswer) === correctAnswer) {
      correctAnswersCount = correctAnswersCount + 1;
      window.alert("Correct! Well done.");
    } 
    else {
      wrongAnswersCount = wrongAnswersCount + 1;
      window.alert("Wrong. The correct answer was " + correctAnswer + ".");
    }
  }

  // Show the final results
  var finalMessage = "Quiz Results\n\n" +
                     "Correct answers: " + correctAnswersCount + "\n" +
                     "Wrong answers: " + wrongAnswersCount + "\n" +
                     "Your total score: " + correctAnswersCount + " / 3";

  window.alert(finalMessage);
}

//--------------------Requrement4: Form Validation + Captcha in Contatct page------------------------


var leftNumber, rightNumber, captchaSum;

function setupCaptcha() {
  leftNumber  = Math.floor(Math.random() * 9) + 1; 
  rightNumber = Math.floor(Math.random() * 9) + 1; 
  captchaSum  = leftNumber + rightNumber;
  document.getElementById("captchaQuestion").innerHTML =
"CAPTCHA: What is " + leftNumber + " + " + rightNumber + " ?";
}

function check() {
  var nameValue    = document.getElementById("name").value;
  var emailValue   = document.getElementById("email").value;
  var subjectValue = document.getElementById("subject").value;
  var messageValue = document.getElementById("message").value;
  var captchaValue = document.getElementById("captchaAnswer").value;

  var fields = [
    ["name", nameValue],
    ["email", emailValue],
    ["subject", subjectValue],
    ["message", messageValue]
  ];

  // Validate required fields with a switch
  for (var i = 0; i < fields.length; i = i + 1) {
    var fieldName = fields[i][0];
    var fieldValue = fields[i][1];

    switch (fieldName) {
      case "name":
        if (!fieldValue) {
             window.alert("Name must be filled out."); return false; }
             break;
      case "email":
        if (!fieldValue) {
             window.alert("Email must be filled out."); return false; }
             break;
      case "subject":
        if (!fieldValue) { 
            window.alert("Subject must be filled out."); return false; }
            break;
      case "message":
        if (!fieldValue) { 
           window.alert("Message must be filled out."); return false; }
           break;
    }
  }

  // CAPTCHA checks 
  if (!captchaValue) {
     window.alert("CAPTCHA must be filled out."); return false;
   }
  if (parseInt(captchaValue, 10) !== captchaSum) {
    window.alert("CAPTCHA is incorrect. Try again.");
    setupCaptcha(); // new question
    return false;
  }
 window.alert("Form is valid.");
 return true;
}


