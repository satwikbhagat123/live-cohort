
// var arr = ['harsh', 'sarthak', 'ali', 'akarsh','satwik']

// arr.forEach(function(elem,ind){
//       console.log(elem,ind);
// })



// var arr2 = [
//     {
//         name : 'harsh',
//         age : 23,
//         city : 'delhi'
//     },
//     {
//         name : 'sarthak',
//         age : 22,
//         city : 'delhi'
//     },
//     {
//         name : 'ali',
//         age : 21,
//         city : 'delhi'
//     }
// ]

//   console.log(arr2[0]);
//   console.log(arr2[0].name);
//   console.log(arr2[0].age);
//   console.log(arr2[0].city);



var arr3 = [
    {
        username : 'salmon',
        age:65,
        married:false
    
    },
    {
        username : 'sharukh',
        age:58,
        married:true
    },
    {
        username:'sarthak',
        age:40,
        married:false
    },
    {
        username:'narendra modi',
        age:70,
        married:false
    }
]

// arr3.forEach(function(elem){
//       console.log(elem);
// })


// arr3.forEach(function(elem){
//       console.log(elem.username);
// })


// arr3.forEach(function(elem){
//       console.log(elem.age);
// })


// arr3.forEach(function(elem){
//       console.log(elem.married);
// })



var sum =0 

arr3.forEach(function(elem){
    sum=sum+elem.age
})

  console.log(sum);