type JsonLdProps = {
  data: Record<string, unknown>;
};

/** Renders one JSON-LD block in the server HTML. `<` is escaped to prevent script injection. */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
