const increaseBtn = document.getElementsByClassName('btn')[0];
const decreaseBtn = document.getElementsByClassName('btn-one')[0];
const displayCount = document.getElementsByClassName('count-display')[0];
const resetBtn = document.getElementsByClassName('reset-btn')[0];

let counter = 0;

function increaseCounts() {
    counter++;
    displayCount.innerText = counter;
}

function decreaseCounts() {
    counter--;
    displayCount.innerText = counter;
}

function reset() {
    counter = 0;
    displayCount.innerText = counter;
}

increaseBtn.addEventListener('click', increaseCounts);
decreaseBtn.addEventListener('click', decreaseCounts);
resetBtn.addEventListener('click', reset);



