const display =
document.getElementById("display");

function append(value){
display.value += value;
}

function clearDisplay(){
display.value = "";
}

function calculate(){

try{
display.value = eval(display.value);
}
catch{
display.value = "Error";
}

}

function sqrt(){
display.value =
Math.sqrt(eval(display.value));
}

function power(){

let base =
prompt("Enter Base");

let exponent =
prompt("Enter Power");

display.value =
Math.pow(base,exponent);

}

function sin(){
display.value =
Math.sin(eval(display.value));
}

function cos(){
display.value =
Math.cos(eval(display.value));
}

function tan(){
display.value =
Math.tan(eval(display.value));
}

function log(){
display.value =
Math.log10(eval(display.value));
}

document.addEventListener(
"keydown",
function(e){

const key = e.key;

if(
"0123456789+-*/.%"
.includes(key)
){
append(key);
}

if(key==="Enter"){
calculate();
}

if(key==="Backspace"){
display.value =
display.value.slice(0,-1);
}

if(key==="Escape"){
clearDisplay();
}

});