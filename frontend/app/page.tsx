import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white">
      <div className="text-center px-6 max-w-2xl">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-blue-500/20 border border-blue-400/30 mb-6 text-4xl">
          📝
        </div>
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
          Fullstack Blog
        </h1>
        <p className="text-slate-400 text-lg mb-2">
          Lab 3 – NextJS App Router + Express REST API
        </p>
        <p className="text-slate-500 text-sm mb-10">
          Quản lý bài viết với đầy đủ chức năng GET · POST · PUT · DELETE
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/posts"
            id="go-to-posts"
            className="px-8 py-4 bg-blue-500 hover:bg-blue-400 rounded-xl font-semibold text-white transition-all duration-200 shadow-lg shadow-blue-500/30 hover:shadow-blue-400/40 hover:-translate-y-0.5"
          >
            📋 Quản lý bài viết
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-4 text-center">
          {[
            { icon: "⚡", label: "Express Backend", desc: "Port 5000" },
            { icon: "⚛️", label: "Next.js Frontend", desc: "App Router" },
            { icon: "🔗", label: "Axios + Toast", desc: "Real-time UI" },
          ].map((item) => (
            <div
              key={item.label}
              className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <div className="text-2xl mb-2">{item.icon}</div>
              <div className="text-sm font-semibold text-slate-300">
                {item.label}
              </div>
              <div className="text-xs text-slate-500 mt-1">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
