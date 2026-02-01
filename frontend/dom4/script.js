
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
var img = document.createElement('img')
img.setAttribute('src','https://images.unsplash.com/photo-1617058848582-5d852ad5be2a?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')
img.style.height='600px'

document.body.appendChild(img)