// dom  -document object model 
// frontend ki javascipt

// 4 pillars of DOM 

// 1) selection of Element
// 2) changing HTML
// 3) changing css
// 4)  event listener

// // 1) selection of Element
// var h1 = document.querySelector('h1')
//   console.log(h1);

//   // 2) changing HTML
//   var h1 =document.querySelector('h1')
//   h1.innerHTML ='vartaman aakon ka dkon hai'


//   var h1 = document.querySelector('h1').innerHTML = 'jo man me h woh likh doh'

//   // 3) changing css
//     var h1 = document.querySelector('h1')
//     h1.innerHTML = 'css change kr rhe hai'
//     h1.style.color = 'red'
//     h1.style.backgroundColor = 'yellow'
//     h1.style.border = '2px solid black'
//     h1.style.textAlign = 'center'
//     h1.style.padding = '10px'

//     // 4)  event listener
//     // var h1 = document.querySelector('h1')
//     // h1.addEventListener('click',function(){
//     //       console.log('hey guyss');
//     // })


//     var h1 = document.querySelector('h1')
//     h1.addEventListener('click',function(){
//           console.log('clicked on h1');
//     })


// var button = document.querySelector('button')
// var box = document.querySelector('#box')

// function changeBox(){
//       console.log('function running...');
//       box.style.backgroundColor = 'orange'
// }
// button.addEventListener('click',changeBox)

var check = 0

var btn = document.querySelector('button')
var h5 = document.querySelector('h5')

btn.addEventListener('click',function(){
    if(check == 0){
    h5.innerHTML='friends'
    h5.style.color='green'
    btn.innerHTML = 'remove friend'
      console.log('friendship done');
      check = 1
}else{
    h5.innerHTML = 'stranger'
    h5.style.color = 'red'
    btn.innerHTML = 'add friend'
    console.log('friendship tut gyi');
    check = 0

}
})