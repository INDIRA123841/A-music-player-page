const song=document.getElementById("song");
const progress=document.getElementById("progress");
const ctrlIcon=document.getElementById("ctrlIcon");
const backward=document.getElementById("backward");
const forward=document.getElementById("forward");



song.onloadedmetadata=function(){
   progress.max=song.duration;
   progress.value=song.currentTime;
}

function playPause(){
   if(ctrlIcon.classList.contains("fa-pause")){
      song.pause();
      ctrlIcon.classList.add("fa-play");
      ctrlIcon.classList.remove("fa-pause")
   }
   else{
      song.play();
      ctrlIcon.classList.remove("fa-play");
      ctrlIcon.classList.add("fa-pause");
   }
}
if(song.play()){
   setInterval(()=>{
      progress.value=song.currentTime;
   },200);
   
}

progress.onchange=function(){
   song.play();
   ctrlIcon.classList.remove("fa-play");
   ctrlIcon.classList.add("fa-pause");
   song.currentTime=progress.value;
   

}
backward.addEventListener("click",()=>{
   song.play();
   song.currentTime -=10; 
   ctrlIcon.classList.add("fa-pause");
   // (resume backward to 10sec)
});
forward.addEventListener("click",()=>{
   song.play();
   song.currentTime +=10; 
   ctrlIcon.classList.add("fa-pause");
});


