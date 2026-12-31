const tokenPattern =
  /("[^"]*")|\b(from|import|True|False|None|print)\b|(\w+)(?=\()/g

/** Python with light syntax colors, enough for the short samples here. */
export function PythonCode({ code }: { code: string }) {
  const parts = []
  let end = 0

  for (const match of code.matchAll(tokenPattern)) {
    const [text, string, keyword] = match
    const color = string
      ? "text-(--code-string)"
      : keyword
        ? "text-(--code-keyword)"
        : "text-(--code-call)"
    parts.push(
      code.slice(end, match.index),
      <span key={match.index} className={color}>
        {text}
      </span>
    )
    end = match.index + text.length
  }
  parts.push(code.slice(end))

  return <>{parts}</>
}
