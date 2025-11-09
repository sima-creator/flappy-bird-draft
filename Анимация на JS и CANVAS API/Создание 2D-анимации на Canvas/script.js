const imgURL = 'https://i.ibb.co/Q9yv5Jk/flappy-bird-set.png';

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

const img = new Image();
img.src = imgURL;

let speed = 3.1;
let index = 0;

const size = [51, 36];

const render = () => {
    index += 0.3;

    let backgroundX = -((index * speed) % canvas.width);

    const bgSource = {
        x: 0,
        y: 0,
        width: canvas.width,
        height: canvas.height
    };

    const bgPartOneResult = {
        x: backgroundX + canvas.width,
        y: 0,
        width: canvas.width,
        height: canvas.height
    };

    const bgSecondPartResult = {
        x: backgroundX,
        y: 0,
        width: canvas.width,
        height: canvas.height
    }

    ctx.drawImage(
        img,

        bgSource.x,
        bgSource.y,
        bgSource.width,
        bgSource.height,

        bgPartOneResult.x,
        bgPartOneResult.y,
        bgPartOneResult.width,
        bgPartOneResult.height
    );

    ctx.drawImage(
        img,

        bgSource.x,
        bgSource.y,
        bgSource.width,
        bgSource.height,

        bgSecondPartResult.x,
        bgSecondPartResult.y,
        bgSecondPartResult.width,
        bgSecondPartResult.height
    )

    const birdSource = {
        x: 432,
        y: Math.floor((index % 9) / 3) * size[1],
        width: size[0],
        height: size[1]
    }

    const birdResult = {
        x: canvas.width / 2 - birdSource.width / 2,
        y: 300,
        width: size[0],
        height: size[1]
    }

    ctx.drawImage(
        img,

        birdSource.x,
        birdSource.y,
        birdSource.width,
        birdSource.height,

        birdResult.x,
        birdResult.y,
        birdResult.width,
        birdResult.height
    )

    window.requestAnimationFrame(render)
};

img.onload = render;