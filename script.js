const cvs = document.getElementById('canvas');
const ctx = cvs.getContext('2d');

const bird = new Image();
const bg = new Image();
const fg = new Image();
const pipeUp = new Image();
const pipeDown = new Image();

bird.src = 'img/bird.png';
bg.src = 'img/background.png';
fg.src = 'img/floor.png';
pipeUp.src = 'img/pipe_up.png';
pipeDown.src = 'img/pipe_down.png';

const gap = 90;

//При нажатии на сраную кнопку
document.addEventListener('keydown', moveUp)

function moveUp() {
    yPos -= 60;
}

//Сраные блоки
const pipe = [];

pipe[0] = {
    x : cvs.width,
    y : 0
}

//Позиция пернатого уродца
let xPos = 10;
let yPos = 150;
const grav = 2;
//Счетчик гейгера
let score = 0;

function draw(){
    ctx.drawImage(bg, 0, 0);

    for (let i = 0; i < pipe.length; i++) {
        ctx.drawImage(pipeUp, pipe[i].x, pipe[i].y);
        ctx.drawImage(pipeDown, pipe[i].x, pipe[i].y + pipeUp.height + gap);
    
        pipe[i].x--;

        if(pipe[i].x == 100){
            pipe.push({
                x : cvs.width,
                y : Math.floor(Math.random() * pipeUp.height) - pipeUp.height
            })
        }

        if(xPos + bird.width >= pipe[i].x 
            && xPos <= pipe[i].x + pipeUp.width
            && (yPos <= pipe[i].y + pipeUp.height
                || yPos + bird.height >= pipe[i].y + pipeUp.height + gap)
                || yPos  + bird.height >= cvs.height - fg.height) {
                    location.reload();//Перезагрузка милейшей страницы
                }

        if (pipe[i].x == 1) {
            score++;
        }
    }
   
    ctx.drawImage(fg, 0, cvs.height - fg.height);
    ctx.drawImage(bird, xPos, yPos);

    yPos += grav;

    ctx.fillStyle = '#000';
    ctx.font = '24px Verdana';
    ctx.fillText('Счет:' + score, 10, cvs.height - 20);

    requestAnimationFrame(draw);
}

pipeDown.onload = draw;