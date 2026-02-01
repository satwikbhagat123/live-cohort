var btn = document.querySelector('button')
var h5 = document.querySelector('h5')

var flag = 0
btn.addEventListener('click',function(){
    if (flag == 0){
    h5.innerHTML = 'Request pending...'
    h5.style.color = 'gold'
    btn.innerHTML = 'adding...'
    setTimeout(function(){
    h5.innerHTML='friends'
    h5.style.color='green'
    btn.innerHTML = 'remove friend'
    console.log('friendship done');
    flag = 1
    },3000)
}else{
     h5.innerHTML = 'stranger'
    h5.style.color = 'red'
    btn.innerHTML = 'add friend'
    flag = 0
}
});
