const decrease = document.getElementById('decreaseBtn');
const reset = document.getElementById('resetBtn');
const increase = document.getElementById('increaseBtn');
const countContainer = document.getElementById('count');

let count = 0;

decrease.onclick = function() {
    count--;
    countContainer.textContent = count;
}

reset.onclick = function() {
    count = 0;
    countContainer.textContent = count;
}

increase.onclick = function() {
    count++;
    countContainer.textContent = count;
}
