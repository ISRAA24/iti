// *task1
var display = document.getElementById("display");

function press(value) {
  display.value = display.value + value;
}

function clearDisplay() {
  display.value = "";
}

function calculate() {
    display.value = eval(display.value);
}


// *task2
var images = [
  "./photos/image1.jpg",
  "./photos/image2.jpg",
  "./photos/image3.jpg",
  "./photos/image4.jpg"
];

var index = 0;       
var timer = null;    
var photo = document.getElementById("photo");

function showPhoto() {
  photo.src = images[index];
}


function nextPhoto() {
  if (index < images.length - 1) {
    index++;
    showPhoto();
  }
}


function prevPhoto() {
  if (index > 0) {
    index--;
    showPhoto();
  }
}


function startSlideShow() {
  if (timer !== null) {
    return; 
  }
  timer = setInterval(function () {
    index++;
    if (index === images.length) {
      index = 0;
    }
    showPhoto();
  }, 2000);
}


function stopSlideShow() {
  clearInterval(timer);
  timer = null;
}

document.getElementById("nextBtn").addEventListener("click", nextPhoto);
document.getElementById("prevBtn").addEventListener("click", prevPhoto);
document.getElementById("slideBtn").addEventListener("click", startSlideShow);
document.getElementById("stopBtn").addEventListener("click", stopSlideShow);
showPhoto(); 

//*task3
function onlyNumbers(event) {
  var key = event.key;
  if (key.length === 1 && (key < "0" || key > "9") && !event.ctrlKey) {
    event.preventDefault();
  }
}

var numberInput = document.getElementById("numberInput");
numberInput.addEventListener("keydown", onlyNumbers);


// *task4
var nameInput  = document.getElementById("nameInput");
var ageInput   = document.getElementById("ageInput");
var emailInput = document.getElementById("emailInput");
var nameError  = document.getElementById("nameError");
var ageError   = document.getElementById("ageError");
var emailError = document.getElementById("emailError");
var tableBody  = document.getElementById("tableBody");

ageInput.addEventListener("keydown", onlyNumbers);


function validateForm() {
  var isValid = true;

  nameError.innerText = "";
  ageError.innerText = "";
  emailError.innerText = "";

  var name = nameInput.value.trim();
  if (name === "") {
    nameError.innerText = "this field is required";
    isValid = false;
  } else if (!/^[A-Za-z]+$/.test(name)) {
    nameError.innerText = "Name must contain letters only";
    isValid = false;
  }

  var age = ageInput.value.trim();
  if (age === "") {
    ageError.innerText = "this field is required";
    isValid = false;
  } else if (Number(age) < 1 || Number(age) > 100) {
    ageError.innerText = "Age must be between 1 and 100";
    isValid = false;
  }

  var email = emailInput.value.trim();
  if (email === "") {
    emailError.innerText = "this field is required";
    isValid = false;
  } else if (!/^[A-Za-z._]+@[A-Za-z0-9]+\.com$/.test(email)) {
    emailError.innerText = "Not a valid e-mail address";
    isValid = false;
  }

  return isValid;
}

function addRow() {
  if (validateForm() === false) {
    return; 
  }

  
  var row = tableBody.insertRow();
  row.insertCell().innerText = nameInput.value.trim();
  row.insertCell().innerText = ageInput.value.trim();
  row.insertCell().innerText = emailInput.value.trim();

  resetForm(); 
}

function resetForm() {
  nameInput.value = "";
  ageInput.value = "";
  emailInput.value = "";
  nameError.innerText = "";
  ageError.innerText = "";
  emailError.innerText = "";
}

document.getElementById("addBtn").addEventListener("click", addRow);
document.getElementById("resetBtn").addEventListener("click", resetForm);
