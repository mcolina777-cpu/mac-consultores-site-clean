"use client";

import { useEffect } from "react";

const INTERACTIVE_SELECTOR =
  ".btn, .btn-primary, .btn-outline, .btn-secondary, a.card, .card.hover-lift, .card-link, .news-link, .channel-card, .social-brand-card, .footer-brand-header, .footer-cta-btn, .mac-whatsapp-float, .hero-audio-btn, .mobile-menu-text-btn, .lang-btn, .mli-modal-close-btn, .mli-review-edit-btn, nav .logo";

const TOUCH_ACTIVE_CLASS = "is-touch-active";
const RELEASE_DELAY_MS = 150;
const MOVE_THRESHOLD_PX = 10;

/**
 * Enables CSS :active pseudo-class feedback on iOS Safari touch interactions
 * and applies .is-touch-active immediately on touch pointerdown for ≤1024px viewports
 * without delaying native link navigation.
 */
export default function TouchActiveEnabler() {
  useEffect(() => {
    let activeEl: HTMLElement | null = null;
    let releaseTimer: number | null = null;
    let startX: number | null = null;
    let startY: number | null = null;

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

    const noop = () => {};

    const handlePointerDown = (event: PointerEvent) => {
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

    document.addEventListener("touchstart", noop, { passive: true });
    document.addEventListener("pointerdown", handlePointerDown, { passive: true });
    document.addEventListener("touchmove", handleTouchMove, { passive: true });
    document.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.addEventListener("pointercancel", clearTouchActive, { passive: true });
    document.addEventListener("scroll", clearTouchActive, { passive: true, capture: true });

    return () => {
      clearTouchActive();
      document.removeEventListener("touchstart", noop);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("pointercancel", clearTouchActive);
      document.removeEventListener("scroll", clearTouchActive, { capture: true });
    };
  }, []);

  return null;
}
