let tem = convertemperatur(100)
console.log(tem)
function convertemperatur(tem){
    return (tem - 32) * 5/9 + 273.15
}

let userinput = prompt("Enter a temperature in Fahrenheit")
let result = convertemperatur(userinput)
console.log(`the temperature in kelvin is ${result} K`)  