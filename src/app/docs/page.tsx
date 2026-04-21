import Container from "@/components/Container";
import CodeBlock from "@/components/CodeBlock";
import { Terminal, Database, BookOpen, Layers, ShieldCheck, Activity, Code, Settings } from "lucide-react";

export const metadata = {
  title: "Documentation - ServiceForge Prisma",
};

export default function DocsPage() {
  return (
    <div className="flex-1 flex w-full">
      <Container>
        {/* ADDED items-start HERE FOR STICKY SIDEBAR */}
        <div className="flex flex-col md:flex-row items-start gap-8 py-10 min-h-[calc(100vh-4rem)]">
          
          {/* Sidebar Navigation */}
          <aside className="w-full md:w-64 flex-shrink-0 sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2 pb-4">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <BookOpen size={18} /> Documentation
            </h3>
            <div className="flex flex-col gap-6">
              <nav className="flex flex-col gap-1">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Getting Started</h4>
                <a href="#introduction" className="px-3 py-2 text-sm font-medium rounded-md hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors text-gray-600 dark:text-gray-400">Introduction</a>
                <a href="#installation" className="px-3 py-2 text-sm font-medium rounded-md hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors text-gray-600 dark:text-gray-400">Installation</a>
              </nav>

              <nav className="flex flex-col gap-1">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Core API</h4>
                <a href="#prisma-manager" className="px-3 py-2 text-sm font-medium rounded-md hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors text-gray-600 dark:text-gray-400">PrismaClientManager</a>
                <a href="#base-service" className="px-3 py-2 text-sm font-medium rounded-md hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors text-gray-600 dark:text-gray-400">BaseService</a>
                <a href="#base-controller" className="px-3 py-2 text-sm font-medium rounded-md hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors text-gray-600 dark:text-gray-400">BaseController</a>
              </nav>

              <nav className="flex flex-col gap-1">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Utils & Middlewares</h4>
                <a href="#middlewares" className="px-3 py-2 text-sm font-medium rounded-md hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors text-gray-600 dark:text-gray-400">Middlewares</a>
                <a href="#auth-utils" className="px-3 py-2 text-sm font-medium rounded-md hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors text-gray-600 dark:text-gray-400">Auth Utilities</a>
                <a href="#api-response" className="px-3 py-2 text-sm font-medium rounded-md hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors text-gray-600 dark:text-gray-400">ApiResponse & Error</a>
              </nav>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 max-w-4xl prose dark:prose-invert prose-emerald lg:prose-lg pb-24">
            
            <div id="introduction" className="scroll-mt-24 mb-16">
              <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4">ServiceForge Prisma Library</h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                ConnectX relies on <code>serviceforce-prisma</code> as its core data-access and utility package. This mono-repo optimized library provides standardized controllers, type-safe services, global middlewares, and unified error handling across all microservices (e.g., Auth Service, Chat Service, etc.).
              </p>
            </div>

            <hr className="border-gray-200 dark:border-gray-800 my-10" />

            <div id="installation" className="scroll-mt-24 mb-16">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200">
                  <Terminal size={24} />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white m-0">Installation</h2>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-4">Ensure your microservice is resolving monorepo packages correctly or pull directly from your private registry:</p>
              
              <CodeBlock code="npm install serviceforce-prisma">
                npm install serviceforce-prisma
              </CodeBlock>
            </div>

            <hr className="border-gray-200 dark:border-gray-800 my-10" />

            <div id="prisma-manager" className="scroll-mt-24 mb-16">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
                  <Database size={24} />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white m-0">PrismaClientManager</h2>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Managing database connections via Prisma in a microservice environment requires strict pooling to prevent port exhaustion. <code>PrismaClientManager</code> provides an industrialized singleton pattern ensuring a single active connection pool is maintained across warm reloads.
              </p>
              
              <CodeBlock code={`import { PrismaClientManager } from "serviceforce-prisma";\n\n// Initialize the singleton\nconst prisma = PrismaClientManager.getInstance().getClient();\n\n// Accessing your standard Prisma properties\nconst users = await prisma.user.findMany();`}>
<span className="text-purple-400">import</span> {"{"} PrismaClientManager {"}"} <span className="text-purple-400">from</span> <span className="text-emerald-300">"serviceforce-prisma"</span>;{`\n\n`}
<span className="text-gray-500">// Initialize the singleton</span>{`\n`}
<span className="text-purple-400">const</span> prisma = PrismaClientManager.<span className="text-blue-300">getInstance</span>().<span className="text-blue-300">getClient</span>();{`\n\n`}
<span className="text-gray-500">// Accessing your standard Prisma properties</span>{`\n`}
<span className="text-purple-400">const</span> users = <span className="text-purple-400">await</span> prisma.user.<span className="text-blue-300">findMany</span>();
              </CodeBlock>
            </div>

            <hr className="border-gray-200 dark:border-gray-800 my-10" />

            <div id="base-service" className="scroll-mt-24 mb-16">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400">
                  <Settings size={24} />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white m-0">BaseService</h2>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                <code>BaseService</code> contains fully type-safe CRUD (Create, Read, Update, Delete) methods. It automatically abstracts standard Prisma database interactions and injects pagination, ordering, and comprehensive error trapping.
              </p>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mt-6 mb-3">Methods Available</h4>
              <ul className="text-gray-600 dark:text-gray-400 space-y-2 list-disc pl-5">
                <li><code>create(data)</code> / <code>createMany(data[])</code>: Inserts isolated or bulk records.</li>
                <li><code>list(options, preFilter)</code>: Powerful pagination returning <code>{"{ data, meta: { total, page, totalPages... } }"}</code> with complex search filters.</li>
                <li><code>findById(id)</code> / <code>findFirst(query)</code>: Retrieves single matching records.</li>
                <li><code>updateById(id, data)</code> / <code>updateMany(query, data)</code>: Upgrades existing records.</li>
                <li><code>deleteById(id)</code> / <code>deleteMany(query)</code>: Excises matching records.</li>
                <li><code>count(query)</code>: Returns the total count of records bypassing data loading.</li>
              </ul>
              
              <CodeBlock code={`import { BaseService } from "serviceforce-prisma";\nimport { prisma } from "../config/prisma.config.js";\n\nexport class UserService extends BaseService {\n  constructor() {\n    // Pass the prisma model delegate\n    super(prisma.user);\n  }\n\n  // Exposes all CRUD operations immediately\n}`}>
<span className="text-purple-400">import</span> {"{"} BaseService {"}"} <span className="text-purple-400">from</span> <span className="text-emerald-300">"serviceforce-prisma"</span>;{`\n`}
<span className="text-purple-400">import</span> {"{"} prisma {"}"} <span className="text-purple-400">from</span> <span className="text-emerald-300">"../config/prisma.config.js"</span>;{`\n\n`}
<span className="text-purple-400">export class</span> <span className="text-yellow-200">UserService</span> <span className="text-purple-400">extends</span> <span className="text-yellow-200">BaseService</span> {"{"}{`\n`}
  <span className="text-blue-300">constructor</span>() {"{"}{`\n`}
    <span className="text-gray-500">    // Pass the prisma model delegate</span>{`\n`}
    <span className="text-purple-400">    super</span>(prisma.user);{`\n`}
  {"}"}{`\n\n`}
  <span className="text-gray-500">  // Exposes all CRUD operations immediately</span>{`\n`}
{"}"}
              </CodeBlock>
            </div>

            <hr className="border-gray-200 dark:border-gray-800 my-10" />

            <div id="base-controller" className="scroll-mt-24 mb-16">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400">
                  <Layers size={24} />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white m-0">BaseController</h2>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Provides direct, standardized HTTP route handling for common CRUD REST endpoints. It internally wraps methods with <code>catchAsync</code> and outputs responses using the standard <code>ApiResponse</code> utility.
              </p>
              
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mt-6 mb-3">Exposed Route Handlers</h4>
              <ul className="text-gray-600 dark:text-gray-400 space-y-2 list-disc pl-5 mb-4">
                <li><code>handleCreate</code> / <code>handleCreateMany</code></li>
                <li><code>handleFindById</code> / <code>handleFindMany</code> / <code>handleFindFirst</code></li>
                <li><code>handleList</code>: Applies tenant scoping automatically if <code>req.user.tenantId</code> is present.</li>
                <li><code>handleUpdateById</code> / <code>handleUpdateMany</code></li>
                <li><code>handleDeleteById</code> / <code>handleDeleteMany</code></li>
              </ul>
              <CodeBlock code={`import { BaseController } from "serviceforce-prisma";\nimport { userService } from "../services/userService.js";\n\nexport class UserController extends BaseController {\n  constructor() {\n    super(userService, "User");\n  }\n}\n\nconst userController = new UserController();\n\n// All handlers are strictly bound and typed\nrouter.post("/", userController.handleCreate);\nrouter.get("/:id", userController.handleFindById);\nrouter.post("/list", userController.handleList);`}>
<span className="text-purple-400">import</span> {"{"} BaseController {"}"} <span className="text-purple-400">from</span> <span className="text-emerald-300">"serviceforce-prisma"</span>;{`\n`}
<span className="text-purple-400">import</span> {"{"} userService {"}"} <span className="text-purple-400">from</span> <span className="text-emerald-300">"../services/userService.js"</span>;{`\n\n`}
<span className="text-purple-400">export class</span> <span className="text-yellow-200">UserController</span> <span className="text-purple-400">extends</span> <span className="text-yellow-200">BaseController</span> {"{"}{`\n`}
  <span className="text-blue-300">constructor</span>() {"{"}{`\n`}
    <span className="text-gray-500">    // Maps to service and names the entity for readable responses</span>{`\n`}
    <span className="text-purple-400">    super</span>(userService, <span className="text-emerald-300">"User"</span>);{`\n`}
  {"}"}{`\n`}
{"}"}{`\n\n`}
<span className="text-purple-400">const</span> userController = <span className="text-purple-400">new</span> <span className="text-yellow-200">UserController</span>();{`\n\n`}
<span className="text-gray-500">// Ready to attach to Express natively</span>{`\n`}
router.<span className="text-blue-300">post</span>(<span className="text-emerald-300">"/"</span>, userController.<span className="text-blue-300">handleCreate</span>);{`\n`}
router.<span className="text-blue-300">get</span>(<span className="text-emerald-300">"/:id"</span>, userController.<span className="text-blue-300">handleFindById</span>);{`\n`}
router.<span className="text-blue-300">post</span>(<span className="text-emerald-300">"/list"</span>, userController.<span className="text-blue-300">handleList</span>);
              </CodeBlock>
            </div>

            <hr className="border-gray-200 dark:border-gray-800 my-10" />

            <div id="middlewares" className="scroll-mt-24 mb-16">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-pink-50 dark:bg-pink-900/20 text-pink-600 dark:text-pink-400">
                  <Activity size={24} />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white m-0">Global Middlewares</h2>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Standardize your Express or ConnectX pipelines with provided validation and error-trapping middlewares to ensure responses match a unified format globally.
              </p>
              
              <ul className="text-gray-600 dark:text-gray-400 space-y-4 list-disc pl-5">
                <li>
                  <strong className="text-gray-900 dark:text-white">errorMiddleware:</strong> Catch-all global error dispatcher converting specific <strong className="text-blue-500">Prisma constraints</strong> (like `P2002` for Duplicate Keys or `P2025` for Record Not Found) into user-friendly HTTP 400/404 messages. Under <code>NODE_ENV="production"</code>, it aggressively hides sensitive stack traces gracefully.
                  <div className="bg-gray-100 dark:bg-[#1a1f28] p-3 rounded-md mt-2 font-mono text-sm border border-gray-200 dark:border-gray-800">app.use(errorMiddleware);</div>
                </li>
                <li>
                  <strong className="text-gray-900 dark:text-white">validate(schema: ZodObject):</strong> Intercepts request flows analyzing <code>body</code>, <code>query</code>, or <code>params</code> against pre-defined Zod schemas. Throws beautifully formatted 400 Bad Requests containing an array of path-mapped issues.
                  <CodeBlock code={`import { validate } from "serviceforce-prisma";\nimport { z } from "zod";\n\nconst userSchema = z.object({ body: z.object({ email: z.string().email() }) });\n\nrouter.post("/", validate(userSchema), userController.create);`}>
<span className="text-purple-400">import</span> {"{"} validate {"}"} <span className="text-purple-400">from</span> <span className="text-emerald-300">"serviceforce-prisma"</span>;{`\n`}
<span className="text-purple-400">import</span> {"{"} z {"}"} <span className="text-purple-400">from</span> <span className="text-emerald-300">"zod"</span>;{`\n\n`}
<span className="text-purple-400">const</span> userSchema = z.<span className="text-blue-300">object</span>({"{"} body: z.<span className="text-blue-300">object</span>({"{"} email: z.<span className="text-blue-300">string</span>().<span className="text-blue-300">email</span>() {"}"}) {"}"});{`\n\n`}
router.<span className="text-blue-300">post</span>(<span className="text-emerald-300">"/"</span>, <span className="text-blue-300">validate</span>(userSchema), userController.<span className="text-blue-300">create</span>);
                  </CodeBlock>
                </li>
              </ul>
            </div>

            <hr className="border-gray-200 dark:border-gray-800 my-10" />

            <div id="auth-utils" className="scroll-mt-24 mb-16">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400">
                  <ShieldCheck size={24} />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white m-0">Auth Utilities (auth.util.ts)</h2>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                The <code>AuthUtils</code> static class abstracts robust JWT token configuration securely mapping against standard <code>TokenPayload</code> structures via <code>AppError</code> fallbacks.
              </p>
              
              <CodeBlock code={`import { AuthUtils, TokenPayload } from "serviceforce-prisma";\n\n// Typing definition\nconst payload: TokenPayload = { id: "123", email: "user@example.com", role: "ADMIN" };\n\n// Generation\nconst access = AuthUtils.generateAccessToken(payload, process.env.JWT_SECRET, "1h");\nconst refresh = AuthUtils.generateRefreshToken(payload, process.env.REFRESH_SECRET, "7d");\n\n// Verification (Throws Native AppError(401) on failure)\nconst decoded = AuthUtils.verifyAccessToken(access, process.env.JWT_SECRET);`}>
<span className="text-purple-400">import</span> {"{"} AuthUtils, TokenPayload {"}"} <span className="text-purple-400">from</span> <span className="text-emerald-300">"serviceforce-prisma"</span>;{`\n\n`}
<span className="text-gray-500">// Generation</span>{`\n`}
<span className="text-purple-400">const</span> access = AuthUtils.<span className="text-blue-300">generateAccessToken</span>(payload, secret, <span className="text-emerald-300">"1h"</span>);{`\n`}
<span className="text-purple-400">const</span> refresh = AuthUtils.<span className="text-blue-300">generateRefreshToken</span>(payload, secret, <span className="text-emerald-300">"7d"</span>);{`\n\n`}
<span className="text-gray-500">// Verification (Throws Native 401 AppError on fail / expiration)</span>{`\n`}
<span className="text-purple-400">const</span> decoded = AuthUtils.<span className="text-blue-300">verifyAccessToken</span>(access, secret);
              </CodeBlock>
            </div>

            <hr className="border-gray-200 dark:border-gray-800 my-10" />

            <div id="api-response" className="scroll-mt-24 mb-16">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400">
                  <Code size={24} />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white m-0">Standardized API Wrapping</h2>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                The core package abstracts try-catch boilerplate away entirely using a <code>catchAsync</code> higher-order function, while defining an operational <code>AppError</code> wrapper for strict status coding.
              </p>
              
              <CodeBlock code={`import { ApiResponse, AppError, catchAsync } from "serviceforce-prisma";\n\nexport const myCustomRoute = catchAsync(async (req, res, next) => {\n  if (!req.user) {\n    // Throws a beautifully handled operational error avoiding crash loops\n    throw new AppError("Unauthorized User", 401);\n  }\n\n  // { success: true, message: "Success!", result: data, timestamp: "2026-04..." }\n  return ApiResponse.success(res, "Success!", data, 200);\n});`}>
<span className="text-purple-400">import</span> {"{"} ApiResponse, AppError, catchAsync {"}"} <span className="text-purple-400">from</span> <span className="text-emerald-300">"serviceforce-prisma"</span>;{`\n\n`}
<span className="text-purple-400">export const</span> <span className="text-yellow-200">myCustomRoute</span> = <span className="text-blue-300">catchAsync</span>(<span className="text-purple-400">async</span> (req, res, next) =&gt; {"{"}{`\n`}
  <span className="text-purple-400">if</span> (!req.user) {"{"}{`\n`}
    <span className="text-gray-500">    // Internally resolves to {"{"} success: false, status: "fail", ... {"}"}</span>{`\n`}
    <span className="text-purple-400">    throw new</span> <span className="text-yellow-200">AppError</span>(<span className="text-emerald-300">"Unauthorized User"</span>, 401);{`\n`}
  {"}"}{`\n\n`}
  <span className="text-gray-500">  // Send formatted response</span>{`\n`}
  ApiResponse.<span className="text-blue-300">success</span>(res, <span className="text-emerald-300">"Success!"</span>, data, 200);{`\n`}
{"}"});
              </CodeBlock>
            </div>

          </main>
        </div>
      </Container>
    </div>
  );
}
