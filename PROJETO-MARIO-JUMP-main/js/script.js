const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');

// PULO
const jump = () => {
    mario.classList.add('jump');

    setTimeout(() => {
        mario.classList.remove('jump');
    }, 550);
};

// COLISÃO
const loop = setInterval(() => {

    const pipePosition = pipe.offsetLeft;
    const marioPosition = +window.getComputedStyle(mario)
        .bottom.replace('px', '');

    if (pipePosition <= 200 && pipePosition > 0 && marioPosition < 80) {

        // parar animações
        pipe.style.animation = 'none';
        pipe.style.left = `${pipePosition}px`;

        mario.style.animation = 'none';
        mario.style.bottom = `${marioPosition}px`;

        // trocar imagem
        mario.src = "./img/hehe game over (1).png";
        mario.style.width = '500px';
        mario.style.marginLeft = '0px';

        clearInterval(loop);
    }

}, 10);

// tecla para pular
document.addEventListener('keydown', jump);
