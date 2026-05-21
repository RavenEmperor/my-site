export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-purple-950 text-white overflow-hidden relative">
      {/* 背景光效 */}
      <div className="absolute w-[500px] h-[500px] bg-pink-500/20 blur-3xl rounded-full top-[-100px] left-[-100px]" />
      <div className="absolute w-[400px] h-[400px] bg-cyan-500/20 blur-3xl rounded-full bottom-[-100px] right-[-100px]" />

      {/* 顶部导航 */}
      <header className="relative z-10 flex items-center justify-between px-8 py-6 backdrop-blur-md bg-white/5 border-b border-white/10">
        <h1 className="text-2xl font-bold tracking-wide text-pink-400">
          Bronya.dev
        </h1>

        <nav className="flex gap-6 text-sm text-zinc-300">
          <a href="#about" className="hover:text-pink-400 transition">
            关于我
          </a>
          <a href="#projects" className="hover:text-pink-400 transition">
            项目
          </a>
          <a href="#contact" className="hover:text-pink-400 transition">
            联系方式
          </a>
        </nav>
      </header>

      {/* 主视觉区域 */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-24 pb-32">
        <div className="mb-8 relative">
          <img
            src="https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1200&auto=format&fit=crop"
            alt="anime"
            className="w-40 h-40 rounded-full object-cover border-4 border-pink-400 shadow-2xl shadow-pink-500/30"
          />

          <div className="absolute inset-0 rounded-full border border-pink-400 animate-ping opacity-30" />
        </div>

        <h2 className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent mb-6">
          二次元开发者主页
        </h2>

        <p className="max-w-2xl text-zinc-300 text-lg leading-8 mb-8">
          热爱 AI、VR、游戏与 Web 开发。正在构建属于自己的赛博空间。
        </p>

        <div className="flex gap-4 flex-wrap justify-center">
          <a
            href="#projects"
            className="px-6 py-3 rounded-2xl bg-pink-500 hover:bg-pink-400 transition shadow-lg shadow-pink-500/30"
          >
            查看项目
          </a>

          <a
            href="https://github.com"
            className="px-6 py-3 rounded-2xl border border-white/20 hover:bg-white/10 transition"
          >
            GitHub
          </a>
        </div>
      </section>

      {/* 关于我 */}
      <section
        id="about"
        className="relative z-10 max-w-5xl mx-auto px-6 pb-24"
      >
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl">
          <h3 className="text-3xl font-bold mb-6 text-pink-400">
            关于我
          </h3>

          <p className="text-zinc-300 leading-8 text-lg">
            我是一名热爱技术与二次元文化的开发者，目前正在学习 AI、本地大模型、VR 和网站开发。
            希望未来能做出属于自己的 AI 助手与虚拟世界。
          </p>
        </div>
      </section>

      {/* 项目区域 */}
      <section
        id="projects"
        className="relative z-10 max-w-6xl mx-auto px-6 pb-32"
      >
        <h3 className="text-4xl font-bold text-center mb-14 text-cyan-400">
          我的项目
        </h3>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:-translate-y-2 transition duration-300">
            <h4 className="text-2xl font-bold mb-4 text-pink-400">
              AI 聊天助手
            </h4>
            <p className="text-zinc-300 leading-7">
              一个可以接入 QQ 与网页端的 AI 聊天项目，支持拟人化对话。
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:-translate-y-2 transition duration-300">
            <h4 className="text-2xl font-bold mb-4 text-cyan-400">
              VR 世界探索
            </h4>
            <p className="text-zinc-300 leading-7">
              记录 VRChat 与 Beat Saber 的体验与设备折腾。
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:-translate-y-2 transition duration-300">
            <h4 className="text-2xl font-bold mb-4 text-purple-400">
              本地 AI 部署
            </h4>
            <p className="text-zinc-300 leading-7">
              使用 Docker 与 OpenWebUI 部署自己的本地大模型环境。
            </p>
          </div>
        </div>
      </section>

      {/* 联系方式 */}
      <footer
        id="contact"
        className="relative z-10 border-t border-white/10 py-10 text-center text-zinc-400"
      >
        <p className="mb-2">© 2026 Bronya.dev</p>
        <p>Made with Next.js & TailwindCSS</p>
      </footer>
    </main>
  )
}
