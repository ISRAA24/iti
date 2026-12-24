// window.alert("welcome to my site");
// var yourname = prompt("what is your name?");
// document.write(`<h1>welcome ${yourname}</h1>`);

// ////
// for(var i=1; i<=9; i++){
//     if(i%2==1){
//         console.log(i);
//     }
// }

alert("welcome to my first  site");

 function exchangeEgyPound(pounds){
    dollars = pounds / 31;
    return dollars;
 }
  console.log(exchangeEgyPound(2000));

 ///////////
function clickme(){
    for (var i=1; i<=20; i++){
        if(i%2==1){
            console.log(i);
        }else{
            console.log("I am even");}
}}
/////////////

var myname = prompt("what is your name?");

var birthyear = prompt("what is your birth year?");

var mobile = prompt("what is your phone number?");

var color = prompt("what is your favorite color?");

if(isNaN(myname)){
document.getElementById("demo").innerHTML = ` <h1 style="color: ${color};">welcome dear ${myname}</h1>`;
}
if(mobile.length == 11){
    document.getElementById("demo").innerHTML += `<h1 style="color: ${color};">your mobile number is ${mobile}</h1>`;
}
 if(birthyear > 1990){
    age = 2026 - birthyear;
    document.getElementById("demo").innerHTML += `<h1 style="color: ${color};">your age is ${age}</h1>`;
 }
/////////////
function EqalNumbers(num1, num2, num3){
    if(num1 == num2 && num2 == num3){
        return 3;
    }else if(num1 == num2 || num1 == num3 || num2 == num3){
        return 2;
    }else{
        return 0;
    }
}
console.log(EqalNumbers(1, 2, 3));
//////////////

//////
var sum = 0, num;
do {
    num = prompt("Enter a number:");

    if (isNaN(num))
        alert("Not a number");
    else
        sum += num;

} while (num !== 0 && sum <= 50);

alert("Total sum = " + sum);
///////////////
message =prompt("Enter a message:");
for(var i=1; i<=6; i++){
    document.getElementById("demo").innerHTML = `<h${i}> ${message}</h${i}>`
}


 