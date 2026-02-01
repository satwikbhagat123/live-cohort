let arr = ['csk', 'rcb', 'mi', 'kkr', 'srh', 'pbks', 'gt', 'lsg', 'dc', 'rr']

var btn = document.querySelector('button')
var h1 = document.querySelector('h1')

btn.addEventListener('click', function() {
  let num =  Math.floor(Math.random()*arr.length)
  let winner = arr[num]
    h1.innerHTML = winner
})