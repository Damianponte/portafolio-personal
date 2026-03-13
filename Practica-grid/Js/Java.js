function createMeteor() {
    const meteor = document.createElement('div');
    
    meteor.style.position = 'fixed';
    meteor.style.top = Math.random() * 100 + 'px'; // empieza cerca de arriba
    meteor.style.left = '-50px'; // empieza fuera de la pantalla a la izquierda
    meteor.style.width = '2px';
    meteor.style.height = '100px';
    meteor.style.background = 'linear-gradient(to bottom, #fff, transparent)';
    meteor.style.transform = 'rotate(135deg)'; // <- rotación hacia abajo
    meteor.style.zIndex = '10';
    meteor.style.opacity = Math.random();
    
    document.body.appendChild(meteor);

    let posX = -50;
    let posY = parseFloat(meteor.style.top);

    const interval = setInterval(() => {
        posX += 10;        // movimiento horizontal
        posY += 5;         // movimiento vertical hacia abajo
        meteor.style.left = posX + 'px';
        meteor.style.top = posY + 'px';

        if (posX > window.innerWidth || posY > window.innerHeight) {
            clearInterval(interval);
            meteor.remove();
        }
    }, 30);
}
setInterval(createMeteor, 2000);









const enterBtn = document.getElementById("enterBtn");
const dungeon = document.querySelector(".dungeon");
const intro = document.getElementById("intro");
const fog = document.querySelector(".fog");

enterBtn.addEventListener("click", () => {

    // abrir puertas
    dungeon.classList.add("open");

    // aparece la niebla
    setTimeout(()=>{
        fog.classList.add("showFog");
    },1000);

    // desaparece la intro
    setTimeout(()=>{
        intro.style.opacity = "0";

        setTimeout(()=>{
            intro.style.display="none";
        },1000);

    },3000);

});