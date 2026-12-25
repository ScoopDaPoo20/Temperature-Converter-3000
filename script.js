const textBox = document.getElementById("textBox");
const fromFahrenheit = document.getElementById("fromFahrenheit");
const fromCelsius = document.getElementById("fromCelsius");
const fromKelvin = document.getElementById("fromKelvin");
const toFahrenheit = document.getElementById("toFahrenheit");
const toCelsius = document.getElementById("toCelsius");
const toKelvin = document.getElementById("toKelvin");
const result = document.getElementById("result");
let temp;

function convert() {
    if (fromFahrenheit.checked && toFahrenheit.checked){
        temp = Number(textBox.value);
        result.textContent = `${temp.toFixed(2)}°F`;
    }
    else if (fromFahrenheit.checked && toCelsius.checked){
        temp = Number(textBox.value);
        temp = (temp - 32) * (5/9);
        result.textContent = `${temp.toFixed(2)}°C`;
    }
    else if (fromFahrenheit.checked && toKelvin.checked){
        temp = Number(textBox.value);
        temp = (temp -  32) * 5/9 + 273.15;
        result.textContent = `${temp.toFixed(2)} K`;
    }
    else if (fromCelsius.checked && toFahrenheit.checked){
        temp = Number(textBox.value);
        temp = 	(temp * 9/5) + 32;
        result.textContent = `${temp.toFixed(2)}°F`;
    }
    else if (fromCelsius.checked && toCelsius.checked){
        temp = Number(textBox.value);
        result.textContent = `${temp.toFixed(2)}°C`;
    }
    else if (fromCelsius.checked && toKelvin.checked){
        temp = Number(textBox.value);
        temp = temp + 273.15;
        result.textContent = `${temp.toFixed(2)} K`;
    }
    else if (fromKelvin.checked && toFahrenheit.checked){
        temp = Number(textBox.value);
        temp = (temp - 273.15) * 9/5 + 32
        result.textContent = `${temp.toFixed(2)}°F`;
    }
    else if (fromKelvin.checked && toCelsius.checked){
        temp = Number(textBox.value);
        temp = temp - 273.15
        result.textContent = `${temp.toFixed(2)}°C`;
    }
    else if (fromKelvin.checked && toKelvin.checked){
        temp = Number(textBox.value);
        result.textContent = `${temp.toFixed(2)} K`;
    }
    else {
        result.textContent = "Please select your units!"
    }
}