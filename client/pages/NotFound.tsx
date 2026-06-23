import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ArrowRight } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen smooth-gradient flex flex-col">
      <Navigation />

      <div className="flex-grow flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-32">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-7xl font-bold gradient-text mb-4">404</h1>
          <p className="text-2xl font-semibold text-foreground mb-4">
            Oops! Page Not Found
          </p>
          <p className="text-lg text-foreground/70 mb-8">
            The page you're looking for doesn't exist yet. Return to home or
            explore our other sections.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/"
              className="px-8 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 flex items-center justify-center gap-2 glow-purple"
            >
              Return to Home
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="/contact"
              className="px-8 py-3 rounded-lg border border-purple-500/30 text-purple-300 hover:bg-purple-500/10 font-semibold transition-all flex items-center justify-center gap-2"
            >
              Contact Us
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default NotFound;
