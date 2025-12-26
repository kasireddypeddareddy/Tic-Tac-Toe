let boxes = document.querySelectorAll('#box');
let resetbtn = document.getElementById('reset-btn');
let message = document.getElementById('msg');
let newGameBtn = document.getElementById('newgame');
let playerO = true;
let winnings = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,4,8],
    [2,4,6],
    [0,3,6],
    [1,4,7],
    [2,5,8]
];
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(playerO){
            box.textContent = "O";
            box.style.color = "green";
            playerO = false;
        }else{
            box.textContent = "X";
            playerO = true;
        }
        box.disabled = true;
        checkWinner();
        checkDraw();
    })
});
function checkDraw(){
    let flag = true;
    for(box of boxes){
        if(box.textContent == ""){
            flag = false;
            break;
        }
    }
    if(flag){
        displayDrawMsg();
    }
}
function displayDrawMsg(){
     message.innerText = `Result : Draw`;
    message.classList.remove("hide");
    newGameBtn.classList.remove("hide1");
}
let enableBTNS = ()=>{
    playerO = true;
    for(box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
    message.classList.add("hide");
    newGameBtn.classList.add("hide1");
}
let disableBTNS = ()=>{
    for(box of boxes){
        box.disabled = true;
    }
}
let showWinner = (winner)=>{
    message.innerText = `Result : "${winner}" is winner`;
    message.classList.remove("hide");
    disableBTNS();
    newGameBtn.classList.remove("hide1");
}
let checkWinner = ()=>{
    for(line of winnings){
        let pos1 = boxes[line[0]].innerText;
        let pos2 = boxes[line[1]].innerText;
        let pos3 = boxes[line[2]].innerText;
        if(pos1 != "" && pos2 != "" && pos3 != ""){
            if(pos1 === pos2 && pos2 === pos3){
                showWinner(pos1);
            }
        }
    }
}
newGameBtn.addEventListener('click',enableBTNS);
resetbtn.addEventListener('click',enableBTNS);
