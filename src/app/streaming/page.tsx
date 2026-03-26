import { Suspense } from 'react';

export const dynamic = 'force-dynamic';

function FastComponent() {
  return (
    <div id="fast-component">
      <h3>Fast Component</h3>
      <p>This component loaded instantly!</p>
      <p>Load Time: {new Date().toISOString()}</p>
    </div>
  );
}

async function SlowComponent() {
  await new Promise((resolve) => setTimeout(resolve, 3000));

  return (
    <div id="slow-component">
      <h3>Slow Component</h3>
      <p>This component took 3 seconds to load.</p>
      <p>Load Time: {new Date().toISOString()}</p>
      <p>Streaming complete!</p>
    </div>
  );
}

function LoadingFallback() {
  return (
    <div id="loading-fallback">
      <p>Loading slow component...</p>
    </div>
  );
}

export default function StreamingPage() {
  return (
    <div>
      <h1>Streaming - Progressive Rendering</h1>
      <p>This page demonstrates streaming with React Suspense.</p>
      <p>Fast components display immediately while slow components load progressively.</p>

      <section>
        <h2>Streaming Demo</h2>
        <FastComponent />

        <Suspense fallback={<LoadingFallback />}>
          <SlowComponent />
        </Suspense>
      </section>

      <section>
        <h2>Streaming Features</h2>
        <ul>
          <li>Progressive Loading</li>
          <li>Faster First Paint</li>
          <li>Better User Experience</li>
          <li>Parallel Processing</li>
        </ul>
      </section>
    </div>
  );
}
