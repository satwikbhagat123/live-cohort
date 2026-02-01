//! js data types
// Primitive data types: 
// number(10,10.5,10.5555) range of numbers is 2^53-1
// string('hello','a', " "),
//  boolean(true, false)
//  undefined
//  null
//  symbol
//  Bigint


//  Reference data types:
//  object
//  array
//  function


// var a = 'sarthak'
// var b = 'sharma'

//     console.log(a+b); //sarthaksharma
//     console.log(a +' '+ b); //sarthak sharma



// var num1 = prompt('enter first number')
// var num2 = prompt('enter second number')
//     console.log(num1 + num2); // 12 (if num1=1 and num2=2) output ahsa isliye aaya kyuki prompt jo h value ko string ke form me store krta h toh jbb hmm add krte h toh woh concatenate kr deta h dono strings ko mtlb sath me jod deta hjaise 1+2=12 hojata h isko thk krne ke liye hmmm dono values ko number me convert krna padega uske liye hmmm Number() function ka use kr skte h 

    
// var num1 = Number(prompt('enter first number'))
// var num2 = Number(prompt('enter second number'))
// console.log(num1 + num2); //3 (if num1=1 and num2=2) ab output sahi aayega kyuki hmmm dono values ko number me convert kr diya h


//! undefined
//  var a 
//    console.log(a);//undefined jb hmm koi bhi value nahi dete h kisi variable ko toh by default uski value undefined hoti h


//! null
//     var b = null
//       console.log(b); //null  null ka matlab hota h ki variable me koi value nahi h mtlb intentionally value ko khali choda h

//! Bigint
// var bigIntNum = 1234567890123456789012345678901234567890n
//     console.log(bigIntNum); //1234567890123456789012345678901234567890n  Bigint me hum itne bade numbers ko store kr skte h jinko normal number data type me store nahi kr skte h kyuki normal number data type ka range 2^53-1 tak hota h jbki Bigint me hum isse bhi bade numbers ko store kr skte h bas hmmm number ke end me 'n' lagana hota h taaki js samjh ske ki yeh Bigint data type h


//  var bigIntNum = 1234567890123456789012345678901234567890n
// var bigIntNum2 = 2
//     console.log(bigIntNum + bigIntNum2); //typeerror  Bigint aur normal number data type ko hum ek sath add, subtract, multiply ya divide nahi kr skte h jbki hum dono ko alag alag use kr skte h


//? undefined vs null
// undefined  - variable is declared but not initialized 
// null - nothing - variable is intentionally assigned to null value

//! hoisting
  console.log(a); //undefined  jb hmm kisi variable ko use krte h bina declare kiye toh js us variable ko undefined consider krta h is behaviour ko hoisting kehte h
var a = 10

//! explanation of hoisting
// hoisting me hota kya h pehle js dry run krta h code ko aur jitne bhi variables h unko call stack me le aata h aur bunki value ko undefined kr deta h fir jb actual code run hota h tab jbb variable value assign hoti h tab jbb us variable ki value change hoti h
// jaise upper wale example me hua usne pehle var a = 10 ko toda 
// var a aur
// a = 10 me fir var a ko sabse upper le gya   jaise niche dikhaya h  

// var a      //isme ab yeh undefined stored h value aur niche print krne keh rha h toh undefined print hogi value bss phir baad me value assign hogi a ki 10 aur agar usse phir se hme dekhna h toh a=10 ke niche console.log(a) krna padega tab jbb 10 print hota hua dikhega 
//   console.log(a); //undefined
// a = 10      
//   console.log(a); //10 

 //! conditional statements
// // if , else if , else

    //! if
//     if (condition1) {
//         // code block 1
//     }

//     // example
//     if(10<5){
//           console.log('yes');//yeh condition false h toh yeh code block execute nahi hoga
//     }


    // var a = 10
    // var b = 15
    // if (a.b) {
    //       console.log('hello');
    // }else{
    //       console.log('nacho');//yeh code block execute hoga kyuki upar wali condition false h
    // }



    //  var a = 10
    // var b = 10
    // if (a>b) {
    //       console.log('yes');
    // }else{
    //       console.log('no');//yeh code block execute hoga kyuki upar wali condition false h agar hame compare krna h ki dono equal h toh hmm equal to operator(==) ka use kr skte h jaise niche use kiya h 
    // }



    //  var a = 10
    // var b = 10
    // if (a==b) {
    //       console.log('yes');//yeh code block execute hoga kyuki dono ki value equal h
    // }else{
    //       console.log('no');
    // }




    //   var a = 10
    // var b = 100
    // if (a==b) {
    //       console.log('yes');
    // }else{
    //       console.log('no');//yeh code block execute hoga kyuki dono ki value equal nahi h
    // }


//     //? ask a user his age and check if he is adult or not
//     var age = Number(prompt('enter your age'))
//       if(age>=18){
//           console.log('you can go to oyo rooms');
//       }else{
//           console.log('ghar jake pogo dekhle');
//       }

// //? ask a user his age and check his age is in between 18+ and less than 60 
//     var age = Number(prompt('enter your age'))
// if (age>=18 && age<60){ 
//     console.log('you can vote');
// }else{
//     console.log('you cannot vote');
// }


// var marks = Number(prompt('enter your marks'))
// if (marks>90){
//     console.log('grade A+');
// }else if(marks>80){
//     console.log('grade B+');
// }else if(marks>70){
//       console.log('grade C+');
// }else if(marks>60){
//       console.log('grade D+');
// }else if(marks>50){
//       console.log('grade E+');
// }else{
//       console.log('failed');
// }



//! binary operators 

// true -1 
// false - 0
// //! and oprerators
// && *

// 0 0 == 0
// 0 1 == 0
// 1 0 == 0
// 1 1 == 1


// //! or operators
// || +

// 0 0 == 0
// 0 1 == 1
// 1 0 == 1
// 1 1 == 1


// var age = 30
//  if(age>18 && age<60){
//         console.log('you can vote');
//  }else{
//         console.log('you cannot vote');
//  }

// // isme koi sa bhi ek condition true hogi toh chal jayega loop joki glt h isliye hmmm and operator ka use krte h jisme dono conditions true honi chahiye tabhi loop chalega jaise upper wale example me kiya h
// var age = 30
//  if(age>18 || age<60){
//         console.log('you can vote');
//  }else{
//         console.log('you cannot vote');
//  }

//! pre incerement and post incerement
// var a = 10
//     console.log(++a); //11  pre incerement me pehle value ko increment krta h fir use krta h
// console.log(a); //11

// var b = 10
//     console.log(b++); //10  post incerement me pehle value ko use krta h fir increment krta h
// console.log(b); //11

//! difference between == and ===
// ==  - checks only value
// === - checks value as well as data type
// var a = 10
// var b = 10

// if (a==b){
//     console.log('true'); //true
// }else{
//     console.log('false');
// }


// var a = 10
// var b = '10'

// if (a==b){
//     console.log('true'); //true
// }else{
//     console.log('false');
// }



// var a = 10
// var b = '10'

// if (a===b){
//     console.log('true'); 
// }else{
//     console.log('false');//false
// }


// var a = 10
// var b = '10'
// if (a!=b){
//     console.log('true'); 
// }else{
//     console.log('false');//false
// }

//? ask a user his bikjli ke units and if it is greater than 100 units then calculate onthe basis of 10 ruprees per unit if more than 50 units then calculate on the basis of 8 rupees per unit and if less calculate on 5 rupees per unit 

// var unit = Number(prompt('enter your bikjli ke units'))

// var bill 
// if (unit>=100){
//     bill = unit * 10
// }else if(unit>=50){
//     bill = unit * 8 
// }else{
//     bill = unit * 5
// }
//   console.log(bill);

//! ternary operator
// syntax - condition ? expression1 : expression2
// if condition is true then expression1 is executed otherwise expression2 is executed

var a =  18
var b = 20
a>b?  console.log('hello guys'):  console.log('not hello guys');


var a = 0
while (a<10){
      console.log('a');
      a++
}


//? design ideas ke liye website 

// https://dribbble.com/
// https://www.behance.net/
// https://www.pintrest.com
// https://www.awwwards.com/