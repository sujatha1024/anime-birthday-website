// Lightbox

const photos = document.querySelectorAll(".photo img");
const lightbox = document.getElementById("lightbox");
const lightImg = document.getElementById("lightbox-img");
const closeBtn = document.getElementById("close");

if (closeBtn) {
    closeBtn.onclick = () => {
        lightbox.style.display = "none";
    };
}

photos.forEach(photo=>{

photo.onclick=()=>{

lightbox.style.display="flex";

lightImg.src=photo.src;

}

});

closeBtn.onclick=()=>{

lightbox.style.display="none";

}

// Sakura Petals
const petals = document.querySelector(".petals");

if (petals) {
    for (let i = 0; i < 40; i++) {
        let petal = document.createElement("div");
        petal.className = "petal";
        petal.style.left = Math.random() * 100 + "%";
        petal.style.animationDuration = (5 + Math.random() * 5) + "s";
        petal.style.animationDelay = Math.random() * 5 + "s";
        petals.appendChild(petal);
    }
}

//const petals=document.querySelector(".petals");

for(let i=0;i<40;i++){

let petal=document.createElement("div");

petal.className="petal";

petal.style.left=Math.random()*100+"%";

petal.style.animationDuration=(5+Math.random()*5)+"s";

petal.style.animationDelay=Math.random()*5+"s";

petals.appendChild(petal);

}

// Floating Hearts

for(let i=0;i<15;i++){

let heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"%";

heart.style.animationDuration=(8+Math.random()*6)+"s";

heart.style.animationDelay=Math.random()*10+"s";

document.body.appendChild(heart);

}

// Sparkles

for(let i=0;i<50;i++){

let star=document.createElement("div");

star.className="sparkle";

star.style.left=Math.random()*100+"%";

star.style.top=Math.random()*100+"%";

star.style.animationDelay=Math.random()*2+"s";

document.body.appendChild(star);

}
function nextPage() {

    document.getElementById("cakePopup").style.display="flex";

}
function goCake(){

window.location.href="cake.html";

}