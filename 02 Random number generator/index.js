const generateBtn = document.getElementById('generate-btn');
const resultLabel = document.getElementById('result');
const min = 1;
const max = 100;

let randomNumber;

generateBtn.onclick = function() {
    randomNumber = Math.floor(Math.random() * max) + min;
    resultLabel.textContent = randomNumber;
}

