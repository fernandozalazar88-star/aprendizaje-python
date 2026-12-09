import type { Example } from '../types/question'

/**
 * Material de apoyo por pregunta:
 * - `hint`: explicación conceptual que se puede leer ANTES de responder.
 *   No contiene ejemplos ni revela la opción correcta.
 * - `example`: ejemplo de código que se muestra DESPUÉS de responder.
 */
export interface Lesson {
  hint: string
  example: Example
}

export const LESSONS: Record<string, Lesson> = {
  // ───────────────────────────── Nivel 1 ─────────────────────────────
  'l1-q1': {
    hint: 'En Python las variables se crean al asignarles un valor: no hace falta declarar el tipo, porque se deduce del propio valor.',
    example: {
      type: 'code',
      content: 'edad = 25\nnombre = "Ana"\nprint(edad, nombre)  # 25 Ana',
    },
  },
  'l1-q2': {
    hint: 'Todo valor en Python tiene un tipo. Los números enteros, los números con parte decimal y el texto son tipos distintos entre sí.',
    example: {
      type: 'code',
      content: 'print(type(3.14))   # <class \'float\'>\nprint(type(3))      # <class \'int\'>\nprint(type("3.14")) # <class \'str\'>',
    },
  },
  'l1-q3': {
    hint: 'Con cadenas de texto, el operador + no suma: concatena, es decir, une el contenido de ambas cadenas.',
    example: {
      type: 'code',
      content: 'saludo = "Hola" + " mundo"\nprint(saludo)  # Hola mundo',
    },
  },
  'l1-q4': {
    hint: 'Python tiene dos divisiones: una devuelve el resultado con decimales y otra solo la parte entera. Piensa cuántas veces cabe 2 en 7 sin pasarse.',
    example: {
      type: 'code',
      content: 'print(7 / 2)   # 3.5 (división normal)\nprint(7 // 2)  # 3 (parte entera)\nprint(7 % 2)   # 1 (resto)',
    },
  },
  'l1-q5': {
    hint: 'Necesitas una función incorporada que lea lo que el usuario escribe por teclado y lo devuelva como texto.',
    example: {
      type: 'code',
      content: 'nombre = input("¿Cómo te llamas? ")\nprint("Hola,", nombre)',
    },
  },
  'l1-q6': {
    hint: 'Existe una función incorporada que cuenta cuántos elementos tiene una secuencia, ya sea texto, lista o tupla.',
    example: {
      type: 'code',
      content: 'print(len([1, 2, 3]))  # 3\nprint(len("hola"))      # 4',
    },
  },
  'l1-q7': {
    hint: 'Cada tipo de colección usa sus propios delimitadores: corchetes, paréntesis o llaves. La lista es la colección ordenada y modificable.',
    example: {
      type: 'code',
      content: 'lista = [1, 2, 3]\ntupla = (1, 2, 3)\nconjunto = {1, 2, 3}\nprint(type(lista), type(tupla), type(conjunto))',
    },
  },
  'l1-q8': {
    hint: 'Un operador asigna un valor a una variable y otro compara dos valores devolviendo True o False.',
    example: {
      type: 'code',
      content: 'edad = 20\nif edad == 20:\n    print("Tiene 20 años")',
    },
  },
  'l1-q9': {
    hint: 'Para cambiar de texto a número se usa una función de conversión. El valor "42" está entre comillas: es texto, no un número.',
    example: {
      type: 'code',
      content: 'numero = int("42")\nprint(numero + 1)    # 43\nprint(str(42) + "1") # "421"',
    },
  },
  'l1-q10': {
    hint: 'La multiplicación repetida tiene un operador propio, distinto del de multiplicar: 2 ** 3 significa 2 × 2 × 2.',
    example: {
      type: 'code',
      content: 'print(2 ** 3)  # 8\nprint(2 * 3)   # 6',
    },
  },

  // ───────────────────────────── Nivel 2 ─────────────────────────────
  'l2-q1': {
    hint: 'Las condicionales en Python usan una palabra clave seguida de una condición y dos puntos, con el bloque indentado debajo.',
    example: {
      type: 'code',
      content: 'if 10 > 5:\n    print("10 es mayor")\nelse:\n    print("10 no es mayor")',
    },
  },
  'l2-q2': {
    hint: 'range() recibe un límite y empieza a contar desde el primer número natural, sin incluir nunca ese límite.',
    example: {
      type: 'code',
      content: 'print(list(range(5)))   # [0, 1, 2, 3, 4]\nprint(list(range(1, 6))) # [1, 2, 3, 4, 5]',
    },
  },
  'l2-q3': {
    hint: 'Dentro de un bucle hay dos palabras clave para alterar el flujo: una corta el bucle entero y otra solo omite la vuelta actual.',
    example: {
      type: 'code',
      content: 'for numero in range(10):\n    if numero == 3:\n        break\n    print(numero)  # 0 1 2',
    },
  },
  'l2-q4': {
    hint: 'range(3) genera tres valores empezando en cero. El parámetro end=" " solo evita el salto de línea entre impresiones.',
    example: {
      type: 'code',
      content: 'for i in range(3):\n    print(i, end=" ")\n# 0 1 2',
    },
  },
  'l2-q5': {
    hint: 'Python numera las posiciones de una secuencia desde cero, no desde uno.',
    example: {
      type: 'code',
      content: 'nums = [10, 20, 30]\nprint(nums[0])  # 10\nprint(nums[2])  # 30',
    },
  },
  'l2-q6': {
    hint: 'Algunas colecciones guardan solo valores y otras asocian una clave a cada valor, como un diccionario de palabras y definiciones.',
    example: {
      type: 'code',
      content: 'persona = {"nombre": "Ana", "edad": 30}\nprint(persona["nombre"])  # Ana',
    },
  },
  'l2-q7': {
    hint: 'Además de índices positivos, Python acepta índices negativos para contar desde el final de la secuencia.',
    example: {
      type: 'code',
      content: 'x = [10, 20, 30]\nprint(x[-1])  # 30\nprint(x[-2])  # 20',
    },
  },
  'l2-q8': {
    hint: 'Los operadores lógicos combinan condiciones: uno exige que todas se cumplan, otro basta con que una se cumpla y otro niega una condición.',
    example: {
      type: 'code',
      content: 'edad = 20\ntiene_entrada = True\nif edad >= 18 and tiene_entrada:\n    print("Puede pasar")',
    },
  },
  'l2-q9': {
    hint: 'En un bucle puedes saltarte el resto de una vuelta sin terminar el bucle completo: esa es la diferencia con break.',
    example: {
      type: 'code',
      content: 'for numero in range(5):\n    if numero % 2 == 0:\n        continue\n    print(numero)  # 1 3',
    },
  },
  'l2-q10': {
    hint: 'La condición 3 > 5 es falsa, así que se ejecuta el bloque alternativo al if.',
    example: {
      type: 'code',
      content: 'if 3 > 5:\n    print("A")\nelse:\n    print("B")  # B',
    },
  },

  // ───────────────────────────── Nivel 3 ─────────────────────────────
  'l3-q1': {
    hint: 'Cada construcción del lenguaje tiene su palabra clave: las funciones se declaran con una palabra propia, distinta de class o if.',
    example: {
      type: 'code',
      content: 'def saludar(nombre):\n    return f"Hola, {nombre}"\n\nprint(saludar("Ana"))',
    },
  },
  'l3-q2': {
    hint: 'Cuando una función no devuelve nada de forma explícita, Python devuelve un valor especial que representa la ausencia de valor.',
    example: {
      type: 'code',
      content: 'def sin_return():\n    print("Hola")\n\nresultado = sin_return()\nprint(resultado)  # None',
    },
  },
  'l3-q3': {
    hint: 'Sigue el valor: el argumento entra en la función, se le aplica la operación y se devuelve el resultado.',
    example: {
      type: 'code',
      content: 'def doble(x):\n    return x * 2\n\nprint(doble(5))  # 10',
    },
  },
  'l3-q4': {
    hint: 'Para errores que ocurren en tiempo de ejecución se usa un bloque que intenta el código y otro que captura la excepción.',
    example: {
      type: 'code',
      content: 'try:\n    print(10 / 0)\nexcept ZeroDivisionError:\n    print("No se puede dividir entre cero")',
    },
  },
  'l3-q5': {
    hint: 'Una comprensión de listas aplica una expresión a cada elemento de un rango y guarda los resultados en una lista nueva. range(3) da 0, 1 y 2.',
    example: {
      type: 'code',
      content: 'print([x * 2 for x in range(3)])  # [0, 2, 4]',
    },
  },
  'l3-q6': {
    hint: 'Las listas tienen métodos propios. Para añadir al final se usa uno cuyo nombre se parece a "añadir"; push es de otros lenguajes.',
    example: {
      type: 'code',
      content: 'frutas = ["manzana"]\nfrutas.append("pera")\nprint(frutas)  # [\'manzana\', \'pera\']',
    },
  },
  'l3-q7': {
    hint: 'Cada colección tiene sus reglas: la única que rechaza elementos repetidos se escribe con llaves y no tiene claves.',
    example: {
      type: 'code',
      content: 'print({1, 2, 2, 3})  # {1, 2, 3}\nprint([1, 2, 2, 3])  # [1, 2, 2, 3]',
    },
  },
  'l3-q8': {
    hint: 'Hay dos formas de importar: traer el módulo completo o traer un nombre concreto desde un módulo. Aquí piden lo segundo.',
    example: {
      type: 'code',
      content: 'from math import sqrt\nprint(sqrt(16))  # 4.0',
    },
  },
  'l3-q9': {
    hint: 'Para leer un valor de un diccionario se usa su clave entre corchetes. La clave es el texto "a", no una variable llamada a.',
    example: {
      type: 'code',
      content: 'd = {"a": 1}\nprint(d["a"])  # 1',
    },
  },
  'l3-q10': {
    hint: 'Inmutable significa que el valor no cambia: cualquier operación que parezca modificarlo crea un valor nuevo.',
    example: {
      type: 'code',
      content: 's = "hola"\nt = s.upper()\nprint(s)  # hola (sigue igual)\nprint(t)  # HOLA (nueva cadena)',
    },
  },

  // ───────────────────────────── Nivel 4 ─────────────────────────────
  'l4-q1': {
    hint: 'Los paréntesis agrupan valores, pero con varios elementos separados por comas crean una colección ordenada e inmutable.',
    example: {
      type: 'code',
      content: 'tupla = (1, 2, 3)\nprint(tupla[0])  # 1\n# tupla[0] = 9  # TypeError: es inmutable',
    },
  },
  'l4-q2': {
    hint: 'Los métodos de lista dicen lo que hacen: uno elimina por valor, otro por posición y devuelve el elemento. El que actúa sobre el último es el de "sacar".',
    example: {
      type: 'code',
      content: 'pila = [1, 2, 3]\nultimo = pila.pop()\nprint(ultimo)  # 3\nprint(pila)    # [1, 2]',
    },
  },
  'l4-q3': {
    hint: 'El slicing [inicio:fin] incluye el inicio y excluye el fin, así que [1:3] toma las posiciones 1 y 2.',
    example: {
      type: 'code',
      content: 'lista = [1, 2, 3, 4]\nprint(lista[1:3])  # [2, 3]\nprint(lista[:2])   # [1, 2]\nprint(lista[2:])   # [3, 4]',
    },
  },
  'l4-q4': {
    hint: 'Un diccionario expone tres vistas: una para las claves, otra para los valores y otra para los pares completos.',
    example: {
      type: 'code',
      content: 'd = {"a": 1, "b": 2}\nprint(list(d.keys()))   # [\'a\', \'b\']\nprint(list(d.values())) # [1, 2]\nprint(list(d.items()))  # [(\'a\', 1), (\'b\', 2)]',
    },
  },
  'l4-q5': {
    hint: 'len() cuenta los elementos. En un diccionario, cada par clave-valor cuenta como un elemento.',
    example: {
      type: 'code',
      content: 'd = {"a": 1, "b": 2}\nprint(len(d))  # 2',
    },
  },
  'l4-q6': {
    hint: 'Busca la colección que no admite repetidos: al convertir una lista en ella, los duplicados desaparecen.',
    example: {
      type: 'code',
      content: 'valores = [1, 2, 2, 3, 3, 3]\nprint(list(set(valores)))  # [1, 2, 3]',
    },
  },
  'l4-q7': {
    hint: 'Los métodos de cadena devuelven una cadena nueva: uno pasa todo a mayúsculas y otro solo la primera letra.',
    example: {
      type: 'code',
      content: 'texto = "python"\nprint(texto.upper())      # PYTHON\nprint(texto.capitalize()) # Python',
    },
  },
  'l4-q8': {
    hint: 'Los corchetes fallan si la clave no existe; existe un método que devuelve None o un valor por defecto en ese caso.',
    example: {
      type: 'code',
      content: 'persona = {"nombre": "Ana"}\nprint(persona.get("edad"))    # None\nprint(persona.get("edad", 0)) # 0',
    },
  },
  'l4-q9': {
    hint: 'Hay dos formas de ordenar: una función que devuelve una copia y un método que modifica la lista original. El método no devuelve la lista.',
    example: {
      type: 'code',
      content: 'numeros = [3, 1, 2]\nnumeros.sort()\nprint(numeros)        # [1, 2, 3]\nprint(sorted([3, 1])) # [1, 3] (copia)',
    },
  },
  'l4-q10': {
    hint: 'range() no es una lista, pero se puede convertir a lista para ver todos sus valores de una vez.',
    example: {
      type: 'code',
      content: 'print(range(3))        # range(0, 3)\nprint(list(range(3)))  # [0, 1, 2]',
    },
  },

  // ───────────────────────────── Nivel 5 ─────────────────────────────
  'l5-q1': {
    hint: 'Hay excepciones distintas para tipos incompatibles y para valores del tipo correcto pero inválidos. int() acepta texto, pero no cualquier texto.',
    example: {
      type: 'code',
      content: 'try:\n    int("abc")\nexcept ValueError as error:\n    print(type(error).__name__, error)  # ValueError ...',
    },
  },
  'l5-q2': {
    hint: 'Cuando necesitas a la vez la posición y el elemento de una secuencia, existe una función que genera ambos en cada vuelta.',
    example: {
      type: 'code',
      content: 'for indice, valor in enumerate(["a", "b"]):\n    print(indice, valor)\n# 0 a\n# 1 b',
    },
  },
  'l5-q3': {
    hint: 'El operador + entre listas no suma números: une dos secuencias en una nueva.',
    example: {
      type: 'code',
      content: 'print([1, 2] + [3])  # [1, 2, 3]\nprint([1] * 3)      # [1, 1, 1]',
    },
  },
  'l5-q4': {
    hint: 'Los bloques del lenguaje se introducen con palabras clave: def para funciones y otra palabra distinta para definir tipos de objeto.',
    example: {
      type: 'code',
      content: 'class Perro:\n    def __init__(self, nombre):\n        self.nombre = nombre\n\nperro = Perro("Rex")\nprint(perro.nombre)  # Rex',
    },
  },
  'l5-q5': {
    hint: 'Los métodos especiales empiezan y terminan con doble guion bajo. Uno de ellos se llama automáticamente al crear el objeto para inicializar sus datos.',
    example: {
      type: 'code',
      content: 'class Saludo:\n    def __init__(self, nombre):\n        self.nombre = nombre\n\ns = Saludo("Ana")\nprint(s.nombre)  # Ana',
    },
  },
  'l5-q6': {
    hint: 'Hay funciones que no devuelven todo a la vez: entregan valores a medida que se piden, uno por uno.',
    example: {
      type: 'code',
      content: 'def contar_hasta(n):\n    for i in range(n):\n        yield i\n\nfor numero in contar_hasta(3):\n    print(numero)  # 0 1 2',
    },
  },
  'l5-q7': {
    hint: 'Es una forma corta de escribir una función pequeña sin nombre, con parámetros y una única expresión.',
    example: {
      type: 'code',
      content: 'sumar_uno = lambda x: x + 1\nprint(sumar_uno(4))  # 5',
    },
  },
  'l5-q8': {
    hint: 'len() funciona con texto contando cada carácter, no cada palabra.',
    example: {
      type: 'code',
      content: 'print(len("hola"))        # 4\nprint(len("hola mundo"))  # 10',
    },
  },
  'l5-q9': {
    hint: 'Un archivo .py puede ejecutarse directamente o importarse desde otro. Python da un nombre especial al primero y el nombre del módulo al segundo.',
    example: {
      type: 'code',
      content: '# archivo app.py\ndef main():\n    print("Ejecutando")\n\nif __name__ == "__main__":\n    main()\n# python app.py -> Ejecutando\n# import app   -> no imprime nada',
    },
  },
  'l5-q10': {
    hint: 'Para rutas y archivos hay módulos del sistema; los otros dos sirven para matemáticas y números aleatorios.',
    example: {
      type: 'code',
      content: 'from pathlib import Path\n\nruta = Path(".") / "archivo.txt"\nprint(ruta)\nprint(ruta.name)  # archivo.txt',
    },
  },
}
