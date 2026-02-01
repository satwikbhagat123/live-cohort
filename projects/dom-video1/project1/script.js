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