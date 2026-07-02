// Display
const display = document.getElementById("display");

// Append Value
function append(value) {
    display.value += value;
}

// Clear Display
function clearDisplay() {
    display.value = "";
}

// Delete Last Character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate
function calculate() {
    try {
        let expression = display.value;
        expression = expression.replace(/%/g, "/100");
        let result = eval(expression);
        if (result === undefined || isNaN(result)) {
            display.value = "Error";
        } else {
            display.value = result;
            addHistory(expression + " = " + result);
        }
    }
    catch {
        display.value = "Error";
    }
}

// History Function

function addHistory(text) {
    const historyList = document.getElementById("historyList");
    if (!historyList) return;
    const li = document.createElement("li");
    li.innerText = text;
    historyList.prepend(li);
}

// Scientific Placeholder
function sqrt(){}
function square(){}
function power(){}
function inverse(){}
function sin(){}
function cos(){}
function tan(){}
function log(){}
function ln(){}
function pi(){}
function e(){}
function plusMinus(){}
function clearHistory(){}

// Theme Placeholder
const themeBtn = document.getElementById("themeBtn");
if(themeBtn){
themeBtn.addEventListener("click",()=>{
document.body.classList.toggle("light");
});
}

// Keyboard Support
document.addEventListener("keydown",(event)=>{
const key = event.key;
if(!isNaN(key) || ['+','-','*','/','.','%'].includes(key)){
append(key);
}
else if(key==="Enter"){
event.preventDefault();
calculate();
}
else if(key==="Backspace"){
deleteLast();
}

else if(key==="Escape"){
clearDisplay();
}
});

// Scientific Functions
// Square Root
function sqrt(){
    if(display.value==="") return;
    display.value = Math.sqrt(Number(display.value));
}

// Square
function square(){
    if(display.value==="") return;
    display.value = Math.pow(Number(display.value),2);
}

// Power (xʸ)
function power(){
    if(display.value==="") return;
    let exponent = prompt("Enter Power");
    if(exponent!==null && exponent!==""){
        display.value = Math.pow(Number(display.value),Number(exponent));
    }
}

// 1/x
function inverse(){
    if(display.value==="") return;
    if(Number(display.value)===0){
        display.value="Error";
        return;
    }
    display.value = 1/Number(display.value);
}

// Trigonometry
function sin(){
    if(display.value==="") return;
    display.value = Math.sin(Number(display.value)*Math.PI/180).toFixed(6);
}

function cos(){
    if(display.value==="") return;
    display.value = Math.cos(Number(display.value)*Math.PI/180).toFixed(6);
}

function tan(){
    if(display.value==="") return;
    display.value = Math.tan(Number(display.value)*Math.PI/180).toFixed(6);
}

// Log Functions
function log(){
    if(display.value==="") return;
    display.value = Math.log10(Number(display.value)).toFixed(6);
}
function ln(){
    if(display.value==="") return;
    display.value = Math.log(Number(display.value)).toFixed(6);
}

// Constants
function pi(){
    display.value = Math.PI.toFixed(8);
}
function e(){
    display.value = Math.E.toFixed(8);
}

// Plus / Minus
function plusMinus(){
    if(display.value==="") return;
    display.value = Number(display.value) * -1;
}

// Auto Save Scientific Results
const scientificButtons = document.querySelectorAll(".scientific button");
scientificButtons.forEach(button=>{
    button.addEventListener("click",()=>{
        if(display.value!=="" && display.value!=="Error"){
            addHistory(button.innerText + " = " + display.value);
        }
    });
});

// History with Local Storage
const historyList = document.getElementById("historyList");
// Load History
window.onload = function () {
    let history = JSON.parse(localStorage.getItem("calculatorHistory")) || [];
    history.forEach(item => {
        createHistoryItem(item);
    });
};

// Add History
function addHistory(text){
    if(text==="") return;
    createHistoryItem(text);
    let history = JSON.parse(localStorage.getItem("calculatorHistory")) || [];
    history.unshift(text);
    localStorage.setItem("calculatorHistory",JSON.stringify(history));
}

// Create History Item

function createHistoryItem(text){
    let li = document.createElement("li");
    li.innerText = text;
    li.addEventListener("click",()=>{
        let value = text.split("=")[0].trim();
        display.value = value;
    });
    historyList.prepend(li);}

// Clear History
function clearHistory(){
    historyList.innerHTML="";
    localStorage.removeItem("calculatorHistory");
}

// Copy Result
display.addEventListener("dblclick",()=>{
    if(display.value==="") return;
    navigator.clipboard.writeText(display.value);
    alert("Result Copied!");
});