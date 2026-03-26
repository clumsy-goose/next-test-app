// Force dynamic rendering - disable static optimization
export const dynamic = 'force-dynamic';

export default async function SSRPage() {
  const timestamp = new Date().toISOString();
  const randomValue = Math.floor(Math.random() * 10000);
  const serverHash = Math.random().toString(36).substring(7);

  return (
    <div>
      <h1>SSR - Server-Side Rendering</h1>
      <p>This page is rendered on the server for every request.</p>
      <p>Each request produces fresh, dynamic content.</p>

      <section>
        <h2>Dynamic Data</h2>
        <ul>
          <li>Request Time: <span id="timestamp">{timestamp}</span></li>
          <li>Random Value: <span id="random-value">{randomValue}</span></li>
          <li>Server Hash: <span id="server-hash">{serverHash}</span></li>
        </ul>
      </section>

      <section>
        <h2>SSR Features</h2>
        <ul>
          <li>Real-time Rendering</li>
          <li>Dynamic Content</li>
          <li>SEO Friendly</li>
          <li>Server Processing</li>
        </ul>
      </section>
    </div>
  );
}
