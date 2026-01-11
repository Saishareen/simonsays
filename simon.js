let gameSeq = [];
let userSeq = [];
let btns = ["yellow","red","green","purple"];
let started = false;
let level=0;
let h3 = document.querySelector("h3");
document.addEventListener("keypress", function(){
    if(started==false){
        started=true;
        console.log("game started");
        levelUp();
    }
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}
function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}

function levelUp(){
    userSeq=[];
    level++;
    h3.innerText = `level ${level}`;
    let ranIndx = Math.floor(Math.random()*btns.length);
    let ranColor = btns[ranIndx];
    let randBtn  = document.querySelector(`.${ranColor}`);
    // console.log(ranIndx);
    // console.log(ranColor);
    // console.log(randBtn);
    gameSeq.push(ranColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}

function checkAns(idx){
    if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length===gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }else{
        h3.innerHTML= `Game Over Your score was <b>${level}</b> <br>press any key to start`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150);
        reset();
    } 
}

function btnPress(){
    let btn = this;
    userFlash(btn);
    userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started=false;
    userSeq=[];
    gameSeq=[];
    level=0;
}