const text = "Bhavya Singh";
const typing = document.getElementById("typing");

let i = 0;

function typeEffect(){

if(i < text.length){

typing.innerHTML += text.charAt(i);

i++;

setTimeout(typeEffect,150);

}

}

typeEffect();

function scrollToProjects(){

document
.getElementById("projects")
.scrollIntoView({
behavior:"smooth"
});

}

document.querySelector("form")
.addEventListener("submit",(e)=>{

e.preventDefault();

alert(
"Thank you! Your message has been received."
);

});