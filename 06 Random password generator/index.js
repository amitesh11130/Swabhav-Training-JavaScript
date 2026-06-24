function generatePassword(passwordLength, isUpperCase, isLowerCase, isNumbers, isSymbols) {

    const upperCaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowerCaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const numberChars = '0123456789';
    const symbolChars = '!@#$%^&*()-+';

    let allowableChars = '';
    let password ="";

    allowableChars += isUpperCase ? upperCaseChars : '';
    allowableChars += isLowerCase ? lowerCaseChars : '';
    allowableChars += isNumbers ? numberChars : '';
    allowableChars += isSymbols ? symbolChars : '';

    if(passwordLength <= 0){
        return "Password length must be greater than 0.";
    }
    if(allowableChars.length === 0){
        return "At least one character type must be selected.";
    }
    for (let i = 0; i < passwordLength; i++) {
        const randomIndex = Math.floor(Math.random() * allowableChars.length);
        password += allowableChars[randomIndex];
    }

    return password;

}

const passwordLength = 12;
const isUpperCase = true;
const isLowerCase = true;
const isNumbers = true;
const isSymbols = true;

const password = generatePassword(passwordLength, isUpperCase, isLowerCase, isNumbers, isSymbols);

console.log("Generated Password: " + password);
