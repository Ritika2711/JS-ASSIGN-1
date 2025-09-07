// Q1. Add two numbers //

let a = 4;
let b = 8;
let sum = a+b;
console.log("Ans1");
console.log("   Sum of a+b =", sum);

/******************************************************************************

/*Q2. Find if the conditions  are obeyed or not //
You are given two numbers first as A� and second as B� and Check if both conditions 
 (A<10 & B<10 and A>B) are satisfied or not with the help of operators.*/

 let A = 6;
 let B = 3;
 if (A<10 && B<10 && A>B){
   console.log("Ans2");
    console.log("  Condition is true")
 } else{
   console.log("Ans2");
    console.log("   condition is false")
 }


/**************************************************************************************************** */
 /* Q3 Check the conditions
 You are given two numbers A�and B�. You need to do the following checks:
  1.  if both are divisible by 10 console true.
  2.  if both are not divisible by 10 console false.
  3.  if one of them only is divisible by 10 console true By using operators
 */
let c = 46;
let d = 55;
let result;
if (c%10 == 0 && d%10 ==0){
   result = true;

}
 if (c%10 != 0 && d%10 !=0){
   result = false;
  
}
// else (c%10 == 0 || d%10 ==0);{
else{
   result = true;
 

}
console.log("Ans3");
console.log("  ",result);  


/*************************************************************************************************************************8 */ 

/*Q4. Find the first digit of a 4 digit number */
let N = 8567;
let FirstDigit = N/1000;
let value = Math.floor(FirstDigit);
console.log("Ans4");
console.log("   First digit is =",value );


/*****************************************************************************************************/


// Q5 Find the last digit of a 4 digit number

let Num = 4567;
let lastDigit = Math.floor(Num % 10);
console.log("Ans5");
console.log ("   Last digit is =",lastDigit);


/*****************************************************************************************************/

/* Q6 Find reminder
  You are provided with two numbers A� and B�. where A� as divisor and B� as dividend */

let Divisor = 27;
let Dividend = 4;
let remainder = Divisor % Dividend;
console.log("Ans6");
console.log("   Remainder is =",remainder);

// let Divisor = 27;
// let Dividend = 4;
// let quest = 6
// let remainder = Divisor -  Dividend*quest;
// console.log(remainder);


/*******************************************************************************************************************/


// Q7. Multiply two numbers
let Num1 = 6;
let Num2 = 5;
let Result=(Num1*Num2);
console.log("Ans7");
console.log("   Multipication of two number is ",Result);



/*******************************************************************************************************/

/*Q8 Marks Calculator
 Shyam has got his marks in three subjects as A�, B�, and C�(out of 100).Write a program to
 calculate his total marks and his average. */

 let Marks1 = 89;
 let Marks2 = 76;
 let Marks3 =  96;
 let Sum = (Marks1 + Marks2 + Marks3);
 let Avg = Sum/3;
 console.log("Ans8");
 console.log( "   Tolat sum of marks = ",Sum);
 console.log("   Average is =",Avg)
