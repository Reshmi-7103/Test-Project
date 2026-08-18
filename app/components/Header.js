"use client";

import Image from "next/image";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">

      {/* =========================
          TOP HEADER
      ========================= */}

      <div className="top-header">
        <div className="header-container">

          {/* Enago Logo */}
          <Image
            src="/images/logo-enago.png"
            alt="Enago"
            width={135}
            height={45}
            className="enago-logo"
          />

          {/* Right Side Buttons */}
          <div className="header-actions">

            {/* Contact */}
            <button className="contact-btn">
              <Image
                src="/images/head-icon.png"
                alt=""
                width={16}
                height={16}
              />

              <span className="contact-text">
                お問い合わせ
              </span>

              <span className="arrow">⌄</span>
            </button>

            {/* Login */}
            <button className="login-btn">
              マイページへログイン
            </button>

            {/* Order */}
            <button className="order-btn">
              お見積もり・ご注文
            </button>

          </div>

          {/* =========================
              MOBILE THREE DOT BUTTON
          ========================= */}

          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            ⋮
          </button>

        </div>
      </div>


      {/* =========================
          DESKTOP NAVIGATION
      ========================= */}

      <nav className="navigation">
        <div className="nav-container">

          {/* Home */}
          <a href="#" className="home-icon">
            <Image
              src="/images/home-icon.png"
              alt="Home"
              width={25}
              height={25}
            />
          </a>

          {/* Navigation Items */}

          <a href="#" className="active">
            英語ネイティブの英文校正
            <span>⌄</span>
          </a>

          <a href="#">
            ジャーナル投稿支援
            <span>⌄</span>
          </a>

          <a href="#">
            学術AIツール
            <span>⌄</span>
          </a>

          <a href="#">
            学術翻訳
            <span>⌄</span>
          </a>

          <a href="#">
            エナゴについて
            <span>⌄</span>
          </a>

          <a href="#">
            FAQ & 学習リソース
            <span>⌄</span>
          </a>

        </div>
      </nav>


      {/* =========================
          MOBILE SIDEBAR
      ========================= */}

      <div
        className={`sidebar-overlay ${
          menuOpen ? "show" : ""
        }`}
        onClick={() => setMenuOpen(false)}
      >

        <aside
          className={`sidebar ${
            menuOpen ? "open" : ""
          }`}
          onClick={(e) => e.stopPropagation()}
        >

          {/* Sidebar Header */}

          <div className="sidebar-header">

            <span>メニュー</span>

            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            >
              ×
            </button>

          </div>


          {/* Sidebar Links */}

          <div className="sidebar-links">

            <a
              href="#"
              onClick={() => setMenuOpen(false)}
            >
              ホーム
            </a>

            <a
              href="#"
              onClick={() => setMenuOpen(false)}
            >
              英語ネイティブの英文校正
            </a>

            <a
              href="#"
              onClick={() => setMenuOpen(false)}
            >
              ジャーナル投稿支援
            </a>

            <a
              href="#"
              onClick={() => setMenuOpen(false)}
            >
              学術AIツール
            </a>

            <a
              href="#"
              onClick={() => setMenuOpen(false)}
            >
              学術翻訳
            </a>

            <a
              href="#"
              onClick={() => setMenuOpen(false)}
            >
              エナゴについて
            </a>

            <a
              href="#"
              onClick={() => setMenuOpen(false)}
            >
              FAQ & 学習リソース
            </a>

          </div>

        </aside>

      </div>

    </header>
  );
}