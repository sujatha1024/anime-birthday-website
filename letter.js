const message = `Hello MR.Hnadsome,

🎉 Happy Birthday! 🎂

nvyem love chupinchakarleydu i know nv love cheysthunavani kani yekkado chinna bhayam antha baguntado ledo ani.

I hope you will be happy, inka antha happy undali nv,ninnu chusthu undalanipistadi yekkuva murisipoku joke cheysaly,
UPENDRA promise chey anth abaguntadi ani nv anty naku istam idhi matram nijam neku chala cheypali anni na life lo jarigy anni kuda nv cheypyvanni vinali,natho kalisi nsvsli ,yedavali,thittali inka challa unnay elantivi.

Thank you for lovinf me.

i promise you that i will love you,bhaga chusukunta ninnu.

❤️ Happy Birthday ❤️`;

let i = 0;

function typeWriter() {
    if (i < message.length) {
        document.getElementById("text").innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 40);
    }
}

window.onload = typeWriter;

function nextPage() {
    window.location.href = "gallery.html";
}