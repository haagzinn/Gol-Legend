let score = 0;
let clicks = 0;
let power = 1;
let level = 1;

let costs = [15, 40, 80, 150, 300];
let gains = [1, 2, 4, 8, 15];

function update(){

  document.getElementById("score").innerText = score;
  document.getElementById("clicks").innerText = clicks;
  document.getElementById("power").innerText = power;
  document.getElementById("level").innerText = level;

  for(let i=0;i<5;i++){
    document.getElementById("c"+i).innerText = costs[i];
  }

  if(level >= 10){
    document.getElementById("msg").innerText =
    "VOCÊ SE TORNOU O MELHOR DA HISTÓRIA";
  }
}

document.querySelector(".player-container").addEventListener("click", ()=>{

  if(level >= 10) return;

  clicks++;
  score += power;

  floatText("+" + power);

  update();
});

function buy(i){

  if(level >= 10) return;

  if(score < costs[i]) return;

  score -= costs[i];

  power += gains[i];

  level++;

  costs[i] = Math.floor(costs[i] * 1.55);

  update();
}

function floatText(text){

  let el = document.getElementById("float");

  el.innerText = text;

  el.style.left =
  (150 + Math.random()*150) + "px";

  el.style.top =
  (200 + Math.random()*150) + "px";

  el.style.opacity = 1;

  setTimeout(()=>{
    el.style.opacity = 0;
  },400);
}

update();