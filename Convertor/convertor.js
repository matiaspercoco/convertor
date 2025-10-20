
//CONVERTOR DE TEMPERATURA
//Seleccion de Elementos
const celsiusInput = document.getElementById("celsius");
const fahrenheitInput = document.getElementById("fahrenheit");
const tempButton = document.querySelector("#temperature button");

//creamos el evento
tempButton.addEventListener("click", function() {
    const celsius = parseFloat(celsiusInput.value);
    if (!isNaN(celsius)) {
        fahrenheitInput.value = (celsius * 9/5) + 32;
    } else {
        alert("Ingrese un valor válido en Celsius")
    }
});

//CONVERTOR DE PESO
//Seleccion de Elementos
const kiloInput = document.getElementById ("kilo");
const poundsInput = document.getElementById ("pounds");
const weightButton = document.querySelector ("#weight button");

//creamos el evento
weightButton.addEventListener("click", function(){
    const kilo = parseFloat(kiloInput.value);
    if (!isNaN(kilo)){
        poundsInput.value = (kilo * 2.205);
    } else {
        alert("Ingrese un valor válido en kilos")
    }
});

//CONVERTIDOR DE DISTANCIA
//Seleccion de Elementos
const kmInput = document.getElementById("km");
const milesInput = document.getElementById("miles");
const distanceButton = document.querySelector("#distance button");

//creamos evento
distanceButton.addEventListener("click", function(){
    const km = parseFloat(kmInput.value);
    if (!isNaN(km)){
        milesInput.value = (km / 1.609);
    } else {
        alert("Ingrese un valor válido en km")
    }
});


//parseFloat convierte el valor del input en un número decimal (si es posible).
//!isNaN(celsius) verifica si la conversión fue exitosa.