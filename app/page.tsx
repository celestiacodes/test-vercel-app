export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <div className="fixed bottom-0 left-0 flex h-48 w-full items-end justify-center bg-gradient-to-t from-white via-white dark:from-black dark:via-black lg:static lg:h-auto lg:w-auto lg:bg-none">
          <div className="pointer-events-none flex place-items-center gap-2 p-8 lg:pointer-events-auto lg:p-0">
            <span className="text-4xl font-bold">🚀</span>
            <span className="text-4xl font-bold">Test Vercel App</span>
          </div>
        </div>
      </div>

      <div className="relative flex place-items-center mt-16">
        <div className="relative z-[-1] flex flex-col items-center gap-8">
          <h1 className="text-6xl font-bold text-center">
            Celestia Deployment Test
          </h1>
          <p className="text-2xl text-center max-w-3xl">
            This is a test Next.js application built for Vercel deployment verification.
          </p>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 border rounded-lg shadow-lg bg-white/10 backdrop-blur-sm">
              <h3 className="text-xl font-bold mb-2">✅ Built</h3>
              <p>Next.js 14 + TypeScript + Tailwind CSS</p>
            </div>
            <div className="p-6 border rounded-lg shadow-lg bg-white/10 backdrop-blur-sm">
              <h3 className="text-xl font-bold mb-2">🚀 Ready</h3>
              <p>Full CI/CD pipeline configured</p>
            </div>
            <div className="p-6 border rounded-lg shadow-lg bg-white/10 backdrop-blur-sm">
              <h3 className="text-xl font-bold mb-2">🔐 Awaiting Auth</h3>
              <p>Vercel API credentials needed for deployment</p>
            </div>
          </div>
          <div className="mt-12 p-8 border-2 border-dashed rounded-xl">
            <p className="text-lg text-center">
              <strong>Status:</strong> Application ready for deployment
              <br />
              <span className="text-sm opacity-75">
                Path: /Users/dragonking/.openclaw/workspace/test-vercel-app
              </span>
            </p>
          </div>
        </div>
      </div>

      <footer className="mt-24 text-center text-sm opacity-75">
        <p>Built by Celestia Qin • {new Date().toLocaleDateString()}</p>
      </footer>
    </main>
  )
}