"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Navbar.module.css";

interface NavbarProps {
  onOpenVendorModal?: () => void;
  language?: "en" | "hi";
  onToggleLanguage?: () => void;
}

export default function Navbar({}: NavbarProps) {
  return (
    <header className={styles.stickyHeader}>
      {/* Brand Logo - Top Left Corner (Desktop & Mobile) */}
      <Link href="/" className={styles.headerLogo} aria-label="Dusmint Home">
        <Image
          src="/images/dusmint-logo.png"
          alt="Dusmint"
          width={220}
          height={64}
          className={styles.headerLogoImg}
          priority
        />
      </Link>
    </header>
  );
}
