import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  Twitter,
  MessageCircle,
  Send,
  Github,
  Mail,
  ExternalLink,
} from "lucide-react";

export default function Contact() {
  const contacts = [
    {
      name: "X (Twitter)",
      icon: Twitter,
      link: "https://x.com/ByRepProtocol",
      description: "Follow us for updates and announcements",
    },
    {
      name: "Discord",
      icon: MessageCircle,
      link: "https://discord.gg/XtkMDDTbez",
      description: "Join our community server",
    },
    {
      name: "Telegram",
      icon: Send,
      link: "https://t.me/ByRepProtocol",
      description: "Connect with us on Telegram",
    },
    {
      name: "GitHub",
      icon: Github,
      link: "#",
      description: "Coming soon",
      disabled: true,
    },
    {
      name: "Email",
      icon: Mail,
      link: "mailto:byrepprotocol@gmail.com",
      description: "byrepprotocol@gmail.com",
    },
  ];

  return (
    <div className="min-h-screen smooth-gradient">
      <Navigation />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              <span className="gradient-text">Get in Touch</span>
            </h1>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              We'd love to hear from you. Reach out through any of our official
              channels.
            </p>
          </div>

          {/* Contact Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {contacts.map((contact) => {
              const Icon = contact.icon;
              return (
                <a
                  key={contact.name}
                  href={contact.disabled ? "#" : contact.link}
                  target={
                    contact.link.startsWith("http") ? "_blank" : undefined
                  }
                  rel={
                    contact.link.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className={`group glass-effect p-8 rounded-xl transition-all hover:border-purple-400/50 ${
                    contact.disabled
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:glow-purple"
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    {!contact.disabled && (
                      <ExternalLink className="w-4 h-4 text-foreground/40 group-hover:text-foreground/70 transition-colors" />
                    )}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {contact.name}
                  </h3>
                  <p className="text-foreground/70">
                    {contact.description}
                  </p>
                </a>
              );
            })}
          </div>

          {/* Additional Contact Info */}
          <div className="glass-effect p-12 rounded-2xl text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Prefer Email?
            </h2>
            <p className="text-foreground/70 mb-6">
              Send us a message directly at:
            </p>
            <a
              href="mailto:byrepprotocol@gmail.com"
              className="inline-block px-8 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 glow-purple"
            >
              byrepprotocol@gmail.com
            </a>
          </div>

          {/* Quick Links */}
          <div className="mt-12 text-center">
            <p className="text-foreground/60 mb-6">
              Want to learn more about ByRep Protocol?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/"
                className="px-6 py-2 rounded-lg border border-purple-500/30 text-purple-300 hover:bg-purple-500/10 font-semibold transition-all"
              >
                Back to Home
              </a>
              <a
                href="#"
                className="px-6 py-2 rounded-lg text-purple-300 hover:text-purple-200 font-semibold transition-all"
              >
                View Documentation
              </a>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
