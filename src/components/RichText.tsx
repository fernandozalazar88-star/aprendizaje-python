interface RichTextProps {
  text: string
}

/**
 * Renderiza texto con código inline: los fragmentos entre backticks
 * (`print(x)`) se muestran como <code>.
 */
export function RichText({ text }: RichTextProps) {
  const parts = text.split('`')
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? <code key={index}>{part}</code> : <span key={index}>{part}</span>,
      )}
    </>
  )
}
