"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  IconChevronDown,
  IconArrowUpRight,
} from "@tabler/icons-react";
import styles from "./Navbar.module.css";

interface NavbarProps {
  onOpenVendorModal: () => void;
  language?: "en" | "hi";
  onToggleLanguage?: () => void;
}

export default function Navbar({
  onOpenVendorModal,
  language = "en",
  onToggleLanguage,
}: NavbarProps) {
  const [aboutOpen, setAboutOpen] = useState(false);
  const isHi = language === "hi";

  return (
    <header className={styles.stickyHeader}>
      {/* Brand Logo - Top Left Corner (Desktop & Mobile) */}
      <Link href="/" className={styles.headerLogo} aria-label="Dusmint Home">
        <Image
          src="/images/dusmint-logo.png"
          alt="Dusmint"
          width={132}
          height={38}
          style={{ height: 34, width: "auto", objectFit: "contain" }}
          priority
        />
      </Link>

      {/* Desktop Navigation Links Pill (Hidden on Mobile) */}
      <nav className={styles.pillContainer} aria-label="Main Navigation">
        <div className={styles.desktopNav}>
          {/* About us with sleek dropdown */}
          <div
            className={styles.dropdownParent}
            onMouseEnter={() => setAboutOpen(true)}
            onMouseLeave={() => setAboutOpen(false)}
          >
            <button
              type="button"
              className={styles.navItemBtn}
              onClick={() => setAboutOpen((prev) => !prev)}
              aria-expanded={aboutOpen}
            >
              <span>{isHi ? "हमारे बारे में" : "About us"}</span>
              <IconChevronDown
                size={14}
                className={`${styles.chevron} ${
                  aboutOpen ? styles.chevronRotated : ""
                }`}
              />
            </button>

            {aboutOpen && (
              <div className={styles.dropdownMenu}>
                <Link
                  href="/about"
                  className={styles.dropdownLink}
                  onClick={() => setAboutOpen(false)}
                >
                  {isHi ? "डसमिट का परिचय" : "About DusMint"}
                </Link>
                <Link
                  href="/faq"
                  className={styles.dropdownLink}
                  onClick={() => setAboutOpen(false)}
                >
                  {isHi ? "सहायता व अक्सर पूछे जाने वाले सवाल" : "Help & FAQs"}
                </Link>
                <Link
                  href="/terms"
                  className={styles.dropdownLink}
                  onClick={() => setAboutOpen(false)}
                >
                  {isHi ? "नियम व गोपनीयता" : "Terms & Privacy"}
                </Link>
              </div>
            )}
          </div>

          <a href="#how-it-works" className={styles.navLink}>
            {isHi ? "यह कैसे काम करता है" : "How it works"}
          </a>

          <a href="#network" className={styles.navLink}>
            {isHi ? "दुकान नेटवर्क" : "Partner network"}
          </a>

          <a href="#why-dusmint" className={styles.navLink}>
            {isHi ? "डसमिट क्यों" : "Why Dusmint"}
          </a>

          {/* Become a Partner link with diagonal arrow */}
          <button
            type="button"
            className={styles.navItemBtn}
            onClick={onOpenVendorModal}
          >
            <span>{isHi ? "दुकान जोड़ें" : "Partner with us"}</span>
            <IconArrowUpRight size={14} className={styles.arrowIcon} />
          </button>
        </div>
      </nav>
    </header>
  );
}
