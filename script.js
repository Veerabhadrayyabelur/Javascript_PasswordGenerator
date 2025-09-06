const inputSlider = document.getElementById("inputslider");
const slidervalue = document.getElementById("slideValue");
const passBox = document.getElementById("passbox");

const lowercase1 = document.getElementById("lowercase");
const uppercase1 = document.getElementById("UpperCase");
const number1 = document.getElementById("Numbers");
const symbol1 = document.getElementById("Symbols");

const generatebtn = document.getElementById("getbtn");
const copybtn = document.getElementById("copy-icon");

const lowercaseletters = "abcdefghijklmnopqrstuvwxyz";
const uppercaseletters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+-=[]{}\\|;':\",./<>?";

// Show initial slider value
slidervalue.textContent = inputSlider.value;

// Update slider value dynamically
inputSlider.addEventListener("input", () => {
  slidervalue.textContent = inputSlider.value;
});

// Generate password on button click
generatebtn.addEventListener("click", generatePassword);

function generatePassword() {
  const length = inputSlider.value;
  let character = "";
  let password = "";

  if (lowercase1.checked) character += lowercaseletters;
  if (uppercase1.checked) character += uppercaseletters;
  if (number1.checked) character += numbers;
  if (symbol1.checked) character += symbols;

  if (character.length === 0) {
    passBox.value = "Select at least one option!";
    return;
  }

  for (let i = 0; i < length; i++) {
    password += character.charAt(Math.floor(Math.random() * character.length));
  }

  passBox.value = password;
}

// Copy password to clipboard
getbtn.addEventListener("click", () => {
  if (passBox.value === "" || passBox.value === "Select at least one option!") {
    alert("Nothing to copy!");
    return;
  }
  passBox.select();
  document.execCommand("copy");
  alert("Password copied!");
});
