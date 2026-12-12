'use client';

import React, { useEffect, useRef } from 'react';
import Script from 'next/script';

type TurnstileWidgetId = string;
type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action?: string;
      theme?: 'light' | 'dark' | 'auto';
      callback: (token: string) => void;
      'expired-callback'?: () => void;
      'error-callback'?: () => void;
    }
  ) => TurnstileWidgetId;
  reset: (widgetId: TurnstileWidgetId) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

interface TurnstileWidgetProps {
  action: string;
  onVerify: (token: string) => void;
  resetTrigger?: number;
}

const SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '0x4AAAAAAGsRMTGmyWgo_QRP';

export default function TurnstileWidget({
  action,
  onVerify,
  resetTrigger = 0,
}: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<TurnstileWidgetId | null>(null);

  const renderWidget = () => {
    if (!containerRef.current || !window.turnstile || widgetIdRef.current !== null) {
      return;
    }
    widgetIdRef.current = window.turnstile.render(containerRef.current, {
      sitekey: SITE_KEY,
      action,
      theme: 'light',
      callback: (token: string) => onVerify(token),
      'expired-callback': () => onVerify(''),
      'error-callback': () => onVerify(''),
    });
  };

  useEffect(() => {
    if (window.turnstile) {
      renderWidget();
    }
  }, []);

  useEffect(() => {
    if (resetTrigger > 0 && widgetIdRef.current !== null && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current);
      onVerify('');
    }
  }, [resetTrigger]);

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={renderWidget}
      />
      <div
        ref={containerRef}
        style={{
          margin: '1rem 0',
          display: 'flex',
          justifyContent: 'center',
          minHeight: '65px',
        }}
      />
    </>
  );
}
