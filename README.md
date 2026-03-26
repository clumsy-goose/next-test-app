# Next.js Test App

A comprehensive Next.js test application for EdgeOne Pages E2E testing. This app covers SSR, SSG, ISR, Streaming, API Routes (Node + Edge), Cookie handling, Dynamic Routes, Node Functions, and Edge Functions.

## Project Structure

```
next-test-app/
├── package.json
├── next.config.ts              # trailingSlash: true
├── tsconfig.json
├── .gitignore
├── .edgeone/
│   └── project.json
├── edge-functions/
│   └── hello-edge.js           # Edge Function: JSON { message, geo }
├── node-functions/
│   └── hello-node.js           # Node Function: "Hello Node!"
├── src/app/
│   ├── layout.tsx              # Root layout with navigation
│   ├── page.tsx                # Homepage (SSG)
│   ├── ssr/page.tsx            # SSR: dynamic = 'force-dynamic'
│   ├── ssg/page.tsx            # SSG: pure static
│   ├── isr/page.tsx            # ISR: revalidate = 10
│   ├── streaming/page.tsx      # Streaming: Suspense + Fast/Slow components
│   ├── posts/[id]/page.tsx     # Dynamic route pages
│   └── api/
│       ├── hello/route.ts      # Node runtime API (GET + POST)
│       ├── edge/route.ts       # Edge runtime API (GET + POST)
│       ├── cookie/set/route.ts # Set cookie API
│       ├── cookie/get/route.ts # Read cookie API
│       └── posts/[id]/route.ts # Dynamic route API
└── public/
    └── test-asset.txt          # Static asset
```

## Test Cases

### A 组：Homepage (6 tests)

```
A1 执行：GET /。断言：status === 200，content-type 包含 text/html，body 包含 "Next.js"。
A2 执行：GET /。断言：body 包含 "EdgeOne"。
A3 执行：GET /。断言：body 包含 "/ssr"，"/ssg"，"/isr"，"/streaming"。
A4 执行：GET /。断言：body 包含 "/posts/1"，"/posts/2"，"/posts/3"。
A5 执行：GET /。断言：body 包含 "API Routes"，"Node.js API"，"Edge API"。
A6 执行：GET /。断言：body 包含 "Features" 区域描述。
```

### B 组：SSR Page (5 tests)

```
B1 执行：GET /ssr/。断言：status === 200，content-type 包含 text/html，body 包含 "SSR"。
B2 执行：GET /ssr/。断言：body 包含 "Server-Side Rendering"。
B3 执行：GET /ssr/。断言：body 包含时间戳。
B4 执行：两次 GET /ssr/（间隔 1s）。断言：两次响应 body 不同。
B5 执行：GET /ssr/。断言：body 包含 "Dynamic Content"，"Real-time Rendering"。
```

### C 组：ISR Page (5 tests)

```
C1 执行：GET /isr/。断言：status === 200，content-type 包含 text/html，body 包含 "ISR"。
C2 执行：GET /isr/。断言：body 包含 "Incremental Static Regeneration"。
C3 执行：GET /isr/。断言：body 包含 "cached for 10 seconds"。
C4 执行：GET /isr/。断言：body 包含 "revalidate" 或 "10 seconds"。
C5 执行：GET /isr/。断言：body 包含 "Background Regeneration"，"Zero Downtime"。
```

### D 组：SSG Page (4 tests)

```
D1 执行：GET /ssg/。断言：status === 200，content-type 包含 text/html，body 包含 "SSG"。
D2 执行：GET /ssg/。断言：body 包含 "Static Site Generation"。
D3 执行：两次 GET /ssg/。断言：两次响应 body 完全一致。
D4 执行：GET /ssg/。断言：body 包含 "Build-time Generation"，"CDN Friendly"。
```

### E 组：Streaming Page (6 tests)

```
E1 执行：GET /streaming/。断言：status === 200，content-type 包含 text/html，body 包含 "Streaming"。
E2 执行：GET /streaming/。断言：body 包含 "Suspense" 或 "Progressive"。
E3 执行：GET /streaming/。断言：body 包含 "Fast Component"。
E4 执行：GET /streaming/（等待完整响应）。断言：body 包含 "Slow Component"。
E5 执行：GET /streaming/。断言：body 包含 "Progressive Loading"，"Faster First Paint"。
E6 执行：GET /streaming/，以流式方式逐 chunk 读取响应。断言："Fast Component" 在某个 chunk 中先出现，"Slow Component" 在后续 chunk 中出现，两者出现时间差 >= 1 秒（Slow Component 有 3s 服务器延迟）。此测试验证真正的流式传输行为。
```

### F 组：Dynamic Route Pages (4 tests)

```
F1 执行：GET /posts/1/。断言：status === 200，body 包含 "First Post"。
F2 执行：GET /posts/2/。断言：status === 200，body 包含 "Second Post"。
F3 执行：GET /posts/3/。断言：status === 200，body 包含 "Third Post"，"Author"。
F4 执行：GET /posts/999/。断言：status === 404。
```

### G 组：API Routes GET (10 tests)

```
G1 执行：GET /api/hello。断言：status === 200，JSON 包含 message, runtime: "nodejs", timestamp。
G2 执行：GET /api/hello。断言：JSON 包含 nodeVersion, platform, features 数组。
G3 执行：GET /api/hello?name=Test。断言：message 包含 "Test"。
G4 执行：GET /api/edge。断言：status === 200，JSON 包含 message, runtime: "edge", timestamp。
G5 执行：GET /api/edge。断言：JSON 包含 userAgent, acceptLanguage, features, limitations 数组。
G6 执行：GET /api/edge?name=Test。断言：message 包含 "Test"。
G7 执行：两次 GET /api/hello（间隔 1s）。断言：timestamp 不同。
G8 执行：GET /api/hello。断言：content-type 包含 application/json。
G9 执行：GET /api/edge。断言：content-type 包含 application/json。
G10 执行：GET /api/hello。断言：features 数组长度 >= 3。
```

### H 组：API Routes POST (4 tests)

```
H1 执行：POST /api/hello，body: { "data": "test" }。断言：JSON 包含 processed: true, nodejs: true, data: "test"。
H2 执行：POST /api/hello，body: 无效 JSON。断言：status === 400，JSON 包含 error: "Invalid JSON payload"。
H3 执行：POST /api/edge，body: { "data": "test" }。断言：JSON 包含 processed: true, edge: true, data: "test"。
H4 执行：POST /api/edge，body: 无效 JSON。断言：status === 400，JSON 包含 error: "Invalid JSON payload"。
```

### I 组：Cookie API (4 tests)

```
I1 执行：GET /api/cookie/set?name=test_key&value=test_val。断言：status === 200，JSON 包含 success: true, cookie: { name: "test_key", value: "test_val" }，Set-Cookie header 包含 "test_key=test_val"。
I2 执行：先 GET /api/cookie/set?name=e2e&value=hello，再 GET /api/cookie/get?name=e2e（带上前一步的 Set-Cookie）。断言：status === 200，value === "hello"。
I3 执行：GET /api/cookie/get?name=nonexistent。断言：status === 200，value === null。
I4 执行：GET /api/cookie/set（无参数）。断言：status === 400。
```

### J 组：Dynamic Route API (4 tests)

```
J1 执行：GET /api/posts/1。断言：status === 200，JSON 包含 id: 1, title: "First Post", content, author, createdAt。
J2 执行：GET /api/posts/2。断言：status === 200，JSON 包含 id: 2, title: "Second Post"。
J3 执行：GET /api/posts/3。断言：status === 200，JSON 包含 id: 3, title: "Third Post"。
J4 执行：GET /api/posts/999。断言：status === 404，JSON 包含 error: "Post not found"。
```

### K 组：EdgeOne Node Function (1 test)

```
K1 执行：GET /hello-node。断言：status === 200，body 包含 "Hello Node!"。
```

### L 组：EdgeOne Edge Function (2 tests)

```
L1 执行：GET /hello-edge。断言：status === 200，content-type 包含 application/json。
L2 执行：GET /hello-edge。断言：JSON 包含 message: "Hello Edge!"。
```

### M 组：Trailing Slash & 404 (3 tests)

```
M1 执行：GET /ssr/（带 trailing slash）。断言：status === 200。
M2 执行：GET /ssg/（带 trailing slash）。断言：status === 200。
M3 执行：GET /nonexistent-page/。断言：status === 404。
```

### N 组：Static Assets (1 test)

```
N1 执行：GET /test-asset.txt。断言：status === 200，body 包含 "static test asset"。
```

### O 组：Navigation & Structure (4 tests)

```
O1 执行：GET 所有页面路由 (/, /ssr/, /ssg/, /isr/, /streaming/)。断言：全部 status === 200。
O2 执行：GET /。断言：body 包含 "Home", "SSR", "SSG", "ISR", "Streaming" 导航链接。
O3 执行：GET 所有页面路由。断言：content-type 全部包含 text/html。
O4 执行：GET /。断言：body 包含 "Next.js" 和 "EdgeOne"。
```

### P 组：Runtime Differentiation (3 tests)

```
P1 执行：GET /api/hello 和 GET /api/edge。断言：runtime 分别为 "nodejs" 和 "edge"。
P2 执行：GET /api/hello。断言：JSON 包含 nodeVersion（以 "v" 开头）。
P3 执行：GET /api/edge。断言：JSON 包含 limitations 数组，长度 >= 1。
```
