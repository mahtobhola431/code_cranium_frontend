"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Zap,  X, Rss } from "lucide-react";

const LINKS = {
  Explore: [
    { label: "Home", href: "/" },
    { label: "Blogs", href: "/blogs" },
    { label: "Memes", href: "/memes" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
  ],
  Account: [
    { label: "Sign in", href: "/auth" },
    { label: "Get started", href: "/auth" },
  ],
};

const SOCIALS = [

  { icon: X, href: "https://twitter.com", label: "Twitter" },
  { icon: Rss, href: "/rss", label: "RSS" },
];

export default function Footer() {
  const router = useRouter();

  const navigate = (href: string) => {
    if (href.startsWith("http")) {
      window.open(href, "_blank", "noopener noreferrer");
    } else {
      router.push(href);
    }
  };

  return (
    <footer className="relative bg-[#0a0a10] border-t border-white/[0.06] overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-indigo-600/8 blur-[80px] pointer-events-none" />

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: "36px 36px",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-5 md:px-8 pt-14 pb-8">

        {/* Top section */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 md:gap-8 pb-12 border-b border-white/[0.06]">

          {/* Brand col — spans 2 on md */}
          <div className="col-span-2 flex flex-col gap-5">
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-2 group w-fit cursor-pointer"
            >
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-md shadow-indigo-500/30 group-hover:shadow-indigo-500/50 transition-shadow duration-200">
                <Zap className="w-3.5 h-3.5 text-white fill-white" />
              </div>
              <span className="text-white font-bold text-[15px] tracking-tight">
                Code<span className="text-indigo-400">Cranium</span>
              </span>
            </button>

            <p className="text-white/30 text-sm leading-relaxed max-w-[220px]">
              A space for developers to read, laugh, and level up — one post at a time.
            </p>

            {/* Socials */}
            <div className="flex items-center gap-2">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <motion.button
                  key={label}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ duration: 0.15 }}
                  onClick={() => navigate(href)}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/8 hover:border-white/15 flex items-center justify-center text-white/35 hover:text-white/70 transition-colors duration-150 cursor-pointer"
                >
                  <Icon className="w-3.5 h-3.5" />
                </motion.button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([group, items], gi) => (
            <motion.div
              key={group}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: gi * 0.07, duration: 0.35, ease: "easeOut" }}
              className="flex flex-col gap-3"
            >
              <span className="text-[11px] font-semibold text-white/20 uppercase tracking-[0.12em]">
                {group}
              </span>
              <ul className="flex flex-col gap-2">
                {items.map(({ label, href }) => (
                  <li key={label}>
                    <button
                      onClick={() => navigate(href)}
                      className="text-sm text-white/35 hover:text-white/75 transition-colors duration-150 cursor-pointer text-left"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6">
          <p className="text-[12px] text-white/15">
            © {new Date().getFullYear()} CodeCranium. All rights reserved.
          </p>

          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-white/15">Built with</span>
            <div className="flex items-center gap-1">
              {["Next.js", "Tailwind", "Framer"].map((tech, i) => (
                <span
                  key={tech}
                  className="text-[11px] text-white/25 bg-white/5 border border-white/8 px-2 py-0.5 rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}