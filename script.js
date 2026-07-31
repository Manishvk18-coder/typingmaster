const historyTable=document.getElementById("historyTable");
const cpm=document.getElementById("cpm");

const resultBox=document.getElementById("resultBox");

const finalWpm=document.getElementById("finalWpm");

const finalAccuracy=document.getElementById("finalAccuracy");

const finalCpm=document.getElementById("finalCpm");

const rating=document.getElementById("rating");

const bestScore=document.getElementById("bestScore")
const paragraph = document.getElementById("paragraph");
const input = document.getElementById("input");
const timer = document.getElementById("timer");
const wpm = document.getElementById("wpm");
const accuracy = document.getElementById("accuracy");
const mistakes = document.getElementById("mistakes");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

const difficulty = document.getElementById("difficulty");
const timeSelect = document.getElementById("time");

const themeBtn = document.getElementById("themeBtn");
const progressBar = document.getElementById("progressBar");
themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

themeBtn.innerHTML="☀️ Light Mode";

}else{

themeBtn.innerHTML="🌙 Dark Mode";

}

});

let totalTime = 60;
let timeLeft = 60;

let interval;

let mistakeCount = 0;

let started = false;
function loadParagraph() {

    let level = difficulty.value.toLowerCase();
    let arr = paragraphs[level];

    let random = Math.floor(Math.random() * arr.length);

    let text = arr[random];

    paragraph.innerHTML = "";

    text.split("").forEach(char => {

        const span = document.createElement("span");
        span.innerText = char;
        paragraph.appendChild(span);

    });

}



loadParagraph();

difficulty.addEventListener("change",loadParagraph);

startBtn.addEventListener("click",startTest);

function startTest(){

input.disabled=false;

input.value="";

input.focus();

timeLeft=parseInt(timeSelect.value);

timer.innerText=timeLeft;

mistakeCount=0;

mistakes.innerText=0;

wpm.innerText=0;

accuracy.innerText="100%";

started=true;



clearInterval(interval);

interval=setInterval(()=>{

timeLeft--;

timer.innerText=timeLeft;

if(timeLeft<=0){

clearInterval(interval);

input.disabled=true;
calculateResult();

}

},1000);

}

input.addEventListener("input",()=>{
 let percent=(typed.length/original.length)*100;

if(percent>100) percent=100;

progressBar.style.width=percent+"%";   

if(!started) return;

let original=paragraph.innerText;

let typed=input.value;

let errors=0;

for(let i=0;i<typed.length;i++){

if(typed[i]!=original[i])

errors++;

}

mistakeCount=errors;

mistakes.innerText=errors;

let correct=typed.length-errors;

let acc=Math.max(0,Math.round((correct/typed.length)*100));

if(typed.length==0){

acc=100;

}

accuracy.innerText=acc+"%";

});

function calculateResult(){

let text=input.value.trim();

let words=text.split(/\s+/).filter(word=>word.length>0).length;

let minutes=parseInt(timeSelect.value)/60;

let speed=Math.round(words/minutes);

let chars=text.length;

let acc=parseInt(accuracy.innerText);

wpm.innerText=speed;

cpm.innerText=chars;

let rate="Beginner";

if(speed>=20) rate="Intermediate";

if(speed>=40) rate="Advanced";

if(speed>=60) rate="Pro";

let best=localStorage.getItem("bestWPM");

if(best==null || speed>best){

localStorage.setItem("bestWPM",speed);

best=speed;

}

finalWpm.innerText=speed;

finalAccuracy.innerText=acc+"%";

finalCpm.innerText=chars;

rating.innerText=rate;

bestScore.innerText=best;

resultBox.style.display="block";
let history=JSON.parse(localStorage.getItem("history"))||[];

history.unshift({

date:new Date().toLocaleString(),

wpm:speed,

accuracy:acc

});

history=history.slice(0,10);

localStorage.setItem("history",JSON.stringify(history));

loadHistory();
function loadHistory(){

let history=JSON.parse(localStorage.getItem("history"))||[];

historyTable.innerHTML="";

history.forEach(item=>{

historyTable.innerHTML+=`

<tr>

<td>${item.date}</td>

<td>${item.wpm}</td>

<td>${item.accuracy}%</td>

</tr>

`;

});

}

loadHistory();

}
function closeResult(){

resultBox.style.display="none";

}
restartBtn.addEventListener("click",()=>{cpm.innerText=0;
    progressBar.style.width="0%";
    loadParagraph();

resultBox.style.display="none";

clearInterval(interval);

started=false;

input.disabled=true;

input.value="";

loadParagraph();

timer.innerText=timeSelect.value;

wpm.innerText=0;

accuracy.innerText="100%";

mistakes.innerText=0;

});