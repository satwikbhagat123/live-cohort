var button = document.querySelector('button')
var box = document.querySelector('#box')

function changeBox(){
      console.log('function running...');
      box.style.backgroundColor = 'orange'
}
button.addEventListener('click',changeBox)
