const audio = document.getElementById("audio");

const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

const progress = document.getElementById("progress");

const playlist = document.getElementById("playlist");

const title = document.getElementById("songTitle");
const artist = document.getElementById("artistName");

const currentTimeEl =
document.getElementById("currentTime");

const durationEl =
document.getElementById("duration");

const songs = [
{
title:"garaj garaj",
artist:"Pandit Ajoy",
src:"garaj garaj.mpeg"
},
{
title:"gori gori",
artist:"KK, SHREYA, SUNIDHI, ANU MALIK",
src:"gori gori.mpeg"
},
{
title:"Kaise Hua",
artist:"VISHAL",
src:"songs/kaise hua.mpeg"
}
];

let currentSong = 0;
let repeat = false;
let favorites = [];

playlist.innerHTML = "";

songs.forEach((song,index)=>{

const li = document.createElement("li");

li.textContent = song.title;

li.addEventListener("click",()=>{

currentSong = index;

loadSong();

audio.play();

playBtn.textContent = "⏸";

});

playlist.appendChild(li);

});

function loadSong(){

audio.src = songs[currentSong].src;

title.textContent =
songs[currentSong].title;

artist.textContent =
songs[currentSong].artist;

}

loadSong();

playBtn.addEventListener("click",()=>{

if(audio.paused){

audio.play();

playBtn.textContent = "⏸";

}
else{

audio.pause();

playBtn.textContent = "▶";

}

});

nextBtn.addEventListener("click",()=>{

currentSong++;

if(currentSong >= songs.length){

currentSong = 0;

}

loadSong();

audio.play();

playBtn.textContent = "⏸";

});

prevBtn.addEventListener("click",()=>{

currentSong--;

if(currentSong < 0){

currentSong = songs.length - 1;

}

loadSong();

audio.play();

playBtn.textContent = "⏸";

});

audio.addEventListener("timeupdate",()=>{

progress.value =
(audio.currentTime / audio.duration) * 100 || 0;

currentTimeEl.textContent =
formatTime(audio.currentTime);

durationEl.textContent =
formatTime(audio.duration);

});

progress.addEventListener("input",()=>{

audio.currentTime =
(progress.value / 100) * audio.duration;

});

audio.addEventListener("ended",()=>{

if(repeat){

audio.play();

}
else{

nextBtn.click();

}

});

document
.getElementById("shuffle")
.addEventListener("click",()=>{

currentSong =
Math.floor(
Math.random() * songs.length
);

loadSong();

audio.play();

playBtn.textContent = "⏸";

});

document
.getElementById("repeat")
.addEventListener("click",()=>{

repeat = !repeat;

alert(
repeat
? "Repeat ON 🔁"
: "Repeat OFF"
);

});

document
.getElementById("favorite")
.addEventListener("click",()=>{

if(!favorites.includes(currentSong)){

favorites.push(currentSong);

alert(
songs[currentSong].title +
" added to Favorites ❤️"
);

}

});

function formatTime(time){

if(isNaN(time)) return "0:00";

let mins =
Math.floor(time / 60);

let secs =
Math.floor(time % 60);

if(secs < 10){

secs = "0" + secs;

}

return mins + ":" + secs;

}

document.addEventListener("keydown",(e)=>{

if(e.code === "Space"){

e.preventDefault();

playBtn.click();

}

if(e.key === "ArrowRight"){

nextBtn.click();

}

if(e.key === "ArrowLeft"){

prevBtn.click();

}

});