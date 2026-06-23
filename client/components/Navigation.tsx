import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";

export default function Navigation() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-background/80 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F34d8629cf52b4c2dac92d4e1cb2c887f%2Fad60c1db16854f3895523a7be880fe08?format=webp&width=800&height=1200"
              alt="ByRep Protocol"
              className="h-8 w-8 object-contain transition-transform group-hover:scale-110"
            />
            <span className="text-xl font-bold text-foreground hidden sm:inline">
              ByRep Protocol
            </span>
          </Link>

          {/* Center Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="text-foreground/80 hover:text-foreground transition-colors"
            >
              Home
            </Link>
            <Link
              to="/contact"
              className="text-foreground/80 hover:text-foreground transition-colors"
            >
              Contact Us
            </Link>
          </div>

          {/* Right Side Buttons */}
          <div className="flex items-center gap-3">
            <a
              href="https://discord.gg/XtkMDDTbez"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg border border-purple-500/30 text-purple-300 hover:bg-purple-500/10 transition-colors text-sm font-medium flex items-center gap-2"
            >
              <span>Discord</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="https://x.com/ByRepProtocol"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 transition-all text-sm font-medium flex items-center gap-2"
            >
              <span>Follow X</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
