let userScore = 0;
let compScore = 0;
const choices = document.querySelectorAll('.choice');
const msg= document.querySelector("#msg");
let userinc=document.querySelector("#user-score");
let compinc=document.querySelector("#comp-score");



// generate computer choice
const genCompChoice = () => {
  // rock ,paper , scissors
  let option = ['rock', 'paper', 'scissor'];
   const randIdx= Math.floor(Math.random()*3);
   return option[randIdx];
};

const drawGame=()=>{
    console.log("game was draw. ")
    msg.innerText="Game draw. play agin"
   msg.style.backgroundColor="blue"
}

const showWinner =(userWin,userchoice,compChoice)=>{
    if(userWin){
        console.log("you win")
        msg.innerText=`you win! ${userchoice} beats ${compChoice}`;
msg.style.backgroundColor = "#4CAF50"; // Green button
        document.body.style.animation = "none"; // Pause main animation
        document.body.style.backgroundColor = "#1d976c"; // Flash Green
        // msg.style.backgroundColor="green";
        userScore++;
        console.log(userScore);
        userinc.innerText=userScore;
     

    }else{
        console.log("you lose")
        msg.innerText=`you lose . ${compChoice} beats ${userchoice}`;
       msg.style.backgroundColor = "#f44336"; // Red button
        document.body.style.animation = "none";
        document.body.style.backgroundColor = "#eb3349"; // Flash Red
        // msg.style.backgroundColor="red";
        compScore++;
        console.log(compScore);
        compinc.innerText=compScore;

    }
}
const playGame = (userchoice) => {
  console.log('user choice= ', userchoice);
  // geneerated comouter choice
  const compChoice=genCompChoice();
  console.log("computer choice= ",compChoice)

  if(userchoice===compChoice){
    //Draw GAme
    drawGame();
  }
  else{
    let userWin=true;
    if(userchoice==="rock"){
        userWin = compChoice==="paper"?false:true;
    }
    else if(userchoice=== "paper"){
       userWin= compChoice=== "scissor"?false:true;
    }else{
        //rock , paper
         userWin=compChoice==="rock"?false:true;
    }
 showWinner(userWin,userchoice,compChoice );
  }
 
};
choices.forEach((choice) => {
  console.log(choice);
  choice.addEventListener('click', () => {
    const userchoice = choice.getAttribute('Id');
    playGame(userchoice);
  });
});
