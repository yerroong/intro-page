"use client"

export default function AnimatedBackground() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* 웨이브 SVG */}
      <svg
        className="absolute inset-0 w-full h-full opacity-10"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="wave-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
        <path
          d="M0,200 Q250,100 500,200 T1000,200"
          stroke="url(#wave-grad)"
          strokeWidth="2"
          fill="none"
          className="animate-pulse"
        />
        <path
          d="M0,400 Q250,300 500,400 T1000,400"
          stroke="url(#wave-grad)"
          strokeWidth="1"
          fill="none"
          className="animate-pulse"
          style={{ animationDelay: "1s" }}
        />
        <path
          d="M0,600 Q250,500 500,600 T1000,600"
          stroke="url(#wave-grad)"
          strokeWidth="1.5"
          fill="none"
          className="animate-pulse"
          style={{ animationDelay: "2s" }}
        />
      </svg>

      {/* 블러 원형 — 천천히 나타났다 사라지는 애니메이션 */}
      <div
        className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-blue-300/30 to-transparent rounded-full blur-3xl animate-slow-pulse"
        style={{ willChange: "opacity" }}
      />
      <div
        className="absolute top-32 left-1/2 w-72 h-72 bg-gradient-to-br from-purple-300/25 to-transparent rounded-full blur-3xl animate-slow-pulse"
        style={{ animationDelay: "4s", willChange: "opacity" }}
      />
      <div
        className="absolute bottom-32 left-20 w-80 h-80 bg-gradient-to-br from-pink-300/20 to-transparent rounded-full blur-3xl animate-slow-pulse"
        style={{ animationDelay: "8s", willChange: "opacity" }}
      />
      <div
        className="absolute top-1/3 right-1/4 w-56 h-56 bg-gradient-to-br from-indigo-300/25 to-transparent rounded-full blur-3xl animate-slow-pulse"
        style={{ animationDelay: "12s", willChange: "opacity" }}
      />
      {/* 좌우 끝 여백 — 히어로/컨택 섹션 근처 */}
      <div
        className="absolute top-1/4 left-5 w-80 h-80 bg-gradient-to-br from-cyan-300/25 to-transparent rounded-full blur-3xl animate-slow-pulse"
        style={{ animationDelay: "6s", willChange: "opacity" }}
      />
      <div
        className="absolute top-1/3 right-5 w-72 h-72 bg-gradient-to-br from-violet-300/30 to-transparent rounded-full blur-3xl animate-slow-pulse"
        style={{ animationDelay: "10s", willChange: "opacity" }}
      />
      <div
        className="absolute top-2/3 left-0 w-64 h-64 bg-gradient-to-br from-emerald-300/20 to-transparent rounded-full blur-3xl animate-slow-pulse"
        style={{ animationDelay: "2s", willChange: "opacity" }}
      />
      <div
        className="absolute bottom-1/4 right-0 w-72 h-72 bg-gradient-to-br from-fuchsia-300/25 to-transparent rounded-full blur-3xl animate-slow-pulse"
        style={{ animationDelay: "14s", willChange: "opacity" }}
      />

      {/* 핑 닷 — 더 많이 */}
      <div
        className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400/50 rounded-full animate-ping"
        style={{ willChange: "transform, opacity" }}
      />
      <div
        className="absolute top-3/4 right-1/3 w-1.5 h-1.5 bg-purple-400/50 rounded-full animate-ping"
        style={{ animationDelay: "1s", willChange: "transform, opacity" }}
      />
      <div
        className="absolute bottom-1/4 left-1/3 w-2.5 h-2.5 bg-pink-400/50 rounded-full animate-ping"
        style={{ animationDelay: "2s", willChange: "transform, opacity" }}
      />
      <div
        className="absolute top-1/2 right-1/2 w-2 h-2 bg-indigo-400/50 rounded-full animate-ping"
        style={{ animationDelay: "3s", willChange: "transform, opacity" }}
      />

      {/* 그리드 오버레이 */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(59,130,246,0.3) 1px,transparent 1px)," +
            "linear-gradient(90deg,rgba(59,130,246,0.3) 1px,transparent 1px)",
          backgroundSize: "100px 100px",
        }}
      />
    </div>
  )
}
