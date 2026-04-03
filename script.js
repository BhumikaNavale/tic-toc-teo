let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset");
let newbtn=document.querySelector("#new-btn");
let msgContainer=document.querySelector(".container");
let msg=document.querySelector("#msg");

let true0=true;
let count=0;

const winPattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

const resetGame =()=>
{
    true0=true;
    count=0;
    enableBoxes();
    msgContainer.classList.add("hide");
};

boxes.forEach((box)=>{
box.addEventListener("click",()=>{
    if(true0)
    {
        box.innerText="o";
        true0=false;
    }
    else
    {
        box.innerText="X";
        true0=true;
    }
    box.disabled=true;
    count++;

    let winner=checkWinner();

    if(count==9 && !winner)
    {
        gameDraw();
    }
});
});

const gameDraw=()=>
{
    msg.innerText="game was a Draw";
    msgContainer.classList.remove("hide");
    disableboxes();
};

const disableboxes=()=>
{
    for(let box of boxes)
    {
        box.disabled=true;
    }
};

const enableBoxes=()=>{
    for(let box of boxes)
    {
        box.disabled=false;
        box.innerText="";
    }
};

const showWinner=(winner)=>{
    msg.innerText=`condratulation,winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableboxes();
};

const checkWinner=()=>{
    for(let pattern of winPattern){
        let pos1val=boxes[pattern[0]].innerText;
        let pos2val=boxes[pattern[1]].innerText;
        let pos3val=boxes[pattern[2]].innerText;

        if(pos1val!="" && pos2val!="" && pos3val!="")
        {
            if(pos1val===pos2val && pos2val===pos3val)
            {
                showWinner(pos1val);
                return true;
            }
        }
    }
};

newbtn.addEventListener("click",resetGame);
resetbtn.addEventListener("click",resetGame);