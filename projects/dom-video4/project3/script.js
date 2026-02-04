var btn = document.querySelector('button')
var body = document.querySelector('body')

btn.addEventListener('click',function(){
    var x = Math.random()*100
    var y = Math.random()*100
    var rot = Math.random()*360
    var img = document.createElement('img')
    img.setAttribute('src','https://images.unsplash.com/photo-1617058848582-5d852ad5be2a?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')
    img.style.position='absolute'
    img.style.height='300px'
    img.style.left=x+'%'
    img.style.top=y+'%'
    img.style.rotate = rot +'deg'
    body.appendChild(img)
})
