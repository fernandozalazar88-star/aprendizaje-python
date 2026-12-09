/** Etiquetas en español para las categorías de pregunta. */
export const CATEGORY_LABELS: Record<string, string> = {
  basics: 'Básicos',
  syntax: 'Sintaxis',
  logic: 'Lógica',
  variables: 'Variables',
  functions: 'Funciones',
  loops: 'Bucles',
  modules: 'Módulos',
  collections: 'Colecciones',
  errors: 'Errores',
  classes: 'Clases',
}

export function categoryLabel(category: string): string {
  return Object.prototype.hasOwnProperty.call(CATEGORY_LABELS, category)
    ? CATEGORY_LABELS[category]
    : category
}
