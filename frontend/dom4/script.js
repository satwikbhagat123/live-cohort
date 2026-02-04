
// // Get Attribute Example
// var h = document.querySelector('h1')
// var id = h.getAttribute('id')
// console.log(id);

// // Set Attribute Example
// var h = document.querySelector('h1')
// h.setAttribute('id','heroine')
// h.setAttribute('class','katrina')

// // Remove Attribute Example
// var h = document.querySelector('h1')
// h.removeAttribute('class')
// h.removeAttribute('id')

// // Check Attribute Example
// var h = document.querySelector('h1')
// var hasId = h.hasAttribute('id')
// console.log(hasId); // true or false

// Toggle Attribute Example
// var h = document.querySelector('h1')
// h.toggleAttribute('hidden') // yeh h1 ko hide kar dega agar visible hai aur show kar dega agar hidden hai

// // Image src attribute example
// var img = document.querySelector('img')
//   console.log(img.getAttribute('src'));

//   // Change the image src attribute
// var img = document.querySelector('img')
// img.setAttribute('src','https://images.unsplash.com/photo-1528788720080-7da894708603?q=80&w=408&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')


// // Image swap on button click
// var img1 = document.querySelector('#img1')
// var img2 = document.querySelector('#img2')
// var btn = document.querySelector('button')

// btn.addEventListener('click',function(){
//   var img1Src =img1.getAttribute('src')
//   var img2Src =img2.getAttribute('src')

//   img1.setAttribute('src',img2Src)
//   img2.setAttribute('src',img1Src)
// })

//creating an element
// var img = document.createElement('img')
// img.setAttribute('src','https://images.unsplash.com/photo-1617058848582-5d852ad5be2a?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')
// img.style.height='600px'

// document.body.appendChild(img)

// //create multiple images on button click
// var btn = document.querySelector('button')
// var body = document.querySelector('body')

// btn.addEventListener('click',function(){
//     var x = Math.random()*100
//     var y = Math.random()*100
//     var rot = Math.random()*360
//     var img = document.createElement('img')
//     img.setAttribute('src','https://images.unsplash.com/photo-1617058848582-5d852ad5be2a?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')
//     img.style.position='absolute'
//     img.style.height='300px'
//     img.style.left=x+'%'
//     img.style.top=y+'%'
//     img.style.rotate = rot +'deg'
//     body.appendChild(img)
// })


// Double Click Event Example
// var box = document.querySelector('#box')

// box.addEventListener('dblclick',function(){
//       console.log('event performed');// box pe double click krne pe event perfom hoga 
// })

// // Mouse Enter Event Example
// var box = document.querySelector('#box')

// box.addEventListener('mouseenter',function(){
//       console.log('event performed');// box pe mouse enter krne pe event perfom hoga
// })

// // Mouse Leave Event Example
// var box = document.querySelector('#box')

// box.addEventListener('mouseleave',function(){
//       console.log('event performed');// box pe mouse leave krne pe event perfom hoga
// })

// // Mouse Move Event Example
// var box = document.querySelector('#box')

// box.addEventListener('mousemove',function(){
//       console.log('event performed');// box pe mouse move krne pe event perfom hoga
// })

// // Key Press Event Example
// var box = document.querySelector('#box')

// box.addEventListener('keypress',function(dets){
//       console.log(dets);// box pe key press krne pe event perfom hoga aur dets me key ki puri information milegi
// })

// //wheel Event Example
// var box = document.querySelector('#box') 
// document.addEventListener('wheel',function(dets){
//     console.log(dets);// box pe wheel scroll krne pe event perfom hoga aur dets me wheel ki puri information milegi
// })

// Key Down Event Example
// var box = document.querySelector('#box') 
// document.addEventListener('keydown',function(dets){
//     console.log(dets);// document pe koi bhi key press krne pe event perfom hoga aur dets me key ki puri information milegi
// })


// Key Up Event Example
// var box = document.querySelector('#box') 
// document.addEventListener('keyup',function(dets){
//     console.log(dets);// document pe koi bhi key press krne pe event perfom hoga aur dets me key ki puri information milegi
// })


// var box = document.querySelector('#box') 
// document.addEventListener('scroll',function(dets){
//     console.log(dets);// document pe scroll krne pe event perfom hoga aur dets me scroll ki puri information milegi
// })