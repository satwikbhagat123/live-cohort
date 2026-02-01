let arr = [
  {
    team: 'csk',
    primary:'yellow',
    secondary:'green'
  },
  {
    team: 'rcb',
    primary:'red',
    secondary:'black'
  },
  {
    team: 'mi',
    primary:'blue',
    secondary:'gold'
  },
  {
    team: 'kkr',
    primary:'purple',
    secondary:'gold'
  },
  {
    team: 'srh',
    primary:'orange',
    secondary:'black'
  }]


  var btn = document.querySelector('button')
  var h1 = document.querySelector('h1')

  btn.addEventListener('click', function() {
    var num = Math.floor(Math.random()*arr.length)
      var winner = arr[num]
      h1.innerHTML = winner.team
      h1.style.backgroundColor = winner.primary
      h1.style.color = winner.secondary
  })
   

