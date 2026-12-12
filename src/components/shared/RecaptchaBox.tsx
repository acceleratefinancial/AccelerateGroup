"use client";

import React, { useEffect, useRef, useState } from "react";
import { RECAPTCHA_SITE_KEY } from "@/lib/cloudcannonForm";

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      render: (
        container: HTMLElement,
        parameters: {
          sitekey: string;
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        }
      ) => number;
      reset: (widgetId?: number) => void;
    };
  }
}

interface RecaptchaBoxProps {
  onVerify: (token: string | null) => void;
  resetKey?: number;
}

const SCRIPT_ID = "google-recaptcha-explicit-script";

export default function RecaptchaBox({ onVerify, resetKey = 0 }: RecaptchaBoxProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<number | null>(null);
  const onVerifyRef = useRef(onVerify);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    onVerifyRef.current = onVerify;
  }, [onVerify]);

  // Lazy-load Google reCAPTCHA only when the user scrolls near the form
  useEffect(() => {
    if (shouldLoad || !wrapperRef.current) return;

    if (typeof IntersectionObserver === "undefined") {
      const id = window.setTimeout(() => setShouldLoad(true), 0);
      return () => window.clearTimeout(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px" }
    );

    observer.observe(wrapperRef.current);
    return () => observer.disconnect();
  }, [shouldLoad]);

  useEffect(() => {
    if (!shouldLoad) return;
    let cancelled = false;

    const renderWidget = () => {
      if (cancelled || !containerRef.current || !window.grecaptcha) return;
      if (widgetIdRef.current !== null) return;

      window.grecaptcha.ready(() => {
        if (cancelled || !containerRef.current || !window.grecaptcha) return;
        if (widgetIdRef.current !== null) return;
        containerRef.current.innerHTML = "";
        widgetIdRef.current = window.grecaptcha.render(containerRef.current, {
          sitekey: RECAPTCHA_SITE_KEY,
          callback: (token: string) => onVerifyRef.current(token),
          "expired-callback": () => onVerifyRef.current(null),
          "error-callback": () => onVerifyRef.current(null),
        });
      });
    };

    if (window.grecaptcha && typeof window.grecaptcha.render === "function") {
      renderWidget();
    } else {
      let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement("script");
        script.id = SCRIPT_ID;
        script.src = "https://www.google.com/recaptcha/api.js?render=explicit";
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }

      const poll = window.setInterval(() => {
        if (window.grecaptcha && typeof window.grecaptcha.render === "function") {
          window.clearInterval(poll);
          renderWidget();
        }
      }, 150);

      return () => {
        cancelled = true;
        window.clearInterval(poll);
      };
    }

    return () => {
      cancelled = true;
    };
  }, [shouldLoad]);

  useEffect(() => {
    if (resetKey > 0 && widgetIdRef.current !== null && window.grecaptcha) {
      window.grecaptcha.reset(widgetIdRef.current);
      onVerifyRef.current(null);
    }
  }, [resetKey]);

  return (
    <div ref={wrapperRef} className="pt-1 min-h-[78px]">
      <div ref={containerRef} />
    </div>
  );
}
