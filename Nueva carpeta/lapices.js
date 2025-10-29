/**
 * CLASE: 'Lapiz'*/
class Lapiz {
    // ATRIBUTOS 
    constructor(colorMina, longitudCm, tieneBorrado) {
    
        this.colorMina = colorMina;

        this.longitudCm = longitudCm;

        this.tieneBorrado = tieneBorrado;
    }

    // MÉTODOS 

    escribir(texto) {
        console.log(`El lápiz de mina ${this.colorMina} está escribiendo: "${texto}"`);
    }

    /* sacar punta */
    sacarPunta() {
        if (this.longitudCm > 3) {
            this.longitudCm -= 0.2;
            console.log(`Punta sacada. Nueva longitud: ${this.longitudCm} cm.`);
        } else {
            console.log("¡El lápiz está igual de corto a la suya para sacar mas punta :O !");
        }
    }
}

// CREACIÓN DE OBJETOS 

// OBJETO 1: 'Lapiznegro'
const miLapiz = new Lapiz("negro", 18.5, true);

// OBJETO 2: 'lapizRojo'
const lapizRojo = new Lapiz("rojo", 15.0, false);

// USO DE OBJETOS 

console.log("\n--- Uso del objeto 'Lapiz' ---");
// Acceso a atributos
console.log(`Color de mina del Lapiz: ${miLapiz.colorMina}`); 
console.log(`¿Tiene borrador?: ${miLapiz.tieneBorrado ? 'Sí' : 'No'}`); 

// Llamada a métodos
miLapiz.escribir("solo millos loka y vamos por viejas :b");
miLapiz.sacarPunta();
console.log(`Nueva longitud de miLapiz: ${miLapiz.longitudCm} cm`);

console.log("\n--- Uso del objeto 'lapizRojo' ---");
// Llamada a métodos
lapizRojo.escribir("que el profe me regale un 5 :)");
lapizRojo.sacarPunta();
// Acceso a atributo
console.log(`Longitud inicial de lapizRojo: ${lapizRojo.longitudCm} cm`);