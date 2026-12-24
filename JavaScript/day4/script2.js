var string = prompt("Enter a string:");
let eCount = 0;
for (var i in string) {
    if (string[i] == "e") {
        eCount++;
    }
}
console.log(eCount);

//////////////
let confirmation = confirm("consider case sensitivity?");
let str = prompt("Enter a string:");
if (!confirmation) {
    str = str.toLowerCase();
}
let reversed= str.split("").reverse().join();
 if (str == reversed) {
    alert("The string is a palindrome");
 }else {
    alert("The string is not a palindrome");
 }
 //

var output = document.getElementById("demo");

function readNumbers(size) {
    var arr = [];
    for (var i = 0; i < size; i++) {
        arr[i] = parseFloat(prompt("Enter value " + (i + 1) + " of " + size + ":"));
    }
    return arr;
}

function calculate() {
    var arr = readNumbers(3);
    output.innerHTML += "<h2 style='color: red'>Adding -- Multiplying -- and dividing 3 values</h2><hr>";
    if (arr.some(isNaN)) {
        output.innerHTML += "<p>Please reload and enter numbers only.</p>";
        return;
    }
    output.innerHTML += "<p>sum of the 3 values " + arr.join("+") + " = " + (arr[0] + arr[1] + arr[2]) + "</p>";
    output.innerHTML += "<p>multiplication of the 3 values " + arr.join("*") + " = " + (arr[0] * arr[1] * arr[2]) + "</p>";
    output.innerHTML += "<p>division of the 3 values " + arr.join("/") + " = " + (arr[0] / arr[1] / arr[2]) + "</p>";
}


function sortValues() {
    var arr = readNumbers(5);
    output.innerHTML += "<h2>Sorting</h2><hr>";
    if (arr.some(isNaN)) {
        output.innerHTML += "<p>Please reload and enter numbers only.</p>";
        return;
    }
    output.innerHTML += "<p><b>u've entered the values of</b> " + arr.join(" , ") + "</p>";
    var desc = arr.slice().sort(function (a, b) { return b - a; });
    var asc = arr.slice().sort(function (a, b) { return a - b; });
    output.innerHTML += "<p><b>ur values after being sorted descending</b> " + desc + "</p>";
    output.innerHTML += "<p><b>ur values after being sorted ascending</b> " + asc + "</p>";
}


function circleArea() {
    var radius = parseFloat(prompt("What is the value of your circle's radius", "Type radius Here"));
    if (isNaN(radius) || radius < 0) {
        alert("Please enter a valid radius");
        return;
    }
    alert("Total area of the circle is " + Math.PI * Math.pow(radius, 2));
}


function squareRoot() {
    var value = parseFloat(prompt("What is the value you want to calculate its square root", "Type your value Here"));
    if (isNaN(value) || value < 0) {
        alert("Please enter a positive number");
        return;
    }
    alert("square root of " + value + " is " + Math.sqrt(value));
}


function cosValue() {
    var angle = parseFloat(prompt("What is the angle you want to calculate its cos value", "Type your value Here"));
    output.innerHTML += "<hr>";
    if (isNaN(angle)) {
        output.innerHTML += "<p>Please reload and enter a valid angle.</p>";
        return;
    }
    var result = Math.cos(angle * Math.PI / 180);
    output.innerHTML += "<p>cos " + angle + "&deg; is " + result.toFixed(4) + "</p>";
}


calculate();
sortValues();
circleArea();
squareRoot();
cosValue();
