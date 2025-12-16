const board = document.querySelector(".board");
const blockWidth = 50;
const blockHeight = 50;

let cols = Math.floor(board.clientWidth / blockWidth);
let rows = Math.floor(board.clientHeight / blockHeight);

let blocks = [];
let direction = "Right";
let intervalID = null;
let timeIntervalID=null;
let randomRow = null;
let randomColumn = null;
let highScore = document.getElementById("hscr");
highScore.innerText = JSON.parse(localStorage.getItem("HS"));
let time=`00:00`

let snake = [
  {
    x: 0,
    y: 3,
  },
];

//BACKGROUND MUSIC
function playBackgroundMusic(){
  document.getElementById("bg").currentTime= 0
  document.getElementById("bg").play();
    document.getElementById("bg").volume = "0.2";
}

document.getElementById('start-game').addEventListener(
  "click",
  () => {
    playBackgroundMusic()
    startGame()
    generateFood()
  },{once:true});

//GRID CREATION
for (let i = 0; i < rows; i++) {
  for (let j = 0; j < cols; j++) {
    const block = document.createElement("div");
    block.classList.add("box");
    board.appendChild(block);
    blocks[`${i}-${j}`] = block;
  }
}

function drawSnake() {
  snake.forEach((segment) => {
    let seg = blocks[`${segment.x}-${segment.y}`];
    if (seg != undefined) seg.classList.add("fill");
  });
}

function startTime(){
 timeIntervalID=setInterval(()=>{
 let [m,s]=time.split(":").map(Number)
  if(s==59){
    m+=1
    s=0
  }
  else{
    s++
  }
  if(s<=9){
    time=`0${m}:0${s}`
  }
  else{
    time=`0${m}:${s}`
  }
  document.getElementById('time').innerText=time
 },1000)

}
function resetTimer(){
  time=`00:00`
}
function playFoodSound() {
  let foodAudio = new Audio("food.mp3");
  foodAudio.currentTime = 0;
  foodAudio.play();
}

function playGameOverSound() {
  const audio = new Audio("game-over.mp3");
  audio.play();
  document.getElementById("bg").pause();
}

function showFinalScore(){
  document.getElementById('final-score').innerText = document.getElementById('scr').innerText
  document.getElementById('final-high-score').innerText = document.getElementById('hscr').innerText
}

function showBanner() {
  document.querySelector(".overlay").style.display = "flex";
  document.querySelector(".dark-background").style.display = "initial";
  showFinalScore()
}

function hideBanner(){
    document.querySelector(".overlay").style.display = "none";
  document.querySelector(".dark-background").style.display = "none";
}

function resetGridLayout(){
  document.querySelectorAll('.box').forEach(segment=>{
    segment.classList.remove("fill","food-color")
  })
}

document.getElementById('restart').addEventListener("click",()=>{
  document.getElementById("scr").innerHTML = 0;
  clearInterval(intervalID);
  intervalID = null;
  hideBanner()
  resetGridLayout();
  resetTimer();
  let head={x:4,y:6}
  snake.unshift(head);
  snake.pop();
  direction="Right"
  randomColumn=randomRow=null
  drawSnake();
  startGame();
  generateFood();
  playBackgroundMusic();

})

function startGame(){
  startTime()
  intervalID = setInterval(() => {
    let head = null;
    if (direction == "Left") head = { x: snake[0].x, y: snake[0].y - 1 };
    if (direction == "Right") head = { x: snake[0].x, y: snake[0].y + 1 };
    if (direction == "Up") head = { x: snake[0].x - 1, y: snake[0].y };
    if (direction == "Down") head = { x: snake[0].x + 1, y: snake[0].y };
    snake.forEach((segment) => {
      let seg = blocks[`${segment.x}-${segment.y}`];
     if(seg != undefined) seg.classList.remove("fill");
    });
    
    //FOOD consume
    if (head.x == randomRow && head.y == randomColumn) {
      document.getElementById("scr").innerText =
        parseInt(document.getElementById("scr").innerText) + 1;
      playFoodSound();
      blocks[`${randomRow}-${randomColumn}`].classList.remove("food-color");
      snake.unshift(head);
      generateFood();
    }
    //GAME OVER
    if (head.x < 0 || head.y < 0 || head.x >= rows || head.y >= cols) {
      if (
        parseInt(document.getElementById("scr").innerText) >
        JSON.parse(localStorage.getItem("HS"))
      ) {
        localStorage.setItem(
          "HS",
          JSON.stringify(document.getElementById("scr").innerText)
        );
        highScore.innerText = JSON.parse(localStorage.getItem("HS"));
      }
      playGameOverSound();
      showBanner();
      clearInterval(intervalID);
      clearInterval(timeIntervalID);
    }
    snake.unshift(head);
    snake.pop();
    drawSnake();

  }, 200);
}

addEventListener("keydown", (e) => {
  let str = e.key;
  if (e.key.includes("Arrow")) {
    direction = str.substring(str.indexOf("w") + 1);
  }
});

function generateFood() {
  randomRow = Math.floor(Math.random() * (rows - 0 + 1));
  randomColumn = Math.floor(Math.random() * (cols - 0 + 1));
  if (randomRow < rows && randomColumn < cols) {
    blocks[`${randomRow}-${randomColumn}`].classList.add("food-color");
  } else {
    if(blocks[`${3}-${4}`] != undefined) blocks[`${3}-${4}`].classList.add("food-color");
    randomRow = 3;
    randomColumn = 4;
  }
}


