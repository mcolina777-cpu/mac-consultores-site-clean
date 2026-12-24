"use client";

import { useEffect } from "react";

const INTERACTIVE_SELECTOR =
  ".btn, .btn-primary, .btn-outline, .btn-secondary, a.card, .card.hover-lift, .card-link, .news-link, .channel-card, .social-brand-card, .footer-brand-header, .footer-cta-btn, .mac-whatsapp-float, .hero-audio-btn, .mobile-menu-text-btn, .lang-btn, .mli-modal-close-btn, .mli-review-edit-btn, nav .logo";

const TOUCH_ACTIVE_CLASS = "is-touch-active";
const RELEASE_DELAY_MS = 150;
const MOVE_THRESHOLD_PX = 10;
const NAV_DELAY_MS = 120;

/**
 * Enables CSS :active pseudo-class feedback on iOS Safari touch interactions,
 * applies .is-touch-active immediately on touch pointerdown for ≤1024px viewports,
 * and briefly delays internal <Link> click navigation so touch feedback renders visibly.
 */
export default function TouchActiveEnabler() {
  useEffect(() => {
    let activeEl: HTMLElement | null = null;
    let releaseTimer: number | null = null;
    let navTimer: number | null = null;
    let startX: number | null = null;
    let startY: number | null = null;
    let lastPointerType: string | null = null;
    let isBypassingClick = false;

    const clearTouchActive = () => {
      if (releaseTimer !== null) {
        window.clearTimeout(releaseTimer);
        releaseTimer = null;
      }
      if (activeEl) {
        activeEl.classList.remove(TOUCH_ACTIVE_CLASS);
        activeEl = null;
      }
      startX = null;
      startY = null;
    };

    const clearNavTimer = () => {
      if (navTimer !== null) {
        window.clearTimeout(navTimer);
        navTimer = null;
      }
    };

    const noop = () => {};

    const handlePointerDown = (event: PointerEvent) => {
      lastPointerType = event.pointerType;

      if (event.pointerType !== "touch" || window.innerWidth > 1024) {
        clearTouchActive();
        return;
      }
      if (!(event.target instanceof Element)) {
        return;
      }

      const target = event.target.closest<HTMLElement>(INTERACTIVE_SELECTOR);
      if (!target) {
        clearTouchActive();
        return;
      }

      clearTouchActive();
      startX = event.clientX;
      startY = event.clientY;
      target.classList.add(TOUCH_ACTIVE_CLASS);
      activeEl = target;
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (!activeEl || startX === null || startY === null || event.touches.length === 0) {
        return;
      }
      const touch = event.touches[0];
      if (Math.hypot(touch.clientX - startX, touch.clientY - startY) > MOVE_THRESHOLD_PX) {
        clearTouchActive();
      }
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (event.pointerType !== "touch" || !activeEl) {
        return;
      }
      if (releaseTimer !== null) {
        window.clearTimeout(releaseTimer);
      }
      const elementToRelease = activeEl;
      releaseTimer = window.setTimeout(() => {
        elementToRelease.classList.remove(TOUCH_ACTIVE_CLASS);
        if (activeEl === elementToRelease) {
          activeEl = null;
          startX = null;
          startY = null;
        }
        releaseTimer = null;
      }, RELEASE_DELAY_MS);
    };

    const handleClickCapture = (event: MouseEvent) => {
      if (isBypassingClick) {
        return;
      }

      if (navTimer !== null) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }

      if (
        lastPointerType !== "touch" ||
        window.innerWidth > 1024 ||
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element)
      ) {
        return;
      }

      const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || !anchor.classList.contains(TOUCH_ACTIVE_CLASS)) {
        return;
      }

      if (
        anchor.hasAttribute("download") ||
        anchor.getAttribute("target")?.toLowerCase() === "_blank"
      ) {
        return;
      }

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#")) {
        return;
      }

      let parsedUrl: URL;
      try {
        parsedUrl = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (
        (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") ||
        parsedUrl.origin !== window.location.origin
      ) {
        return;
      }

      if (
        parsedUrl.pathname === window.location.pathname &&
        parsedUrl.search === window.location.search &&
        parsedUrl.hash !== ""
      ) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      if (releaseTimer !== null) {
        window.clearTimeout(releaseTimer);
        releaseTimer = null;
      }
      anchor.classList.add(TOUCH_ACTIVE_CLASS);
      activeEl = anchor;

      navTimer = window.setTimeout(() => {
        navTimer = null;
        isBypassingClick = true;
        try {
          anchor.click();
        } finally {
          isBypassingClick = false;
        }
        releaseTimer = window.setTimeout(() => {
          anchor.classList.remove(TOUCH_ACTIVE_CLASS);
          if (activeEl === anchor) {
            activeEl = null;
            startX = null;
            startY = null;
          }
          releaseTimer = null;
        }, 50);
      }, NAV_DELAY_MS);
    };

    document.addEventListener("touchstart", noop, { passive: true });
    document.addEventListener("pointerdown", handlePointerDown, { passive: true });
    document.addEventListener("touchmove", handleTouchMove, { passive: true });
    document.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.addEventListener("pointercancel", clearTouchActive, { passive: true });
    document.addEventListener("scroll", clearTouchActive, { passive: true, capture: true });
    document.addEventListener("click", handleClickCapture, { capture: true });

    return () => {
      clearNavTimer();
      clearTouchActive();
      isBypassingClick = false;
      document.removeEventListener("touchstart", noop);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("pointercancel", clearTouchActive);
      document.removeEventListener("scroll", clearTouchActive, { capture: true });
      document.removeEventListener("click", handleClickCapture, { capture: true });
    };
  }, []);

  return null;
}
