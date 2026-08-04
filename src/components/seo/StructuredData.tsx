interface StructuredDataProps {
  /** One JSON-LD object, or an array of them. */
  schema: object | object[];
}

/**
 * Emits JSON-LD in a `<script type="application/ld+json">` tag.
 *
 * The payload is serialised with `JSON.stringify`, and `<` is escaped so a
 * stray character in any content string can never close the script element
 * early. All input comes from this repository's own data files.
 */
export function StructuredData({ schema }: StructuredDataProps) {
  const payload = Array.isArray(schema) ? schema : [schema];

  return (
    <>
      {payload.map((item, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(item).replace(/</g, "\\u003c"),
          }}
        />
      ))}
    </>
  );
}
