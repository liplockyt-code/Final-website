import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  Shield,
  Users,
  Zap,
  ArrowRight,
  MessageCircle,
  Twitter,
  Users2,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  TrendingDown,
  CheckCircle,
} from "lucide-react";

const slides = [
  {
    title: "The Web3 Trust Crisis",
    subtitle: "Fraud is rampant across decentralized networks",
    stats: [
      { label: "2.5B+", description: "Users affected by sybil attacks annually" },
      { label: "$5.5B", description: "Lost to crypto scams in 2023" },
    ],
    icon: AlertTriangle,
    color: "from-red-500 to-orange-500",
  },
  {
    title: "Sybil Attacks & Identity Fraud",
    subtitle: "Bad actors create fake identities to manipulate systems",
    stats: [
      { label: "60%+", description: "Of airdrops targeted by sybil attackers" },
      { label: "98%", description: "Increase in scam attempts YoY" },
    ],
    icon: AlertTriangle,
    color: "from-orange-500 to-red-500",
  },
  {
    title: "Lack of Verifiable Trust",
    subtitle: "No reliable way to verify reputation on-chain",
    stats: [
      { label: "Zero", description: "Standard for reputation verification" },
      { label: "100%", description: "Of users exposed to unknown counterparties" },
    ],
    icon: Shield,
    color: "from-yellow-500 to-orange-500",
  },
  {
    title: "ByRep Changes the Game",
    subtitle: "Transparent, verifiable reputation for Web3",
    stats: [
      { label: "Real-time", description: "On-chain reputation scoring" },
      { label: "100%", description: "Transparent and auditable" },
    ],
    icon: CheckCircle,
    color: "from-purple-500 to-violet-500",
  },
];

export default function Index() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const scrollTop = window.scrollY;
      const scrolled = documentHeight > 0 ? scrollTop / documentHeight : 0;
      setScrollProgress(scrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const bgColors = [
    { start: "#0a0810", end: "#1a0a2e" },
    { start: "#1a0a2e", end: "#2d1b4e" },
    { start: "#2d1b4e", end: "#1a0a2e" },
    { start: "#1a0a2e", end: "#0a0810" },
  ];

  const colorIndex = Math.floor(scrollProgress * (bgColors.length - 1));
  const nextColorIndex =
    colorIndex >= bgColors.length - 1 ? bgColors.length - 1 : colorIndex + 1;
  const localProgress = scrollProgress * (bgColors.length - 1) - colorIndex;

  const currentColor = bgColors[colorIndex];
  const nextColor = bgColors[nextColorIndex];

  const interpolateColor = (
    color1: string,
    color2: string,
    progress: number
  ) => {
    const c1 = parseInt(color1.slice(1), 16);
    const c2 = parseInt(color2.slice(1), 16);

    const r1 = (c1 >> 16) & 255;
    const g1 = (c1 >> 8) & 255;
    const b1 = c1 & 255;

    const r2 = (c2 >> 16) & 255;
    const g2 = (c2 >> 8) & 255;
    const b2 = c2 & 255;

    const r = Math.round(r1 + (r2 - r1) * progress);
    const g = Math.round(g1 + (g2 - g1) * progress);
    const b = Math.round(b1 + (b2 - b1) * progress);

    return `rgb(${r}, ${g}, ${b})`;
  };

  const interpolatedStart = interpolateColor(
    currentColor.start,
    nextColor.start,
    localProgress
  );
  const interpolatedEnd = interpolateColor(
    currentColor.end,
    nextColor.end,
    localProgress
  );

  return (
    <div
      className="min-h-screen relative"
      style={{
        background: `linear-gradient(135deg, ${interpolatedStart} 0%, ${interpolatedEnd} 100%)`,
        transition: "background 0.1s ease-out",
      }}
    >
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: `radial-gradient(circle at ${50 + scrollProgress * 20}% ${50 + scrollProgress * 20}%, rgba(168, 85, 247, 0.1) 0%, transparent 50%)`,
        }}
      />

      <div className="relative z-10">
        <Navigation />

      {/* Hero Title Section */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="gradient-text">Build Trust.</span>
            <br />
            <span className="text-foreground">Verify Reputation.</span>
          </h1>
          <p className="text-xl text-foreground/70 leading-relaxed max-w-2xl mx-auto mb-12">
            ByRep Protocol helps communities, projects, and users establish
            verifiable trust across Web3 through transparent reputation systems.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://discord.gg/XtkMDDTbez"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 flex items-center justify-center gap-2 glow-purple"
            >
              Join Community
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="px-8 py-3 rounded-lg border border-purple-500/30 text-purple-300 hover:bg-purple-500/10 font-semibold transition-all flex items-center justify-center gap-2"
            >
              View Documentation
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Problem & Solution Slides */}
      {slides.map((slide, idx) => {
        const SlideIcon = slide.icon;
        return (
          <section
            key={idx}
            className="min-h-screen px-4 sm:px-6 lg:px-8 py-20 flex items-center justify-center"
          >
            <div className="max-w-4xl mx-auto w-full">
              <div className="glass-effect p-8 md:p-16 rounded-2xl glow-purple">
                <div className="flex flex-col items-center text-center">
                  {/* Icon */}
                  <div
                    className={`w-20 h-20 bg-gradient-to-br ${slide.color} rounded-full flex items-center justify-center mb-8 animate-glow-pulse`}
                  >
                    <SlideIcon className="w-10 h-10 text-white" />
                  </div>

                  {/* Title and Subtitle */}
                  <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                    {slide.title}
                  </h2>
                  <p className="text-xl text-foreground/70 mb-12 max-w-2xl">
                    {slide.subtitle}
                  </p>

                  {/* Stats */}
                  <div className="grid md:grid-cols-2 gap-8 w-full">
                    {slide.stats.map((stat, statIdx) => (
                      <div key={statIdx} className="bg-white/5 rounded-xl p-6">
                        <p
                          className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${slide.color} bg-clip-text text-transparent mb-3`}
                        >
                          {stat.label}
                        </p>
                        <p className="text-base text-foreground/70">
                          {stat.description}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Slide counter */}
                  <div className="mt-12 text-foreground/60">
                    <span className="text-sm">
                      {idx + 1} of {slides.length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Why Choose ByRep Protocol?
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Powerful features designed for Web3 communities and projects
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="group glass-effect p-8 hover:border-purple-400/50 transition-all hover:glow-purple">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                Trust Verification
              </h3>
              <p className="text-foreground/70">
                Verify credibility through transparent reputation signals and
                on-chain verification.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group glass-effect p-8 hover:border-purple-400/50 transition-all hover:glow-purple">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                Community Reputation
              </h3>
              <p className="text-foreground/70">
                Build and maintain a trusted on-chain identity that grows with
                your contributions.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group glass-effect p-8 hover:border-purple-400/50 transition-all hover:glow-purple">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                Protocol Integration
              </h3>
              <p className="text-foreground/70">
                Integrate ByRep reputation standards into your ecosystem
                seamlessly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="glass-effect p-12 rounded-2xl">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              {/* Stat 1 */}
              <div>
                <div className="text-5xl font-bold gradient-text mb-2">550+</div>
                <p className="text-foreground/70 text-lg">Followers</p>
              </div>

              {/* Stat 2 */}
              <div>
                <div className="text-5xl font-bold gradient-text mb-2">250+</div>
                <p className="text-foreground/70 text-lg">Discord Members</p>
              </div>

              {/* Stat 3 */}
              <div>
                <div className="text-5xl font-bold gradient-text mb-2">170+</div>
                <p className="text-foreground/70 text-lg">Telegram Members</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Join the ByRep Community
          </h2>
          <p className="text-xl text-foreground/70 mb-12 max-w-2xl mx-auto">
            Become part of the growing network helping create a more trustworthy
            Web3 ecosystem.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="https://discord.gg/XtkMDDTbez"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 flex items-center justify-center gap-3 glow-purple"
            >
              <MessageCircle className="w-5 h-5" />
              Join Discord
            </a>
            <a
              href="https://x.com/ByRepProtocol"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-lg border border-purple-500/30 text-foreground hover:bg-purple-500/10 font-semibold transition-all flex items-center justify-center gap-3"
            >
              <Twitter className="w-5 h-5" />
              Follow on X
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
      </div>
    </div>
  );
}
