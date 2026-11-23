type JsonLdProps = {
  data: Record<string, unknown>;
};

// structured data for search engines, "<" is escaped so the content can never close the script tag
function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export { JsonLd };
