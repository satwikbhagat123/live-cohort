  console.log('hello 1');
  console.log('hello 2');
  console.log('hello 3');
  //hello1 hello2 hello3


  //?? setTimeout()
  console.log('hello 4');
setTimeout(function(){
      console.log('hello 5');
},3000)  
console.log('hello 6');
  //hello4 hello6 hello5

//? setInterval() controlled way me chalega 

setInterval(function(){
    console.log('hello');
},1000)
//hello hello hello ... har 1 second me chalega

//agar hame isse rokna h kyuki yeh toh chalta hi jayega toh hmm clearInterval ka use karenge 

var i = 0
var print = setInterval(function(){
    console.log('hello',i++);
},100)

setTimeout(()=>{
  clearInterval(print)
},3000)
//hello 3 seconds ke baad ruk jayega