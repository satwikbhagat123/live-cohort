 html:-
            <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div id="box">

    </div>
</body>
</html>

css:-
        *{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    color: #fff;
}
html,body{
    height: 100%;
    width: 100%;
}

body{
    background-color: #111;
}

/* #box{
    /* height: 200px; */
    /* width: 200px; */
    /* background-color: salmon; */ /* we can write color or we can also make it gradient also as given below*/
    
    /* background: linear-gradient(orange,white,green); */ /* by writing this line the colors are comming from top to bottom but if we want to change the direction of color then we can give direction to the color as given below */

    /* background: linear-gradient(to right, orange,white,green);*/ /*the color will come from right to left */
    
    /* background: linear-gradient(to right bottom, orange,white,green);*/ /*the color will come from right top to bottom as u can see in output */
    
    /* background: radial-gradient(red ,blue);*/  /*the color will spread in circular form */

    /* background-image: url(https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bW9kZWx8ZW58MHx8MHx8fDA%3D);
    background-size: cover; */
    /* background-position: center;*/ /* by writting centre we will see the centre part of the image and similarly top will be top part of the image and bottom will be bottom of the image */
/* }  */

# position absolute

html :-
            <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div id="car1"> </div>
    <div id="car2"> </div>
    <div id="car3"> </div>
</body>
</html>


css :- 
        *{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    color: #fff;
}
html,body{
    height: 100%;
    width: 100%;
}

body{
    background-color: #111;
}

#car1{
    height: 150px;
    width: 150px;
    background-color: crimson;
     position: absolute;   /*  isme position absolute dete hi car1 upper aa jayegi aur car2 jo hain car1 ke niche chali jayegi isliye hame ab car 2 nahi dikhegi kyuki car1 uske upper aa gayi hai lekin car1 ab pure screen me kahi bhi ghum sakti hain and screen pe ghumane ke liye hamre pass property hoti hain top left right bottom yeh use krke ham inhe kahi bhi move kar sakte hain jaise ki niche wali line me use kiya hua hai  */
    top: 50%;
    left: 50%;
}
#car2{
    height: 150px;
    width: 150px;
    background-color: lightseagreen;
     position: absolute;  /*  same hi hoga jaise upper samjhaya tha  */
     top: 40%;
     left: 40%;
}
#car3{
    height: 150px;
    width: 150px;
    background-color: lightblue;
    position: absolute;  /*  same hi hoga jaise upper samjhaya tha  aur jo car sabse last me upper jayegi woh hamesa sabse upper rahegi*/
    top: 30%;
    left: 30%;
}

# z-index
    agar ham chahte hain ki car1 sabse upper aa jaye toh ham z-index property use karenge jitna jiska z-index jyada hoga utna woh upper uske top par hoga  

    html :-
            <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div id="car1"> </div>
    <div id="car2"> </div>
    <div id="car3"> </div>
</body>
</html>

css:-
        *{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    color: #fff;
}
html,body{
    height: 100%;
    width: 100%;
}

body{
    background-color: #111;
}

#car1{
    height: 150px;
    width: 150px;
    background-color: crimson;
     position: absolute;   /*  isme position absolute dete hi car1 upper aa jayegi aur car2 jo hain car1 ke niche chali jayegi isliye hame ab car 2 nahi dikhegi kyuki car1 uske upper aa gayi hai lekin car1 ab pure screen me kahi bhi ghum sakti hain and screen pe ghumane ke liye hamre pass property hoti hain top left right bottom yeh use krke ham inhe kahi bhi move kar sakte hain jaise ki niche wali line me use kiya hua hai  */
    top: 50%;
    left: 50%;
     z-index: 9;    /*  agar ham chahte hain ki car1 sabse upper aa jaye toh ham z-index property use karenge jitna jiska z-index jyada hoga utna woh upper uske top par hoga  *\ */
}
#car2{
    height: 150px;
    width: 150px;
    background-color: lightseagreen;
     position: absolute;  /*  same hi hoga jaise upper samjhaya tha  */
     top: 40%;
     left: 40%;
}
#car3{
    height: 150px;
    width: 150px;
    background-color: lightblue;
    position: absolute;  /*  same hi hoga jaise upper samjhaya tha  aur jo car sabse last me upper jayegi woh hamesa sabse upper rahegi*/
    top: 30%;
    left: 30%;
}


# transform translate
 box ko exact center me lane ke liye use krte hai

html:-
        <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div id="box"> </div>
</body>
</html>

css:-
        *{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    color: #fff;
}
html,body{
    height: 100%;
    width: 100%;
}

body{
    background-color: #111;
}

#box{
    height: 150px;
    width: 150px;
    background-color: crimson;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%,-50%);
}


# position relative

html:-
        <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div id="parent">
        <div id="child"></div>    
    </div>
</body>
</html>

css:-
        *{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    color: #fff;
}
html,body{
    height: 100%;
    width: 100%;
}

body{
    background-color: #111;
}

#parent{
    height: 200px;
    width: 200px;
    background-color: crimson;
    position: relative;
}

#child{
    height: 100px;
    width: 100px;
    background-color: lightseagreen;
     position: absolute;      /*   isme jo hain child apne parent ke left se 50% me nahi jayega yeh puri screen ke left ke 50% me chala jayega aur agar hame isse parent ke left ke 50% me travel karna hain toh hame position relative dena padega parent ko  */
    left: 50%;                  
}

# display flex
html:-
        <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div id="parent">
        <div id="child1"></div>    
        <div id="child2"></div>    
        <div id="child3"></div>    
    </div>
</body>
</html>

css:-
        *{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    color: #fff;
}
html,body{
    height: 100%;
    width: 100%;
}

body{
    background-color: #111;
}

#parent{
    height: 100%;
    width: 100%;
    background-color: rgb(3, 3, 66);
    display: flex;                  /*   flex use krne se jo box hmare horizontal me aa rhe the woh sb ab vertical me aa jayenge lekin hmae parent ko hi display flex dena hoga tabhi kaam karega */
}

#child1 {
    height: 200px;
    width: 200px;
    background-color: crimson;
}

#child2 {
    height: 200px;
    width: 200px;
    background-color: lightseagreen;
}

#child3 {
    height: 200px;
    width: 200px;
    background-color: lightblue;
}

# align-itmes: center:-
yeh column wise center me le aata hain

html:-
        <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div id="parent">
        <div id="child1"></div>    
        <div id="child2"></div>    
        <div id="child3"></div>    
    </div>
</body>
</html>

css:-
        *{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    color: #fff;
}
html,body{
    height: 100%;
    width: 100%;
}

body{
    background-color: #111;
}

#parent{
    height: 100%;
    width: 100%;
    background-color: rgb(3, 3, 66);
    display: flex;       /*   flex use krne se jo box hmare horizontal me aa rhe the woh sb ab vertical me aa jayenge  */
   /*  align-items: center; */       /*          yeh column wise center me le aata hain */
    align-items: flex-end;        /*          yeh column ke end me le aata hain */
}

#child1 {
    height: 200px;
    width: 200px;
    background-color: crimson;
}

#child2 {
    height: 200px;
    width: 200px;
    background-color: lightseagreen;
}

#child3 {
    height: 200px;
    width: 200px;
    background-color: lightblue;
}

# justify content :-
html:-
        <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div id="parent">
        <div id="child1"></div>    
        <div id="child2"></div>    
        <div id="child3"></div>    
    </div>
</body>
</html>
css:-
*{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    color: #fff;
}
html,body{
    height: 100%;
    width: 100%;
}

body{
    background-color: #111;
}

#parent{
    height: 100%;
    width: 100%;
    background-color: rgb(3, 3, 66);
    display: flex;       /*   flex use krne se jo box hmare horizontal me aa rhe the woh sb ab vertical me aa jayenge  */
   /*  align-items: flex-end; */        /*          yeh column ke end me le aata hain */
    align-items: center;          /*          yeh column wise center me le aata hain */
    justify-content: center;    /*       yeh row wise center me aa jayega  */
    /* justify-content: space-between; */   /*   space inke bich me aa jayegi */
    justify-content: space-around;   /*   space inke around me aa jayegi mtlb starting aur end ke bhi bich me space create ho jayegi*/
}

#child1 {
    height: 200px;
    width: 200px;
    background-color: crimson;
}

#child2 {
    height: 200px;
    width: 200px;
    background-color: lightseagreen;
}

#child3 {
    height: 200px;
    width: 200px;
    background-color: lightblue;
}

# flex direction:-

html:-
        <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div id="parent">
        <div id="child1"></div>    
        <div id="child2"></div>    
        <div id="child3"></div>    
    </div>
</body>
</html>

css:-
        *{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    color: #fff;
}
html,body{
    height: 100%;
    width: 100%;
}

body{
    background-color: #111;
}

#parent{
    height: 100%;
    width: 100%;
    background-color: rgb(3, 3, 66);
    display: flex;       /*   flex use krne se jo box hmare horizontal me aa rhe the woh sb ab vertical me aa jayenge  */
     flex-direction: column;   /*  yeh row ko column me turn kr deta h  */
    align-items: center;          /*          yeh column wise center me le aata hain */
    justify-content: center;   
}

#child1 {
    height: 200px;
    width: 200px;
    background-color: crimson;
}

#child2 {
    height: 200px;
    width: 200px;
    background-color: lightseagreen;
}

#child3 {
    height: 200px;
    width: 200px;
    background-color: lightblue;
}

# flex wrap:-
html:-
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div id="parent">
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
    </div>
</body
</html>

css:-
        *{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    color: #fff;
}
html,body{
    height: 100%;
    width: 100%;
}

body{
    background-color: #111;
}

#parent{
    height: 100%;
    width: 100%;
    background-color: rgb(2, 62, 82);
     display: flex;  /*     isme jitna hmm child ko badhayenge utna hi div ka size woh chota hota jayega toh agar hame size chota nhi krna h toh ya toh hmm usse niche la sakte hain ya toh phir ham usse slide krke la sakte hai */
    gap: 20px;
     flex-wrap: wrap;   /*      isse size child ka same hi rahega lekin baki ke next line me aa jayenge  */
}

.child{
    height: 120px;
    width: 120px;
    background-color: crimson;
    border: 3px  solid white;
}

# flex nowrap :-
html:-
        <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div id="parent">
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
        <div class="child"></div>    
    </div>
</body
</html>

css:-
        *{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    color: #fff;
}
html,body{
    height: 100%;
    width: 100%;
}

body{
    background-color: #111;
}

#parent{
    height: 100%;
    width: 100%;
    background-color: rgb(2, 62, 82);
     display: flex;  /*     isme jitna hmm child ko badhayenge utna hi div ka size woh chota hota jayega toh agar hame size chota nhi krna h toh ya toh hmm usse niche la sakte hain ya toh phir ham usse slide krke la sakte hai */
    gap: 20px;
     flex-wrap: nowrap;   /*     isse kuch bhi change nhi hoga lekin hmm agar child me  flex-shrink: 0; lagayenge toh woh slider bnn jayega   */
}

.child{
    flex-shrink: 0;
    height: 120px;
    width: 120px;
    background-color: crimson;
    border: 3px  solid white;
}

# bg image
html:-
        <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div id="bg"></div>
</body
</html>

css:-
*{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    color: #fff;
}
html,body{
    height: 100%;
    width: 100%;
}

body{
    background-color: #111;
}

#bg{
    height: 100%;
    width: 100%;
    background-image: url(https://images.unsplash.com/photo-1743093032165-085be78f7278?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0Mnx8fGVufDB8fHx8fA%3D%3D);
    background-repeat: no-repeat;              /*     isse image repeat nhi hogi   */
    background-size: cover;     /*      yeh image ko width wise cover krta hain mtlb ki width wise image aache se arrange ho jayegi  */
      /* background-size: contain;   */   /*         yeh image ko height wise cover krta hain mtlb ki height wise image aache se arrange ho jayegi  */
     background-position: 0% 30%;   /*     isse image aage piche kar sakte hain pehle value x axis me travel krne ke ,liye hoti hain aur dusri y axis me travel krne ke liye hoti hain  */
}