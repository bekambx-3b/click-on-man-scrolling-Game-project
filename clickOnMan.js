const gameTitle=document.querySelector(".gameTitle");
const theResultsDiv=document.querySelector("#theResults");
const gain=document.querySelector("#gain");
const time=document.querySelector("#time");
const man=document.querySelector(".man");
const beginner=document.querySelector("#beginner");
const intermediate=document.querySelector("#intermediate");
const advanced=document.querySelector("#advanced");
const lose=document.querySelector("#lose");
gameTitle.onmouseenter=function(){
    gameTitle.textContent="Enjoy the Game😘🤟"
}
beginner.addEventListener("click",e=>{
    man.style.animationDuration="1.93s";
})
intermediate.addEventListener("click",e=>{
    man.style.animationDuration="1.18s";
})
advanced.addEventListener("click",e=>{
    man.style.animationDuration=".7s";
})

  let count=0;
window.onkeydown=function(e){
    count++;
    if (e.target==man) {
         man.classList.toggle("paused");
        gain.textContent=`You Gain: ${count}🦹‍♂️`
    } else {
lose.textContent=`You Lose: ${count}🦹‍♂️`
    }
}
