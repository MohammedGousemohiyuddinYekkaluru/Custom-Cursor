let main = document.querySelector('#main');
let cursor = document.querySelector('.cursor');

function movement(e){
    cursor.style.left = e.x + 'px';
    cursor.style.top =  e.y + 'px';
}

main.addEventListener('mousemove', movement)