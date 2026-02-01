var btn = document.querySelector('button')
var percent = document.querySelector('#percent')
var growth = document.querySelector('#growth')

var grow = 0
var started = false

btn.addEventListener('click', function () {

  if (started) return   // prevents multiple clicks
  started = true

  var int = setInterval(function () {
    if (grow >= 100) return
    grow++
    percent.innerHTML = grow + '%'
    growth.style.width = grow + '%'
  }, 50)

  setTimeout(function () {
    clearInterval(int)
    btn.innerHTML = 'Downloaded'
    btn.style.opacity = 0.5
    btn.style.pointerEvents = 'none'
  }, 5000)

})
