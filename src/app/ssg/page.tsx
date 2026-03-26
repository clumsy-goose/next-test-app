export default function SSGPage() {
  return (
    <div>
      <h1>SSG - Static Site Generation</h1>
      <p>This page is pre-generated at build time.</p>
      <p>Content is identical on every request for maximum performance.</p>

      <section>
        <h2>Static Content</h2>
        <p>This content was generated during the build process and served as static HTML.</p>
        <p>SSG pages are the fastest because they require no server-side computation.</p>
      </section>

      <section>
        <h2>SSG Features</h2>
        <ul>
          <li>Build-time Generation</li>
          <li>Fastest Performance</li>
          <li>CDN Friendly</li>
          <li>SEO Optimized</li>
        </ul>
      </section>

      <section>
        <h2>Use Cases</h2>
        <p>Marketing pages, documentation, blogs with infrequent updates.</p>
      </section>
    </div>
  );
}
