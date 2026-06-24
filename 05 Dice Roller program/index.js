function rollDice() {
    const numOfDice = document.getElementById("numOfDice").value;
    const diceResults = document.getElementById("diceResult");
    const diceImages = document.getElementById("diceImages");

    const values = [];
    const images = [];
    
if(numOfDice < 1){
window.alert("Please enter a number between 1 and 6.");
diceResults.textContent = "Please enter a number between 1 and 6.";
return;
}
    for (let i = 0; i < numOfDice; i++) {
        const roll = Math.floor(Math.random() * 6) + 1;
        values.push(roll);
        images.push(`<img src="dice_image/${roll}.png">`);
    }
diceResults.textContent = `You rolled: ${values.join(", ")}`;
    diceImages.innerHTML = images.join("");
}