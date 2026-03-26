// Configure ISR to revalidate every 10 seconds
export const revalidate = 10;

async function getISRData() {
  return {
    buildTime: new Date().toISOString(),
    cacheStatus: 'cached for 10 seconds',
  };
}

export default async function ISRPage() {
  const data = await getISRData();

  return (
    <div>
      <h1>ISR - Incremental Static Regeneration</h1>
      <p>This page uses ISR with a revalidation period of 10 seconds.</p>
      <p>Content is {data.cacheStatus}.</p>

      <section>
        <h2>ISR Data</h2>
        <ul>
          <li>Build Time: <span id="build-time">{data.buildTime}</span></li>
          <li>Cache Status: <span id="cache-status">{data.cacheStatus}</span></li>
          <li>Revalidate: 10 seconds</li>
        </ul>
      </section>

      <section>
        <h2>ISR Features</h2>
        <ul>
          <li>Static Generation with Timed Updates</li>
          <li>Background Regeneration</li>
          <li>Zero Downtime Updates</li>
          <li>Balance of Performance and Freshness</li>
        </ul>
      </section>
    </div>
  );
}
