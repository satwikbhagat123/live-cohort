//!slice() method in javascript

let str = "apple"
let ans = str.slice(0,2)
  console.log(ans);//output: ap


let str2 = "apple"
let ans2 = str2.slice(0,4)
  console.log(ans2);//output: appl

let str3 = `hey my age is ${12+2}`;
console.log(str3);//output: hey my age is 14

let str4 = `hey my age is 12+2`;
console.log(str4);//output: hey my age is 12+2

//!split() method in javascript

let str5 = "hello ji kaise ho"
let ans3 = str5.split('i')
  console.log(ans3);//output: [ 'hello j', ' ka', 'se ho' ]

let str6 = "hello ji kaise ho"
let ans4 = str6.split('ai')
  console.log(ans4);//output: [ 'hello ji k', 'se ho' ]

let str7 = "hello ji kaise ho"
let ans5 = str7.split(' ')
  console.log(ans5);//output: [ 'hello', 'ji', 'kaise', 'ho' ]


//! replace() method in javascript
let str8 = "hello ji kaise ho"
let ans6 = str8.replace('i','y')
    console.log(ans6);//output: hello jy kaise ho

//! replaceAll() method in javascript
let str9 = "hello ji kaise ho"
let ans7 = str9.replaceAll('i','y')
    console.log(ans7);//output:hello jy kayse ho
    

//!includes() method in javascript
let str10 ="hello world"
let ans8 = str10.includes("india")
    console.log(ans8);//output: false

let str11 ="hello world"
let ans9 = str11.includes("hello")
    console.log(ans9);//output: true


//?? conditional operators in javascript 
//types of conditional operators

// 1) if condition

let a =2 ;
if (a>11){
      console.log("hey");
} // output: nothing will be printed because the condition is false



let b =12 ;
if (b>11){
      console.log("hey");
} // output: hey



// 2) if...else condition


let c =2 ;
if (c>11){
      console.log("hey");
}else{
      console.log("hey2");
} // output: hey2



let d =12 ;
if (d>11){
      console.log("hey");
}else{
      console.log("hey2");
} // output: hey


// 3) if...else if...else condition

let e =12 ;
if (e>15){
      console.log("hey");
}else if(e>10){
      console.log("hey2");
}else{
      console.log("hey3");
} // output: hey2


// 4) ternary operator

12>11 ? console.log("hey") : console.log("hello"); // output: hey

10>11 ? console.log("hey") : console.log("hello"); // output: hello

// 5) switch case

switch(value){
    case value:
        //code
        break;
        case value:
            //code
            break;
            default:
                //code
}

switch(3){
    case 1:
          console.log('one');
          break;
    case 2:
          console.log('two');
          break;
    case 3:
          console.log('three');
          break;
    case 4:
          console.log('four');
          break;
    default:
          console.log('no match');
}


switch("harsh"){
    case "hashit":
          console.log("you are harshit");
            break;
    case "harsh":
          console.log("you are harsh");
            break;
    case "shivam":
            console.log("you are shivam");
            break;
    default:
          console.log("no match");
}