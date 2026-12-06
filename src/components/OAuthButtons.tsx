'use client';

import React from 'react';
import { OAuthProviderName } from '@/lib/oauth';

interface OAuthButtonsProps {
  onSelect: (provider: OAuthProviderName) => void;
  disabled?: boolean;
  loadingProvider?: OAuthProviderName | null;
}

export default function OAuthButtons({
  onSelect,
  disabled = false,
  loadingProvider = null,
}: OAuthButtonsProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          margin: '1.25rem 0 0.5rem',
          color: 'var(--text-muted, #94a3b8)',
          fontSize: '0.78rem',
          fontWeight: 600,
        }}
      >
        <div style={{ flex: 1, height: '1px', background: 'rgba(148, 163, 184, 0.25)' }} />
        <span>OR CONTINUE WITH</span>
        <div style={{ flex: 1, height: '1px', background: 'rgba(148, 163, 184, 0.25)' }} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
        <button
          type="button"
          disabled={disabled}
          onClick={() => onSelect('google')}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.55rem',
            padding: '0.85rem 1rem',
            borderRadius: '14px',
            border: '1px solid rgba(148, 163, 184, 0.3)',
            background: '#fff',
            color: '#0f172a',
            fontWeight: 700,
            fontSize: '0.88rem',
            cursor: disabled ? 'not-allowed' : 'pointer',
            opacity: disabled ? 0.65 : 1,
            transition: 'all 0.15s ease',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
            />
          </svg>
          <span>{loadingProvider === 'google' ? 'Connecting...' : 'Google'}</span>
        </button>

        <button
          type="button"
          disabled={disabled}
          onClick={() => onSelect('microsoft')}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.55rem',
            padding: '0.85rem 1rem',
            borderRadius: '14px',
            border: '1px solid rgba(148, 163, 184, 0.3)',
            background: '#fff',
            color: '#0f172a',
            fontWeight: 700,
            fontSize: '0.88rem',
            cursor: disabled ? 'not-allowed' : 'pointer',
            opacity: disabled ? 0.65 : 1,
            transition: 'all 0.15s ease',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 23 23" aria-hidden="true">
            <path fill="#f35325" d="M1 1h10v10H1z" />
            <path fill="#81bc06" d="M12 1h10v10H12z" />
            <path fill="#05a6f0" d="M1 12h10v10H1z" />
            <path fill="#ffba08" d="M12 12h10v10H12z" />
          </svg>
          <span>{loadingProvider === 'microsoft' ? 'Connecting...' : 'Microsoft'}</span>
        </button>
      </div>
    </div>
  );
}
