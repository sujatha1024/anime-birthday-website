const audio=document.getElementById("voice");

function playVoice(){

audio.play();

document.getElementById("message").style.display="block";

}

for(let i=0;i<30;i++){

let heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="💖";

heart.style.left=Math.random()*100+"%";

heart.style.animationDuration=(6+Math.random()*4)+"s";

heart.style.animationDelay=Math.random()*5+"s";

document.body.appendChild(heart);

}