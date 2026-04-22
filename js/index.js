console.log("JS cargado");

document.getElementById("btn").addEventListener("click", function () {

    let country = document.getElementById("country").value;
    let resultado = document.getElementById("resultado");

    if (country === "guatemala") {
        resultado.innerText = "Tamales";

    } else if (country === "elsalvador") {
        resultado.innerText = "Pupusas";

    } else if (country === "nicaragua") {
        resultado.innerText = "Gallo pinto";

    } else if (country === "honduras") {
        resultado.innerText = "Baleadas";

    } else if (country === "costarica") {
        resultado.innerText = "Gallo pinto";

    } else {
        resultado.innerText = "Selecciona un país";
    }

});