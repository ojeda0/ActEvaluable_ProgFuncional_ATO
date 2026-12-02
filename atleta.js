class Atleta {

    constructor(dorsal, nombre, apellidos, categoria, especialidad, edad, mejorMarca) {

        this.dorsal = dorsal;
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.categoria = categoria;
        this.especialidad = especialidad;
        this.edad = edad;
        this.mejorMarca = mejorMarca;

    }

    toString() {

        return `Nombre del atleta: ${this.nombre},
        Edad: ${this.edad}`

    }

}