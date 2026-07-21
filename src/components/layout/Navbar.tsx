"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Phone, Search, X } from "lucide-react";
import { NAV_ITEMS, COMPANY } from "@/data/nav";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
    setSearchOpen(false);
  }, [pathname]);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/realisations?q=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
      setQuery("");
    }
  }

  const solid = scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? "bg-navy-950/95 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="border-b border-white/5">
        <div className="container-wb hidden items-center justify-between py-2 text-xs text-white/60 lg:flex">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Phone size={13} className="text-gold-400" /> {COMPANY.phoneDisplay}
            </span>
            <span>{COMPANY.email}</span>
          </div>
          <div className="flex items-center gap-2 tracking-wide">
            <span>Cameroun</span>
            <span className="text-gold-500">•</span>
            <span>Tunisie</span>
            <span className="text-gold-500">•</span>
            <span>Allemagne</span>
          </div>
        </div>
      </div>

      <nav className="container-wb flex items-center justify-between py-4">
        <Link href="/" className="flex items-center">
          <Image
            src="/images/logo/willbric-logo-light.png"
            alt="Willbric Construction"
            width={358}
            height={238}
            priority
            className="h-12 w-auto"
          />
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <div
              key={item.href}
              className="relative"
              onMouseEnter={() => item.children && setOpenMenu(item.label)}
              onMouseLeave={() => item.children && setOpenMenu(null)}
            >
              <Link
                href={item.href}
                className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  pathname === item.href ? "text-gold-400" : "text-white/85 hover:text-gold-400"
                }`}
              >
                {item.label}
                {item.children && <ChevronDown size={14} className="opacity-70" />}
              </Link>

              <AnimatePresence>
                {item.children && openMenu === item.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-4"
                  >
                    <div className="grid grid-cols-2 gap-1 rounded-xl border border-white/10 bg-navy-950/98 p-4 shadow-2xl backdrop-blur-xl">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="group flex flex-col gap-1 rounded-lg px-4 py-3 transition-colors duration-200 hover:bg-white/5"
                        >
                          <span className="text-sm font-semibold text-white group-hover:text-gold-400">
                            {child.label}
                          </span>
                          <span className="text-xs leading-snug text-white/50">{child.description}</span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            aria-label="Rechercher"
            onClick={() => setSearchOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors duration-200 hover:border-gold-500 hover:text-gold-400"
          >
            <Search size={16} />
          </button>
          <Button href="/devis" variant="gold" className="px-6 py-3 text-xs">
            Demander un devis
          </Button>
        </div>

        <button
          aria-label="Ouvrir le menu"
          onClick={() => setMobileOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white lg:hidden"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="hidden overflow-hidden border-t border-white/10 bg-navy-950/98 lg:block"
          >
            <form onSubmit={handleSearch} className="container-wb flex items-center gap-3 py-4">
              <Search size={18} className="text-gold-400" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher un projet, un service, une actualité…"
                className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-navy-950 lg:hidden"
          >
            <div className="container-wb flex flex-col gap-1 py-4">
              <form onSubmit={handleSearch} className="mb-3 flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5">
                <Search size={16} className="text-gold-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Rechercher…"
                  className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
                />
              </form>
              {NAV_ITEMS.map((item) => (
                <div key={item.href} className="border-b border-white/5 py-2">
                  <Link href={item.href} className="block py-2 text-sm font-medium text-white">
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-3 flex flex-col gap-1 pb-2">
                      {item.children.map((child) => (
                        <Link key={child.href} href={child.href} className="py-1.5 text-xs text-white/60">
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Button href="/devis" variant="gold" className="mt-3 w-full justify-center">
                Demander un devis
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
