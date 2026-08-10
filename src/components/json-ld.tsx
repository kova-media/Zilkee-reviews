/**
 * Emits a single JSON-LD graph. React escapes the string content, so
 * the payload is passed through `dangerouslySetInnerHTML` with the one
 * character that can break out of a script context neutralised.
 */
export function JsonLd({ graph }: { graph: string }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: graph.replace(/</g, "\\u003c") }}
    />
  );
}
