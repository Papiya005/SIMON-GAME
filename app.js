let gameSeq=[];
let userSeq=[];
let btns=['yellow','red','purple','green'];
let level=0;
let started =false;
let h2=document.querySelector('h2');
document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game is started");
        started=true;
 levelup();
    }
    
    
});

//add and remove the backlground color of the btn means flash class
function gameFlash(btn){
   btn.classList.add('flash');
   setTimeout(function(){
    btn.classList.remove('flash');
   
   },250);
  }
//userflash
function userFlash(btn){
   btn.classList.add('userFlash');
   setTimeout(function(){
    btn.classList.remove('userFlash');
   
   },250);
  }

  //write the function inside here

function levelup(){
    userSeq=[];
    level++;
 h2.innerText=`level ${level}`;
 let randomIndx=Math.floor(Math.random()*4);
 let randomColor=btns[randomIndx];
 let randBtn=document.querySelector(`.${randomColor}`);
 console.log(randBtn);
 console.log(randomColor);
 console.log(randomIndx);

 gameSeq.push(randomColor);
 console.log(gameSeq);
 //random choose the button
 gameFlash(randBtn);
   
}

//check btn or function
function checkbtn(idx){
    // console.log("current level:",level);
    // let idx=level-1;
    if(userSeq[idx]=== gameSeq[idx]){
        if(userSeq.length== gameSeq.length){
          setTimeout(levelup,1000);
        }
    }
    else{
        h2.innerHTML=`Game Over!Your Score Was <b>${level}</b> <br> Press any key to start`;
       document.querySelector('body').style.backgroundColor="red";
        setTimeout(function(){
document.querySelector('body').style.backgroundColor="white";
        },150);

        reset();
    }
}
function btnPress(){
//    console.log(this); 
   let btn=this;
  userFlash(btn);
  userColor=btn.getAttribute('id');
  console.log(userColor);
  userSeq.push(userColor);// although user are added color which is same as previous color the game has shown so check it that why we have a check function where we can generate our new function ok
  checkbtn(userSeq.length-1);

}
 let btnsall=document.querySelectorAll('.btn');
 for( let btn of btnsall){
   btn.addEventListener('click',btnPress);
 }

 //reset
 function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
 }

  