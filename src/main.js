const form = document.getElementById("formPersona");

form.addEventListener("submit", function(event){
    event.preventDefault();

    const fname = document.getElementById("fname").value;
    const lname = document.getElementById("lname").value;
    const genero = document.querySelector('input[name="genero"]:checked')?.value;
    const pais = document.getElementById("pais").value;
    const comentario = document.getElementById("comentario").value;
    const intereses = [];

    document.querySelectorAll('input[type="checkbox"]:checked').forEach(function(checkbox){
        intereses.push(checkbox.value);
    });

    const persona = {
        fname: fname,
        lname: lname,
        genero: genero,
        intereses: intereses,
        pais: pais,
        comentario: comentario
    };

    console.log("Datos capturados:", persona);
    alert("¡Formulario enviado! Revisa la consola (F12)");
});