import Container from "@/components/Container";
import Link from "next/link";
import { ArrowRight, Database, Server, Terminal, CheckCircle2 } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col w-full h-full">
      {/* Hero Section */}
      <section className="relative px-4 pt-24 pb-32 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center flex-1 overflow-hidden backdrop-blur-3xl">
        {/* Background Gradients */}
        <div className="absolute top-0 -translate-y-12 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-emerald-500/20 dark:bg-teal-600/20 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl flex flex-col items-center gap-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-sm font-medium border border-emerald-100 dark:border-emerald-800/50 mb-4 animate-[fade-in-up_1s_ease-out]">
            <Server size={16} />
            <span>v1.0.0 is Official</span>
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-[1.15]">
            Industrial-Grade <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500">Prisma Library</span>
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mt-4">
            The shared core package for ConnectX. Rapidly bootstrap microservices with a robust Prisma connection pool, Base Controllers, and standardized API wrappers.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <Link href="/docs" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition-all shadow-lg shadow-emerald-600/20 active:scale-95">
              Read the Docs <ArrowRight size={18} />
            </Link>
            <div className="inline-flex items-center justify-center px-4 py-3.5 rounded-full bg-gray-100 dark:bg-gray-800/50 text-gray-900 dark:text-gray-300 font-mono text-sm border border-gray-200 dark:border-gray-800">
              <span className="text-gray-500 mr-2">$</span> npm install serviceforce-prisma
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 dark:bg-gray-900/50 py-24 border-t border-gray-200 dark:border-gray-800">
        <Container>
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="p-8 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6">
                <Database size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Connection Pooling</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Utilize a robust PrismaClient singleton implementation ensuring connection limits are respected across thousands of requests.
              </p>
            </div>
            
            <div className="p-8 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-6">
                <Terminal size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Base Controllers</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Skip boilerplate. Inherit from optimized Base Service and Base Controller classes enforcing type-safety and standard response formatting.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-orange-50 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400 mb-6">
                <CheckCircle2 size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">Ready for Microservices</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Pre-configured with authentication middleware (AuthUtils), comprehensive error handling, and structured DTO validations.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
