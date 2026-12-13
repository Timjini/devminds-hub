"use client";

import { ModeToggle } from "@/app/components/common/mode-toggle";
import { navLinks } from "@/app/data/temp";
import { DialogTitle } from "@/components/ui/dialog";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { AnimatePresence, motion, Variants } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

// Motion variants for drawer slide
const drawerVariants: Variants = {
  hidden: { x: "100%", opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    x: "100%",
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: [0.36, 0, 0.66, -0.56],
    },
  },
};

const navContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.15,
    },
  },
};

const navItemVariants: Variants = {
  hidden: { opacity: 0, x: 30, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const Navbar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (

    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 inset-x-4 md:inset-x-8 z-50 pointer-events-none"
    >
      <nav className="max-w-7xl mx-auto px-6 py-3 md:py-4 flex items-center justify-between pointer-events-auto rounded-full bg-white/10 dark:bg-stone-950/40 backdrop-blur-md border border-white/20 dark:border-white/10 shadow-lg shadow-black/5 dark:shadow-black/20 transition-all duration-300">
        {/* Logo */}
        <Link
          href="/"
          className="relative z-10 transition-transform hover:scale-105 shrink-0"
        >
          <Image
            src="https://pub-bc4cae30cb704275a2d82ae56b32c9b6.r2.dev/dcpa/dcpa-logo.png"
            alt="Chambers For Sport"
            width={180}
            height={180}
            className="h-10 md:h-14 w-auto object-contain dark:invert dark:brightness-0"
            priority
          />
        </Link>

        {/* Right Controls Container */}
        <div className="flex items-center gap-3 md:gap-6">
          <ModeToggle />

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger>
              <button className="group flex items-center gap-3 focus:outline-none">
                <span className="font-aldrich text-xs uppercase tracking-[0.3em] text-stone-700 dark:text-stone-300 group-hover:text-brand-primary transition-colors hidden md:block">
                  Menu
                </span>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-stone-900/80 dark:bg-stone-100/10 backdrop-blur-sm p-2.5 md:p-3 rounded-full border border-stone-700/50 dark:border-stone-500/30 group-hover:border-red-600 transition-all"
                >
                  <Menu className="text-white dark:text-stone-100 w-5 h-5" />
                </motion.div>
              </button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-full md:max-w-4xl bg-stone-950 border-none p-0 flex h-full max-h-screen flex-col overflow-hidden [&>button]:hidden"
            >
              <DialogTitle className="sr-only" aria-describedby="title">
                Navigation Menu
              </DialogTitle>

              <AnimatePresence mode="wait">
                {isOpen && (
                  <motion.div
                    key="drawer-content"
                    variants={drawerVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="flex flex-col h-full w-full overflow-y-auto"
                  >
                    {/* CLOSE BUTTON OVERRIDE */}
                    <div className="sticky top-0 right-0 z-50 flex justify-end p-6 bg-stone-950/80 backdrop-blur-md shrink-0">
                      <SheetClose className="bg-brand-primary p-3 rounded-full text-white hover:bg-stone-900 transition-all border border-brand-primary hover:border-stone-700 focus:outline-none">
                        <X className="w-6 h-6" />
                      </SheetClose>
                    </div>

                    {/* ANIMATED NAV LINKS CONTAINER */}
                    <motion.div
                      variants={navContainerVariants}
                      initial="hidden"
                      animate="visible"
                      className="relative z-10 px-8 sm:px-4 md:px-2 py-6 my-auto flex flex-col gap-3 md:gap-4"
                    >
                      {navLinks.map((link, index) => {
                        const isActive = pathname === link.href;
                        return (
                          <motion.div
                            key={link.name}
                            variants={navItemVariants}
                            whileHover={{ x: 6 }}
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 20,
                            }}
                          >
                            <SheetClose>
                              <Link
                                href={link.href}
                                className="group flex items-center gap-3 sm:gap-4 py-1"
                              >
                                <span className="hidden sm:inline-block font-aldrich text-brand-primary text-sm md:text-base font-bold opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 shrink-0">
                                  0{index + 1}
                                </span>
                                <h2
                                  className={`font-aldrich text-base sm:text-lg lg:text-xl font-black uppercase tracking-tight transition-all truncate leading-tight
                                  ${
                                    isActive
                                      ? "text-brand-primary"
                                      : "text-white group-hover:text-brand-primary"
                                  }
                                `}
                                >
                                  {link.name}
                                </h2>
                                <ArrowRight className="hidden sm:block w-5 h-5 lg:w-6 lg:h-6 text-brand-primary opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0 shrink-0" />
                              </Link>
                            </SheetClose>
                          </motion.div>
                        );
                      })}
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  );
};

export default Navbar;