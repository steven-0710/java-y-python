/**
 * CLASE: Perro */
class Perro {
    /**
     * ATRIBUTOS */
    constructor(nombre, raza, edad) {
        this.nombre = nombre; 
        this.raza = raza;     
        this.edad = edad;     
    }

    /**
     * MÉTODO */
    ladrar() {
        console.log(`${this.nombre} dice: ¡Guau, guau!`);
    }

    cumpleaños() {
        this.edad += 1;
        console.log(`${this.nombre} ha cumplido ${this.edad} años.`);
    }
}


/**
 * CREACIÓN DE OBJETOS */

const perro1 = new Perro("zeus", "criollo", 9); 
const perro2 = new Perro("euro", "pincher", 6); 

/**
 * USO DE ATRIBUTOS Y MÉTODOS DE LOS OBJETOS*/
console.log(`El nombre del perro 1 es: ${perro1.nombre}`); 
perro1.ladrar(); 
perro2.cumpleaños(); 
console.log(`La nueva edad de ${perro2.nombre} es: ${perro2.edad}`);                                     
