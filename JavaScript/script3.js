// //TODO: 1- Make a button that display the current date and time in local format on the page
var date;
var todayDate;
var todayTime;

function dateFun() {
  date = new Date();
  todayDate = date.toLocaleDateString();
  todayTime = date.toLocaleTimeString();
  document.getElementById("demo").innerHTML =
    `<p> Today date is ${todayDate}  and time is  ${todayTime} </p> `;
  return todayDate + todayTime;
}

// //TODO: 2- Make a button that on its Click event opens new advertising window after 3 seconds

var newWin;
var setTime;
function AdvertiseWindow() {
  setTime = setTimeout(function () {
    newWin = window.open(
      "advertising.html",
      "_blank",
      "width=700; height=600;",
    );
  }, 3000);
}
function closeWin() {
  newWin.close();
}

// //TODO: 3-write regular expression that match only even numbers.
var rgx = /^[0-9]*(0|2|4|6|8)$/;
console.log(rgx.test("2341"));
console.log(rgx.test("132"));
console.log(rgx.test("29"));
console.log(rgx.test("5578"));

//TODO: write a script read user info and validate the display it with welcoming message
var nameRegex = /^[A-Za-z]+$/;
var phoneRegex = /^[0-9]{8}$/;
var mobileRegex = /^(010|011|012)[0-9]{8}$/;
var emailRegex = /^[A-Za-z._]+@[A-Za-z0-9]+\.com$/;

function askUntilValid(message, regex) {
  var value;
  value = prompt(message);
  value = value.trim();
  if (!regex.test(value)) {
    alert("input is invalid");
  }
  return value;
}

function askColor() {
  var color;
  color = prompt("Choose a color: red, green or blue");
  color = color.trim().toLowerCase();
  return color;
}

function info() {
  var userName = askUntilValid("Enter your name:", nameRegex);

  var phone = askUntilValid("Enter your phone number (8 digits):", phoneRegex);

  var mobile = askUntilValid(
    "Enter your mobile number (11 digits, starts with 010, 011 or 012):",
    mobileRegex,
  );

  var email = askUntilValid(
    "Enter your email (example: abc@123.com):",
    emailRegex,
  );

  var color = askColor();

  var output = document.getElementById("demo");
  output.style.color = color;

  output.innerHTML +=
    "<p> Welcome " +
    userName +
    "  <br> Today is " +
    dateFun() +
    " <br> Phone Number: " +
    phone +
    "Mobile Number: " +
    mobile +
    " Email: " +
    email +
    "</p>";
}
info();
