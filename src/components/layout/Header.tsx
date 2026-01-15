"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { Logo } from "@/components/shared/Logo";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";

// 헤더 컴포넌트 (스크롤 시 배경 전환)
export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  const headerOpacity = useTransform(scrollY, [0, 100], [0, 1]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 10);
  });

  return (
    <motion.header
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-16 transition-colors duration-300",
        isScrolled && "border-b"
      )}
    >
      <motion.div
        className="absolute inset-0 bg-background/80 backdrop-blur-md"
        style={{ opacity: headerOpacity }}
      />

      <Container className="relative flex h-full items-center justify-between">
        <Logo />
        <div className="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </Container>
    </motion.header>
  );
}
