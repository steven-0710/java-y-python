# Definición de la CLASE 'Coche'
# Una clase es una plantilla para crear objetos.
class Coche:
    # Constructor de la clase (método especial)
    # Este método se llama al crear un nuevo objeto (instancia) de la clase.
    def __init__(self, marca, modelo, año):
        # ATRIBUTOS: Variables que definen el estado de un objeto.
        # 'self.marca', 'self.modelo' y 'self.año' son los atributos del objeto Coche.
        self.marca = marca
        self.modelo = modelo
        self.año = año
        self.encendido = False # Atributo booleano inicial

    # MÉTODO: Función asociada a la clase que define el comportamiento del objeto.
    def arrancar(self):
        # Cambia el estado del atributo 'encendido'
        self.encendido = True
        print(f"{self.marca} {self.modelo} ha arrancado.")

# Creación de OBJETOS (instancias de la clase Coche)
coche1 = Coche("Toyota", "Corolla", 2020)
coche2 = Coche("Honda", "Civic", 2023)

# Uso de los atributos y métodos de los objetos
print(f"El coche 1 es un {coche1.marca} {coche1.modelo}.")
coche1.arrancar()
print(f"¿Está encendido el coche 2? {coche2.encendido}")