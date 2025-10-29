# Definición de la CLASE 'Estudiante'
class Estudiante:
    # Atributo de CLASE (compartido por todas las instancias)
    escuela = "politecnico internacional"

    # Constructor de la clase
    def __init__(self, nombre, edad):
        # ATRIBUTOS de INSTANCIA
        self.nombre = nombre
        self.edad = edad
        self.calificacion = None
        

    # MÉTODO para asignar una calificación
    def asignar_calificacion(self, nota):
        self.calificacion = nota
        print(f"A {self.nombre} se le ha asignado una nota de {self.calificacion}.")

    # MÉTODO para mostrar información del estudiante
    def mostrar_info(self):
        print(f"Estudiante: {self.nombre}, Edad: {self.edad}, Escuela: {Estudiante.escuela}")

    #METODO para mostrar que no me corre este codigo :((
    def metodo_no_ejecuta_el_java(self):
        print(f"A {self.nombre}, no se ejecuta el codigo en java ;(")

# Creación de OBJETOS
estudiante_a = Estudiante("harold florez", 23)

# Uso de los métodos y acceso a los atributos
estudiante_a.mostrar_info()
estudiante_a.asignar_calificacion(5.0)
estudiante_a.metodo_no_ejecuta_el_java()
