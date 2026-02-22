let userScore=0;
let compScore=0;
let turn=document.querySelector("#msg");
let uc=document.querySelector("#userScore");
let cc=document.querySelector("#compScore");
let resetBtn=document.querySelector("#resetBtn");
const choices=document.querySelectorAll(".choice");

const genCompChoice=()=>{
    const options=["rock","paper","scissors"];
    let i=parseInt((Math.random()*3));
    let cmpCh=options[i];
    return cmpCh;
}

const playGame= (userChoice)=>{
    let compChoice=genCompChoice();
    console.log("user: "+userChoice);
    console.log("computer: "+compChoice);
    if(userChoice==compChoice) {
        turn.innerText="It's a Draw";
        turn.style.backgroundColor="blue";
    }
    else if(userChoice=="paper" && compChoice=="rock" || userChoice=="scissors" && compChoice=="paper" || userChoice=="rock" && compChoice=="scissors"){
        uc.innerText=++userScore;
        turn.innerText=`You won!Your ${userChoice} beats Compuer's ${compChoice}`;
        turn.style.backgroundColor="green";
    }
    else {
        cc.innerText=++compScore;
        turn.innerText=`Computer won!Computer's ${compChoice} beats Your ${userChoice}`;
        turn.style.backgroundColor="red";
    }
}

for(let ch of choices){
    ch.addEventListener("click",()=>{
        const id=ch.getAttribute("id");
        playGame(id);
    });
};

resetBtn.addEventListener("click",()=>{
    userScore=0;
    compScore=0;
    turn.innerText="Start the game";
    turn.style.backgroundColor="#081b31";
    cc.innerText=userScore;
    uc.innerText=userScore;
})
