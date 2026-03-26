export default function HomePage() {
  return (
    <div>
      <h1>Welcome to Next.js Test App</h1>
      <p>This is a comprehensive test application deployed on EdgeOne Pages.</p>

      <section>
        <h2>Rendering Modes</h2>
        <ul>
          <li><a href="/ssr/">SSR - Server-Side Rendering</a></li>
          <li><a href="/ssg/">SSG - Static Site Generation</a></li>
          <li><a href="/isr/">ISR - Incremental Static Regeneration</a></li>
          <li><a href="/streaming/">Streaming - Progressive Rendering</a></li>
        </ul>
      </section>

      <section>
        <h2>Dynamic Routes</h2>
        <ul>
          <li><a href="/posts/1/">Post 1 - First Post</a></li>
          <li><a href="/posts/2/">Post 2 - Second Post</a></li>
          <li><a href="/posts/3/">Post 3 - Third Post</a></li>
        </ul>
      </section>

      <section>
        <h2>API Routes</h2>
        <ul>
          <li><a href="/api/hello">Node.js API</a></li>
          <li><a href="/api/edge">Edge API</a></li>
          <li><a href="/api/cookie/set?name=demo&value=test">Cookie Set API</a></li>
          <li><a href="/api/cookie/get?name=demo">Cookie Get API</a></li>
          <li><a href="/api/posts/1">Posts API</a></li>
        </ul>
      </section>

      <section>
        <h2>EdgeOne Functions</h2>
        <ul>
          <li><a href="/hello-node">Node Function</a></li>
          <li><a href="/hello-edge">Edge Function</a></li>
        </ul>
      </section>

      <section>
        <h2>Features</h2>
        <p>This app demonstrates Next.js features on EdgeOne including SSR, SSG, ISR, Streaming, API Routes, Cookie handling, Dynamic Routes, Node Functions, and Edge Functions.</p>
      </section>
    </div>
  );
}
