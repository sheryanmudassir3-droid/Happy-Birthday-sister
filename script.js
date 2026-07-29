const wishBtn = document.getElementById("wishBtn");
const message = document.getElementById("message");
const hearts = document.querySelector(".hearts");

// Floating hearts
function createHeart() {
    const heart = document.createElement("span");

    const emojis = ["💖","🤍","🎀","💕","💗","💌","✨"];

    heart.innerHTML = emojis[Math.floor(Math.random()*emojis.length)];

    heart.style.left = Math.random()*100 + "vw";
    heart.style.fontSize = (18 + Math.random()*20) + "px";
    heart.style.animationDuration = (5 + Math.random()*5) + "s";

    hearts.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },10000);
}

setInterval(createHeart,300);


// Confetti celebration
function celebrate(){

    const duration = 5000;
    const end = Date.now() + duration;

    (function frame(){

        confetti({
            particleCount:5,
            angle:60,
            spread:70,
            origin:{x:0}
        });

        confetti({
            particleCount:5,
            angle:120,
            spread:70,
            origin:{x:1}
        });

        if(Date.now() < end){
            requestAnimationFrame(frame);
        }

    })();

}


// Button click
wishBtn.addEventListener("click",()=>{

    celebrate();

    wishBtn.style.display="none";

    message.style.display="block";

    window.scrollTo({
        top:document.body.scrollHeight,
        behavior:"smooth"
    });

});