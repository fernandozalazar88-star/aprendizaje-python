import type { QuestionData } from '../types/question'
import { LESSONS } from './lessons'

/**
 * Banco de preguntas del quiz.
 * 10 preguntas por nivel, 3 opciones cada una.
 * El texto de las preguntas usa `backticks` para marcar código inline.
 */
const QUESTION_BANK: QuestionData[] = [
  // ───────────────────────────── Nivel 1: Fundamentos ─────────────────────────────
  {
    id: 'l1-q1',
    levelId: 1,
    category: 'variables',
    text: '¿Cuál es la forma correcta de crear una variable llamada `edad` con el valor `25`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'int edad = 25' },
      { id: 2, text: 'edad = 25' },
      { id: 3, text: 'let edad = 25' },
    ],
    correctOptionId: 2,
    explanation: {
      text: 'En Python no hace falta declarar el tipo: escribes el nombre, el signo `=` y el valor. `int edad = 25` es de Java/C y `let` es de JavaScript.',
      examples: [{ type: 'code', title: 'Declaración', content: 'edad = 25\nnombre = "Ana"\nprint(edad)  # 25' }],
    },
    difficulty: 'easy',
  },
  {
    id: 'l1-q2',
    levelId: 1,
    category: 'basics',
    text: '¿Qué tipo de dato es `3.14`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'int' },
      { id: 2, text: 'str' },
      { id: 3, text: 'float' },
    ],
    correctOptionId: 3,
    explanation: {
      text: 'Los números con decimales son `float`. Los enteros son `int` y el texto es `str`.',
    },
    difficulty: 'easy',
  },
  {
    id: 'l1-q3',
    levelId: 1,
    category: 'basics',
    text: '¿Qué imprime `print("Hola" + " mundo")`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'Hola mundo' },
      { id: 2, text: 'Hola+ mundo' },
      { id: 3, text: 'Error' },
    ],
    correctOptionId: 1,
    explanation: {
      text: 'Con cadenas, el operador `+` concatena (une) el texto: `"Hola" + " mundo"` produce `"Hola mundo"`.',
    },
    difficulty: 'easy',
  },
  {
    id: 'l1-q4',
    levelId: 1,
    category: 'syntax',
    text: '¿Cuál es el resultado de `7 // 2`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: '3.5' },
      { id: 2, text: '3' },
      { id: 3, text: '4' },
    ],
    correctOptionId: 2,
    explanation: {
      text: '`//` es la división entera: descarta los decimales. `7 / 2` daría `3.5`.',
    },
    difficulty: 'easy',
  },
  {
    id: 'l1-q5',
    levelId: 1,
    category: 'basics',
    text: '¿Cómo pides un dato al usuario por teclado?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'input()' },
      { id: 2, text: 'print()' },
      { id: 3, text: 'scan()' },
    ],
    correctOptionId: 1,
    explanation: {
      text: '`input()` lee una línea del usuario y devuelve un `str`. `print()` solo muestra texto en pantalla.',
      examples: [{ type: 'code', content: 'nombre = input("¿Cómo te llamas? ")\nprint("Hola", nombre)' }],
    },
    difficulty: 'easy',
  },
  {
    id: 'l1-q6',
    levelId: 1,
    category: 'basics',
    text: '¿Qué imprime `print(len([1, 2, 3]))`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: '[1, 2, 3]' },
      { id: 2, text: '2' },
      { id: 3, text: '3' },
    ],
    correctOptionId: 3,
    explanation: {
      text: '`len()` devuelve la cantidad de elementos de una secuencia. La lista `[1, 2, 3]` tiene 3 elementos.',
    },
    difficulty: 'easy',
  },
  {
    id: 'l1-q7',
    levelId: 1,
    category: 'basics',
    text: '¿Cuál de estos valores es una lista?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: '[1, 2, 3]' },
      { id: 2, text: '(1, 2, 3)' },
      { id: 3, text: '{1, 2, 3}' },
    ],
    correctOptionId: 1,
    explanation: {
      text: 'Los corchetes `[]` crean listas. Los paréntesis `()` crean tuplas y las llaves `{}` crean conjuntos (o diccionarios si tienen pares clave-valor).',
    },
    difficulty: 'easy',
  },
  {
    id: 'l1-q8',
    levelId: 1,
    category: 'syntax',
    text: '¿Qué operador se usa para comparar si dos valores son iguales?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: '=' },
      { id: 2, text: '==' },
      { id: 3, text: '=>' },
    ],
    correctOptionId: 2,
    explanation: {
      text: '`=` asigna un valor a una variable, mientras que `==` compara dos valores y devuelve `True` o `False`.',
    },
    difficulty: 'easy',
  },
  {
    id: 'l1-q9',
    levelId: 1,
    category: 'basics',
    text: '¿Cómo conviertes el texto `"42"` a número entero?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'int(42)' },
      { id: 2, text: 'str("42")' },
      { id: 3, text: 'int("42")' },
    ],
    correctOptionId: 3,
    explanation: {
      text: '`int("42")` convierte la cadena al entero 42. `str()` hace lo contrario (número → texto) e `int(42)` no cambia nada porque 42 ya es entero.',
    },
    difficulty: 'easy',
  },
  {
    id: 'l1-q10',
    levelId: 1,
    category: 'syntax',
    text: '¿Qué imprime `print(2 ** 3)`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: '6' },
      { id: 2, text: '8' },
      { id: 3, text: '9' },
    ],
    correctOptionId: 2,
    explanation: {
      text: '`**` es la potenciación: 2 elevado a 3 es 8. `2 * 3` daría 6.',
    },
    difficulty: 'easy',
  },

  // ───────────────────────────── Nivel 2: Control de flujo ─────────────────────────────
  {
    id: 'l2-q1',
    levelId: 2,
    category: 'logic',
    text: '¿Qué palabra clave inicia una condicional en Python?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'if' },
      { id: 2, text: 'when' },
      { id: 3, text: 'case' },
    ],
    correctOptionId: 1,
    explanation: {
      text: '`if` evalúa una condición; `elif` y `else` completan la estructura.',
      examples: [{ type: 'code', content: 'nota = 8\nif nota >= 7:\n    print("Aprobado")\nelse:\n    print("Reprobado")' }],
    },
    difficulty: 'medium',
  },
  {
    id: 'l2-q2',
    levelId: 2,
    category: 'loops',
    text: '¿Qué números genera `range(5)`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: '1 2 3 4 5' },
      { id: 2, text: '0 1 2 3 4 5' },
      { id: 3, text: '0 1 2 3 4' },
    ],
    correctOptionId: 3,
    explanation: {
      text: '`range(5)` empieza en 0 y excluye el límite: genera 0, 1, 2, 3 y 4.',
    },
    difficulty: 'medium',
  },
  {
    id: 'l2-q3',
    levelId: 2,
    category: 'loops',
    text: '¿Qué hace `break` dentro de un bucle?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'Salta la iteración actual' },
      { id: 2, text: 'Termina el bucle inmediatamente' },
      { id: 3, text: 'Reinicia el bucle' },
    ],
    correctOptionId: 2,
    explanation: {
      text: '`break` sale del bucle por completo. Para saltar solo la iteración actual se usa `continue`.',
    },
    difficulty: 'medium',
  },
  {
    id: 'l2-q4',
    levelId: 2,
    category: 'loops',
    text: '¿Qué imprime `for i in range(3): print(i, end=" ")`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: '0 1 2' },
      { id: 2, text: '1 2 3' },
      { id: 3, text: '0 1 2 3' },
    ],
    correctOptionId: 1,
    explanation: {
      text: 'El bucle se repite para `i = 0`, `1` y `2`. `end=" "` hace que los valores se impriman en la misma línea separados por un espacio.',
    },
    difficulty: 'medium',
  },
  {
    id: 'l2-q5',
    levelId: 2,
    category: 'basics',
    text: '¿Cómo accedes al primer elemento de la lista `nums`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'nums[1]' },
      { id: 2, text: 'nums.first()' },
      { id: 3, text: 'nums[0]' },
    ],
    correctOptionId: 3,
    explanation: {
      text: 'Los índices en Python empiezan en 0, así que el primer elemento es `nums[0]`.',
    },
    difficulty: 'medium',
  },
  {
    id: 'l2-q6',
    levelId: 2,
    category: 'basics',
    text: '¿Qué estructura de datos guarda pares clave-valor?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'list' },
      { id: 2, text: 'dict' },
      { id: 3, text: 'int' },
    ],
    correctOptionId: 2,
    explanation: {
      text: 'Un diccionario (`dict`) asocia claves con valores, por ejemplo `{"nombre": "Ana", "edad": 30}`.',
    },
    difficulty: 'medium',
  },
  {
    id: 'l2-q7',
    levelId: 2,
    category: 'basics',
    text: '¿Qué imprime `x = [10, 20, 30]; print(x[-1])`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: '10' },
      { id: 2, text: 'Error' },
      { id: 3, text: '30' },
    ],
    correctOptionId: 3,
    explanation: {
      text: 'Los índices negativos cuentan desde el final: `-1` es el último elemento, `-2` el penúltimo, etc.',
    },
    difficulty: 'medium',
  },
  {
    id: 'l2-q8',
    levelId: 2,
    category: 'logic',
    text: '¿Cuál es el operador lógico para «y» (ambas condiciones)?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'and' },
      { id: 2, text: 'or' },
      { id: 3, text: 'not' },
    ],
    correctOptionId: 1,
    explanation: {
      text: '`and` exige que ambas condiciones sean verdaderas. `or` basta con que una lo sea y `not` niega una condición.',
    },
    difficulty: 'medium',
  },
  {
    id: 'l2-q9',
    levelId: 2,
    category: 'loops',
    text: '¿Qué hace `continue` dentro de un bucle?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'Termina el bucle' },
      { id: 2, text: 'Repite la misma iteración' },
      { id: 3, text: 'Salta a la siguiente iteración' },
    ],
    correctOptionId: 3,
    explanation: {
      text: '`continue` omite el resto del bloque en esa vuelta y pasa a la siguiente iteración.',
    },
    difficulty: 'medium',
  },
  {
    id: 'l2-q10',
    levelId: 2,
    category: 'logic',
    text: '¿Qué imprime?\n`if 3 > 5: print("A")`\n`else: print("B")`',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'A' },
      { id: 2, text: 'B' },
      { id: 3, text: 'No imprime nada' },
    ],
    correctOptionId: 2,
    explanation: {
      text: '`3 > 5` es falso (`False`), así que se ejecuta el bloque `else` e imprime `B`.',
    },
    difficulty: 'medium',
  },

  // ───────────────────────────── Nivel 3: Funciones y estructuras ─────────────────────────────
  {
    id: 'l3-q1',
    levelId: 3,
    category: 'functions',
    text: '¿Qué palabra clave define una función?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'func' },
      { id: 2, text: 'def' },
      { id: 3, text: 'function' },
    ],
    correctOptionId: 2,
    explanation: {
      text: '`def nombre(parámetros):` define una función. `func` es de Go y `function` de JavaScript.',
      examples: [{ type: 'code', content: 'def saludar(nombre):\n    return f"Hola, {nombre}"' }],
    },
    difficulty: 'hard',
  },
  {
    id: 'l3-q2',
    levelId: 3,
    category: 'functions',
    text: '¿Qué devuelve una función que no tiene `return`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'None' },
      { id: 2, text: '0' },
      { id: 3, text: 'False' },
    ],
    correctOptionId: 1,
    explanation: {
      text: 'Sin `return` explícito, Python devuelve `None`, que representa la ausencia de valor.',
    },
    difficulty: 'hard',
  },
  {
    id: 'l3-q3',
    levelId: 3,
    category: 'functions',
    text: '¿Qué imprime `def doble(x): return x * 2` seguido de `print(doble(5))`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: '5' },
      { id: 2, text: '25' },
      { id: 3, text: '10' },
    ],
    correctOptionId: 3,
    explanation: {
      text: '`doble(5)` retorna `5 * 2`, es decir 10.',
    },
    difficulty: 'hard',
  },
  {
    id: 'l3-q4',
    levelId: 3,
    category: 'logic',
    text: '¿Cómo se maneja un posible error al dividir entre cero?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'if / else' },
      { id: 2, text: 'try / except' },
      { id: 3, text: 'error / catch' },
    ],
    correctOptionId: 2,
    explanation: {
      text: '`try` intenta el código y `except` captura la excepción, por ejemplo `ZeroDivisionError`. `catch` es de JavaScript.',
      examples: [{ type: 'code', content: 'try:\n    resultado = 10 / 0\nexcept ZeroDivisionError:\n    print("No se puede dividir entre cero")' }],
    },
    difficulty: 'hard',
  },
  {
    id: 'l3-q5',
    levelId: 3,
    category: 'syntax',
    text: '¿Qué genera `[x * 2 for x in range(3)]`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: '[2, 4, 6]' },
      { id: 2, text: '[0, 1, 2]' },
      { id: 3, text: '[0, 2, 4]' },
    ],
    correctOptionId: 3,
    explanation: {
      text: 'Es una comprensión de listas: para `x` = 0, 1 y 2 aplica `x * 2`, dando `[0, 2, 4]`.',
    },
    difficulty: 'hard',
  },
  {
    id: 'l3-q6',
    levelId: 3,
    category: 'basics',
    text: '¿Qué método agrega un elemento al final de una lista?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'append()' },
      { id: 2, text: 'add()' },
      { id: 3, text: 'push()' },
    ],
    correctOptionId: 1,
    explanation: {
      text: '`lista.append(x)` añade al final. `add()` es de conjuntos y `push` no existe en Python.',
    },
    difficulty: 'hard',
  },
  {
    id: 'l3-q7',
    levelId: 3,
    category: 'basics',
    text: '¿Qué estructura NO permite elementos duplicados?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'list' },
      { id: 2, text: 'tuple' },
      { id: 3, text: 'set' },
    ],
    correctOptionId: 3,
    explanation: {
      text: 'Un conjunto (`set`) guarda solo elementos únicos. Listas y tuplas sí permiten duplicados.',
    },
    difficulty: 'hard',
  },
  {
    id: 'l3-q8',
    levelId: 3,
    category: 'modules',
    text: '¿Cómo importas solo `sqrt` del módulo `math`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'import math.sqrt' },
      { id: 2, text: 'from math import sqrt' },
      { id: 3, text: 'import sqrt from math' },
    ],
    correctOptionId: 2,
    explanation: {
      text: '`from módulo import nombre` trae solo lo que necesitas. También existe `import math`, que se usaría como `math.sqrt()`.',
    },
    difficulty: 'hard',
  },
  {
    id: 'l3-q9',
    levelId: 3,
    category: 'basics',
    text: '¿Qué imprime `d = {"a": 1}; print(d["a"])`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: '"a"' },
      { id: 2, text: '1' },
      { id: 3, text: 'Error' },
    ],
    correctOptionId: 2,
    explanation: {
      text: '`d["a"]` accede al valor asociado a la clave `"a"`, que es 1. Sin comillas (`d[a]`) buscaría una variable llamada `a` y daría error.',
    },
    difficulty: 'hard',
  },
  {
    id: 'l3-q10',
    levelId: 3,
    category: 'basics',
    text: '¿Qué significa que las cadenas (`str`) sean inmutables?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'No se pueden modificar en su lugar' },
      { id: 2, text: 'No se pueden concatenar' },
      { id: 3, text: 'Solo admiten minúsculas' },
    ],
    correctOptionId: 1,
    explanation: {
      text: 'Puedes crear una cadena nueva, pero no cambiar la original: `s.upper()` devuelve otra cadena sin modificar `s`.',
    },
    difficulty: 'hard',
  },

  // ───────────────────────────── Nivel 4: Estructuras de datos ─────────────────────────────
  {
    id: 'l4-q1',
    levelId: 4,
    category: 'collections',
    text: '¿Qué estructura de datos crea `(1, 2, 3)`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'list' },
      { id: 2, text: 'set' },
      { id: 3, text: 'tuple' },
    ],
    correctOptionId: 3,
    explanation: {
      text: 'Los paréntesis crean una tupla: parecida a una lista, pero inmutable. Una lista usa corchetes `[1, 2, 3]` y un conjunto llaves `{1, 2, 3}`.',
    },
    difficulty: 'hard',
  },
  {
    id: 'l4-q2',
    levelId: 4,
    category: 'collections',
    text: '¿Qué método elimina y devuelve el último elemento de una lista?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'pop()' },
      { id: 2, text: 'remove()' },
      { id: 3, text: 'delete()' },
    ],
    correctOptionId: 1,
    explanation: {
      text: '`lista.pop()` quita el último elemento y lo devuelve. `remove(x)` elimina por valor, no por posición.',
    },
    difficulty: 'hard',
  },
  {
    id: 'l4-q3',
    levelId: 4,
    category: 'collections',
    text: '¿Qué imprime `print([1, 2, 3][1:3])`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: '[1, 2]' },
      { id: 2, text: '[2]' },
      { id: 3, text: '[2, 3]' },
    ],
    correctOptionId: 3,
    explanation: {
      text: 'El slicing `[1:3]` toma desde el índice 1 hasta el 3 sin incluirlo: los elementos en posiciones 1 y 2.',
    },
    difficulty: 'hard',
  },
  {
    id: 'l4-q4',
    levelId: 4,
    category: 'collections',
    text: '¿Cómo obtienes todas las claves de un diccionario `d`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'd.items()' },
      { id: 2, text: 'd.keys()' },
      { id: 3, text: 'd.values()' },
    ],
    correctOptionId: 2,
    explanation: {
      text: '`d.keys()` devuelve las claves, `d.values()` los valores y `d.items()` los pares (clave, valor).',
    },
    difficulty: 'hard',
  },
  {
    id: 'l4-q5',
    levelId: 4,
    category: 'collections',
    text: '¿Qué imprime `print(len({"a": 1, "b": 2}))`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: '1' },
      { id: 2, text: '2' },
      { id: 3, text: '4' },
    ],
    correctOptionId: 2,
    explanation: {
      text: '`len()` sobre un diccionario cuenta sus pares clave-valor: hay 2.',
    },
    difficulty: 'hard',
  },
  {
    id: 'l4-q6',
    levelId: 4,
    category: 'collections',
    text: '¿Qué estructura es ideal para eliminar duplicados de una lista?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'set' },
      { id: 2, text: 'str' },
      { id: 3, text: 'tuple' },
    ],
    correctOptionId: 1,
    explanation: {
      text: 'Un conjunto (`set`) guarda solo valores únicos: `set(lista)` elimina duplicados, aunque pierde el orden original.',
    },
    difficulty: 'hard',
  },
  {
    id: 'l4-q7',
    levelId: 4,
    category: 'syntax',
    text: '¿Qué imprime `print("python".upper())`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'python' },
      { id: 2, text: 'Python' },
      { id: 3, text: 'PYTHON' },
    ],
    correctOptionId: 3,
    explanation: {
      text: '`upper()` devuelve una nueva cadena en mayúsculas. `capitalize()` daría `Python`.',
    },
    difficulty: 'hard',
  },
  {
    id: 'l4-q8',
    levelId: 4,
    category: 'collections',
    text: '¿Cómo accedes al valor de la clave `edad` sin que falle si no existe?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'persona["edad"]' },
      { id: 2, text: 'persona.get("edad")' },
      { id: 3, text: 'persona.edad()' },
    ],
    correctOptionId: 2,
    explanation: {
      text: '`get()` devuelve `None` (o un valor por defecto) si la clave no existe; los corchetes lanzan `KeyError`.',
    },
    difficulty: 'hard',
  },
  {
    id: 'l4-q9',
    levelId: 4,
    category: 'collections',
    text: '¿Qué hace `lista.sort()`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'Devuelve una copia ordenada' },
      { id: 2, text: 'Ordena la lista en su lugar' },
      { id: 3, text: 'Invierte la lista' },
    ],
    correctOptionId: 2,
    explanation: {
      text: '`sort()` modifica la lista original y devuelve `None`. `sorted(lista)` devuelve una copia ordenada.',
    },
    difficulty: 'hard',
  },
  {
    id: 'l4-q10',
    levelId: 4,
    category: 'basics',
    text: '¿Qué imprime `print(list(range(3)))`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: '[0, 1, 2]' },
      { id: 2, text: '[1, 2, 3]' },
      { id: 3, text: '[0, 1, 2, 3]' },
    ],
    correctOptionId: 1,
    explanation: {
      text: '`range(3)` genera 0, 1 y 2; `list()` lo convierte en lista.',
    },
    difficulty: 'hard',
  },

  // ───────────────────────────── Nivel 5: Python avanzado ─────────────────────────────
  {
    id: 'l5-q1',
    levelId: 5,
    category: 'errors',
    text: '¿Qué excepción lanza `int("abc")`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'TypeError' },
      { id: 2, text: 'ValueError' },
      { id: 3, text: 'SyntaxError' },
    ],
    correctOptionId: 2,
    explanation: {
      text: 'El texto no se puede convertir a entero: `ValueError`. `TypeError` aparecería, por ejemplo, con `int(None)`.',
    },
    difficulty: 'hard',
  },
  {
    id: 'l5-q2',
    levelId: 5,
    category: 'loops',
    text: '¿Qué hace `enumerate(["a", "b"])`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'Solo devuelve índices' },
      { id: 2, text: 'Pares (índice, valor)' },
      { id: 3, text: 'Invierte la lista' },
    ],
    correctOptionId: 2,
    explanation: {
      text: 'Genera `(0, "a")`, `(1, "b")`… ideal para `for i, valor in enumerate(lista)`.',
    },
    difficulty: 'hard',
  },
  {
    id: 'l5-q3',
    levelId: 5,
    category: 'collections',
    text: '¿Qué imprime `print([1, 2] + [3])`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: '[1, 2, 3]' },
      { id: 2, text: '[1, 2, [3]]' },
      { id: 3, text: 'Error' },
    ],
    correctOptionId: 1,
    explanation: {
      text: '`+` concatena listas y devuelve una nueva.',
    },
    difficulty: 'hard',
  },
  {
    id: 'l5-q4',
    levelId: 5,
    category: 'classes',
    text: '¿Qué palabra clave crea una clase?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'struct' },
      { id: 2, text: 'def' },
      { id: 3, text: 'class' },
    ],
    correctOptionId: 3,
    explanation: {
      text: '`class Perro:` define una clase. `def` define funciones.',
    },
    difficulty: 'hard',
  },
  {
    id: 'l5-q5',
    levelId: 5,
    category: 'classes',
    text: '¿Qué método se ejecuta al crear un objeto de una clase?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: '__del__' },
      { id: 2, text: '__init__' },
      { id: 3, text: '__str__' },
    ],
    correctOptionId: 2,
    explanation: {
      text: '`__init__` inicializa el objeto cuando haces `Perro(...)`. `__str__` define cómo se imprime y `__del__` se llama al destruirlo.',
    },
    difficulty: 'hard',
  },
  {
    id: 'l5-q6',
    levelId: 5,
    category: 'functions',
    text: '¿Qué es un generador en Python?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'Una función que produce valores uno a uno con yield' },
      { id: 2, text: 'Una lista muy grande' },
      { id: 3, text: 'Un bucle infinito' },
    ],
    correctOptionId: 1,
    explanation: {
      text: 'Un generador produce valores bajo demanda con `yield`, sin guardar todo en memoria.',
    },
    difficulty: 'hard',
  },
  {
    id: 'l5-q7',
    levelId: 5,
    category: 'functions',
    text: '¿Qué hace `lambda x: x + 1`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'Define una función anónima que suma 1' },
      { id: 2, text: 'Crea una variable llamada lambda' },
      { id: 3, text: 'Suma 1 a una lista' },
    ],
    correctOptionId: 1,
    explanation: {
      text: 'Una `lambda` es una función anónima de una sola expresión, equivalente a `def f(x): return x + 1`.',
    },
    difficulty: 'hard',
  },
  {
    id: 'l5-q8',
    levelId: 5,
    category: 'basics',
    text: '¿Qué imprime `print(len("hola"))`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: '3' },
      { id: 2, text: '4' },
      { id: 3, text: '5' },
    ],
    correctOptionId: 2,
    explanation: {
      text: '`len()` cuenta los caracteres de la cadena: `hola` tiene 4.',
    },
    difficulty: 'hard',
  },
  {
    id: 'l5-q9',
    levelId: 5,
    category: 'modules',
    text: '¿Qué significa `if __name__ == "__main__":`?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'Ejecuta el bloque solo si el script se corre directamente' },
      { id: 2, text: 'Importa el módulo main' },
      { id: 3, text: 'Siempre ejecuta el bloque' },
    ],
    correctOptionId: 1,
    explanation: {
      text: 'Al ejecutar el archivo directamente, `__name__` vale `"__main__"`; si se importa como módulo, vale su nombre y el bloque no corre.',
    },
    difficulty: 'hard',
  },
  {
    id: 'l5-q10',
    levelId: 5,
    category: 'modules',
    text: '¿Qué módulo es útil para trabajar con rutas y archivos?',
    type: 'multiple_choice',
    options: [
      { id: 1, text: 'random' },
      { id: 2, text: 'math' },
      { id: 3, text: 'pathlib' },
    ],
    correctOptionId: 3,
    explanation: {
      text: '`pathlib` ofrece `Path` para manejar rutas de forma legible y multiplataforma. `random` y `math` sirven para otras cosas.',
    },
    difficulty: 'hard',
  },
]

/**
 * Combina el banco con su material de apoyo: pista previa y ejemplo de código
 * posterior. Si la pregunta ya traía ejemplos propios, se respetan.
 */
export const QUESTIONS: QuestionData[] = QUESTION_BANK.map((question) => {
  const lesson = LESSONS[question.id]
  if (!lesson) return question

  const ownExamples = question.explanation.examples
  return {
    ...question,
    hint: lesson.hint,
    explanation: {
      ...question.explanation,
      examples: ownExamples?.length ? ownExamples : [lesson.example],
    },
  }
})

export function getQuestionsByLevel(levelId: number): QuestionData[] {
  return QUESTIONS.filter((question) => question.levelId === levelId)
}
