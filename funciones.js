function inicializarDatos() {

    atletas = [

        new Atleta(10, "Manolo", "García Pérez", "Sub-20", "100 metros", 19, 59.10),
        new Atleta(15, "Javier", "Fernández García", "Sub-18", "400 metros", 17, 61.26),
        new Atleta(22, "Francisco", "Teba Ojeda", "Senior", "400 metros", 30, 58.15),
        new Atleta(50, "Mario", "Pérez Palmilla", "Máster", "Maratón", 45, 63.10),
        new Atleta(46, "Ávaro", "Meléndez Macareno", "Sub-16", "100 metros", 15, 60.10)

    ];

}

function imprimirTabla(atletas) {

    const cuerpo = document.getElementById("cuerpo-tabla-atletas");
    vaciarTabla();

    atletas.forEach(atleta => {

        const tr = document.createElement("tr");
        cuerpo.appendChild(tr);

        Object.values(atleta).forEach((dato, idx) => {

            const td = document.createElement("td");
            td.textContent = dato;
            tr.appendChild(td);

        });

    });


}

function vaciarTabla() {

    const cuerpo = document.getElementById("cuerpo-tabla-atletas");
    cuerpo.textContent = "";

}

function filtrar_atletas(atletas) {

    const categoria = document.getElementById("input-busqueda").value;
    const filtro = atletas.filter(atleta => atleta.categoria.trim().toUpperCase().includes(categoria.toUpperCase()));
    imprimirTabla(filtro);

    if(filtro.length == 0) {

        const cuerpo = document.getElementById("cuerpo-tabla-atletas");
        const span = document.createElement("span");
        span.classList.add("mensaje-vacio");
        span.textContent = "No hay datos";
        cuerpo.appendChild(span);

    }

}

function limpiar_filtro(atletas) {

    imprimirTabla(atletas);
    let inputBusqueda = document.getElementById("input-busqueda");
    inputBusqueda.value = "";
    let msgEstadisticas = document.getElementById("msg-estadisticas");
    msgEstadisticas.textContent ="";
    
}

function calcular_estadisticas(atletas) {

    let totalEdades = atletas.map(atleta => atleta.edad).reduce((edad,acum)=>acum+edad);
    let mayorEdad = atletas.slice().sort((a1, a2) => a2.edad - a1.edad)[0];
    let menorEdad = atletas.slice().sort((a1, a2) => a1.edad - a2.edad)[0];

    const parrafoEdad = document.createElement("p");
    parrafoEdad.textContent = `La edad media de los atletas es ${totalEdades/atletas.length}`;

    const parrafoMayor = document.createElement("p");
    parrafoMayor.textContent = `Mayor de los atletas: ${mayorEdad.toString()}`;

     const parrafoMenor = document.createElement("p");
    parrafoMenor.textContent = `Menor de los atletas: ${menorEdad.toString()}`;

    let msgEstadisticas = document.getElementById("msg-estadisticas");
    msgEstadisticas.appendChild(parrafoEdad);
    msgEstadisticas.appendChild(parrafoMayor);
    msgEstadisticas.appendChild(parrafoMenor);

}

function inscribir_atleta(atletas) {

    let dorsalAnyadir;

    salir = false;

    do {

        dorsalAnyadir = parseInt(window.prompt("Introduce el dorsal:"));

        if(atletas.map(atleta => atleta.dorsal).includes(dorsalAnyadir)) {

            window.alert("Ya existe un atleta con ese dorsal.");

        }else {

            salir = true;

        }


    }while(!salir);

    let nombreAnyadir = window.prompt("Introduce el nombre:");
    let apellidosAnyadir = window.prompt("Introduce los apellidos:");
    let categoriaAnyadir = window.prompt("Introduce la categoria:");
    let especialidadAnyadir = window.prompt("Introduce la especialidad:");
    let edadAnyadir = parseInt(window.prompt("Introduce la edad:"));
    let mejorMarcaAnyadir = parseFloat(window.prompt("Introduce la mejor marca:"));

    let nuevoAtleta = new Atleta(
        dorsalAnyadir, nombreAnyadir, apellidosAnyadir, 
        categoriaAnyadir, especialidadAnyadir, edadAnyadir, 
        mejorMarcaAnyadir
    );

    atletas.push(nuevoAtleta);
    imprimirTabla(atletas);

}

function dar_de_baja(atletas) {

    let dorsalEliminar;

    salir = false;

    do {

        dorsalEliminar = parseInt(window.prompt("Introduce el dorsal:"));

        if(!atletas.map(atleta => atleta.dorsal).includes(dorsalEliminar)) {

            window.alert("No existe ningún atleta con ese dorsal.");

        }else {


            //Me falta coger la posicion y eliminar

        }


    }while(!salir);

}