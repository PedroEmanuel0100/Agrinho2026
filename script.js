const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("active");
});

const contadores = document.querySelectorAll(".contador");

const animarContadores = () => {
    contadores.forEach(contador => {
        const alvo = +contador.dataset.target;
        let valor = 0;

        const atualizar = () => {
            const incremento = alvo / 80;

            if(valor < alvo){
                valor += incremento;
                contador.textContent = Math.floor(valor);
                requestAnimationFrame(atualizar);
            } else {
                contador.textContent = alvo;
            }
        };

        atualizar();
    });
};

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            animarContadores();
            observer.disconnect();
        }
    });
});

observer.observe(document.querySelector("#impacto"));