// question 1
/*
var name  = window.prompt("Enter Your Name:")
var age = window.prompt("Enter Your Age:")
var year = 2026 - age
console.log("Hello " + name + "! Your Age Is " + age + " ,And You Were Born Around " + year);
*/

//question 2

/*
var amount = window.prompt("Enter Your Amount:")
var USD = amount / 47.22
var EUR = amount / 54.35
var GBP = amount / 61.95
console.log(amount + " EGP = $" + Number(USD.toFixed(2)) + " USD, €" + Number(EUR.toFixed(2)) + " EUR, £" + Number(GBP.toFixed(2)) + " GBP");
*/

//question 3

/*
var num = window.prompt("Enter Your Number:")
if(num % 2 == 0){
    console.log(num + " Is Even");
    
}
else{
    console.log(num + " Is odd");
    
}
*/

//question 4

/*
var hour = 25
if(hour >= 0 && hour <= 11){
    console.log("Good Morning!");
    
}
else if(hour >= 12 && hour <= 17){
    console.log("Good Afternoon!");
    
}
else if(hour >= 18 && hour <= 23){
    console.log("Good Evening!");
    

}
else{
    console.log("NOT An Hour In The Day");
    
}
*/

//question 5

/*
var score1 = Number(window.prompt("Enter Your Score:"))
var score2 = Number(window.prompt("Enter Your Score:"))
var score3 = Number(window.prompt("Enter Your Score:"))
var avg = (score1 + score2 + score3)/3
if(avg>=50){
    console.log("Average: " + avg + ", status: pass");
    
}
else{
    console.log("Average: " + avg + ", status: fail");
}
*/

//question 6
/*
var num1 = Number(window.prompt("Enter num1:"));
var num2 = Number(window.prompt("Enter num2:"));
var operator = window.prompt("Enter The Operator:");
switch (operator) {
  case "+":
    console.log(num1 + " + " + num2 + " = " + (num1 + num2));

    break;
  case "-":
    console.log(num1 + " - " + num2 + " = " + (num1 - num2));
    break;
  case "*":
    console.log(num1 + " * " + num2 + " = " + num1 * num2);
    break;
  case "/":
    console.log(num1 + " / " + num2 + " = " + num1 / num2);
    break;

  default:
    console.log("Wrong Operator!");
    
    break;
}
*/

//question 7

/*
var num = Number(window.prompt("Enter Your Number: "))
for(var i =1 ; i <= 10;i++){
    console.log(num + " x " + i + " = " + num*i);
    
}
*/

//question 8
/*
var sum = 0;

for (var i = 2; i <= 10; i++) {
  if (i % 2 == 0) {
    sum = String(sum + i);
  }
}
console.log(sum);
*/


//question 9 
/*
var num = Number(window.prompt("Enter Your Number:"))
var result = 1
for(var i = num; i >= 1; i--){
  result = result * i
}
console.log(result);
*/

//question 10
/*
var n = 1;
while(n * n <= 50){
    n++
}
console.log(n);
*/

//question 11
/*
var num1 = Number(window.prompt("Enter Your First Number:"))
var num2 = Number(window.prompt("Enter Your Second Number:"))

num1 = num1 + num2
num2 = num1 - num2
num1 = num1 - num2
console.log("The Value After Swaping: num1 = " + num1 + " num2 = " + num2);
*/

// question 12
/*
var age = Number(window.prompt("Enter Your Age:"))
var ticket = window.prompt("Do You Have A Ticket? (yes/no): ")

if(age >= 18 || ticket === "yes"){
    console.log("Access granted: true");
}
else{
    console.log("Access granted: false");
}
*/

//question 13
/*
var num1 = Number(window.prompt("Enter Your First Number:"))
var num2 = Number(window.prompt("Enter Your Second Number:"))
var num3 = Number(window.prompt("Enter Your Third Number:"))

if(num1 >= num2 && num1 >= num3){
    console.log(num1 + " Is The Largest Number");
}
else if(num2 >= num1 && num2 >= num3){
    console.log(num2 + " Is The Largest Number");
}
else{
    console.log(num3 + " Is The Largest Number");
}
*/

//question 14
/*
var hoursWorked = Number(window.prompt("Enter The Number Of Hours Worked:"))
var hourlyRate = Number(window.prompt("Enter The Hourly Rate:"))
var overTimeRate = hourlyRate * 1.5

if(hoursWorked > 40){
    var regularPay = 40 * hourlyRate
    var overTimePay = (hoursWorked - 40) * overTimeRate
    var totalPay = regularPay + overTimePay
    console.log("Regular Pay: $" + regularPay)
    console.log("Overtime Pay: $" + overTimePay)
    console.log("Total Pay: $" + totalPay)
}
else {
    var totalPay = hoursWorked * hourlyRate
    console.log("Regular Pay: $" + totalPay)
    console.log("Overtime Pay: $0")
    console.log("Total Pay: $" + totalPay)
}
*/

//question 15
/*
var weight = Number(window.prompt("Enter Your Weight (in kg):"))
var height = Number(window.prompt("Enter Your Height (in meters):"))
var BMI= weight / (height**2)

if(BMI < 18.5){
    console.log("Your BMI is " + BMI.toFixed(2) + ", You Are Underweight.");
}
else if(BMI >= 18.5 && BMI < 24.9){
    console.log("Your BMI is " + BMI.toFixed(2) + ", You Are Normal Weight.");
}
else if(BMI >= 25 && BMI < 29.9){
    console.log("Your BMI is " + BMI.toFixed(2) + ", You Are Overweight.");
}
else{
    console.log("Your BMI is " + BMI.toFixed(2) + ", You Are Obese.");
}
*/

//question 16
/*
var purchaseAmount = Number(window.prompt("Enter The Purchase Amount:"))
var tax = 10 / 100
var discount = 5 / 100
if(purchaseAmount > 100){
    var totalAmount = purchaseAmount + (purchaseAmount * tax) - (purchaseAmount * discount)
    console.log("subtotal: $" + purchaseAmount.toFixed(2) + " Tax: $" + (purchaseAmount * tax).toFixed(2) + " Discount: $" + (purchaseAmount * discount).toFixed(2) + " Total Amount: $" + totalAmount.toFixed(2))
}
else {
  console.log("subtotal: $" + purchaseAmount.toFixed(2) + " Tax: $" + (purchaseAmount * tax).toFixed(2) + " Discount: $0 Total Amount: $" + (purchaseAmount + (purchaseAmount * tax)).toFixed(2))
}
*/

//question 17
/*
var operation = window.prompt("Choose An Operation (1:Balance, 2:Deposit, 3:Withdraw): ")
var curentBalance = 500
switch (operation) {
  case "1":
    console.log("Your Balance Is: $" + curentBalance);
    break;
  case "2":
    var amount = window.prompt("Enter The Amount: ")
    curentBalance += Number(amount);
    console.log("Deposited Amount: $" + amount);
    console.log("Your New Balance After Deposit Is: $" + curentBalance);
    break;
  case "3":
    var amount = window.prompt("Enter The Amount: ")
    if (Number(amount) > curentBalance) {
      console.log("Insufficient Funds! Your Balance Is: $" + curentBalance);
    } else {
      curentBalance -= Number(amount);
      console.log("Withdrawn Amount: $" + amount);
      console.log("Your New Balance After Withdrawal Is: $" + curentBalance);
    }
    break;
}
*/

//question 18
/*
for(var i = 1; i <= 100; i++){
    if(i % 3 == 0 && i % 5 == 0){
        console.log("FizzBuzz");
    }
    else if(i % 3 == 0){
        console.log("Fizz");
    }
    else if(i % 5 == 0){
        console.log("Buzz");
    }
    else{
        console.log(i);
    }
}
*/

//question 19
/*
var rows = Number(window.prompt("Enter The Number Of Rows:"))
for(var i = 1; i <= rows; i++){
    var line = ""
    for(var j = 1; j <= i; j++){
        line += "*"
    }
    console.log(line);
  }
    */

  // question 20

/*
  var num = window.prompt("Enter A Number:")
  var sum = 0
  for(var i = 0; i < num.length; i++){
    sum += Number(num[i])
  }
  console.log("The Sum Of The Digits Is: " + sum);
  */
