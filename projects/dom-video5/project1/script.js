var arr3 = [
    {
        username : 'katrina',
        age:65,
        married:false,
        istatus:'stranger',
        image:'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    
    },
    {
        username : 'disha patani',
        age:58,
        married:true,
        istatus:'stranger',
        image:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    
    },
    {
        username:'moni roy',
        age:40,
        married:false,
        istatus:'stranger',
        image:'https://images.unsplash.com/photo-1562572159-4efc207f5aff?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    
    },
    {
        username:'neha jehtwani',
        age:70,
        married:false,
        istatus:'stranger',
        image:'https://images.unsplash.com/photo-1516726817505-f5ed825624d8?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    
    }
]

var main = document.querySelector('#main')

function heroFunction(){

var sum = ''
arr3.forEach(function(elem,idx){
    sum += `
    <div class="card">
        <img src="${elem.image}" alt="">
        <h1>${elem.username}</h1>
        <h5>${elem.age}</h5>
        <h4>married : ${elem.married}</h4>
        <h5>${elem.istatus}</h5>
        <button id=${idx}>add friend</button>
    </div>`
})

main.innerHTML = sum

}

heroFunction()
main.addEventListener('click',function(dets){
      var gold = arr3[dets.target.id]
gold.istatus = 'friend'
heroFunction()
})