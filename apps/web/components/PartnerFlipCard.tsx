'use client';

import React from 'react';
import { useRevealPanel } from './useRevealPanel';

export type PartnerFlipCardProps = {
  name: string;
  subtitle?: string;
  institution?: string;
  logoUrl: string;
  logoScale?: number;
  description: string;
  url?: string;
};

export function PartnerFlipCard({
  name,
  subtitle,
  institution,
  logoUrl,
  logoScale = 1,
  description,
  url,
}: PartnerFlipCardProps) {
  const { open: flipped, containerProps, triggerProps, panelProps, closeProps, panelTabIndex } = useRevealPanel();
  const scale = Math.min(logoScale, 1.4);

  return (
    <div
      className="card overflow-hidden group relative h-96"
      {...containerProps}
    >
      <div className="relative h-full flex flex-col">
        <div className="relative flex-1 bg-gradient-to-br from-unc-dark to-unc p-5 flex flex-col min-h-0">
          <div className="flex items-start gap-4">
            <div className="w-[4.5rem] h-[4.5rem] shrink-0 bg-white rounded-xl flex items-center justify-center p-2.5 shadow-sm overflow-hidden">
              <img
                src={logoUrl}
                alt={`${institution || name} logo`}
                className="max-h-full max-w-full object-contain"
                style={{ transform: scale !== 1 ? `scale(${scale})` : undefined }}
              />
            </div>
            <div className="min-w-0 pt-0.5">
              <h3 className="text-lg font-bold text-white leading-tight">{name}</h3>
              {subtitle && (
                <p className="text-sm font-semibold text-white mt-1">{subtitle}</p>
              )}
              {institution && (
                <p className="text-xs font-medium text-white/90 uppercase tracking-wider mt-2">{institution}</p>
              )}
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-gray-100 bg-white">
          <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">{description}</p>
          <button
            {...triggerProps}
            className="text-xs font-medium text-unc-ink hover:text-unc-dark underline underline-offset-2 mt-2 py-1"
          >
            Show details<span className="sr-only"> about {name}</span>
          </button>
        </div>
      </div>

      <div
        {...panelProps}
        className={`absolute inset-0 bg-white/97 backdrop-blur-sm transition-opacity duration-200 flex flex-col justify-center p-6 ${
          flipped ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <button
          {...closeProps}
          aria-label={`Close details about ${name}`}
          className="absolute top-3 right-3 p-2 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-900"
        >
          <svg aria-hidden="true" focusable="false" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-14 h-14 shrink-0 bg-gray-50 rounded-lg flex items-center justify-center p-2 overflow-hidden border border-gray-100">
            <img
              src={logoUrl}
              alt=""
              className="max-h-full max-w-full object-contain"
              style={{ transform: scale !== 1 ? `scale(${scale})` : undefined }}
            />
          </div>
          <div className="min-w-0">
            <p className="text-base font-bold text-gray-900 leading-tight">{name}</p>
            {subtitle && (
              <p className="text-xs font-semibold text-unc-ink uppercase tracking-wider mt-0.5">{subtitle}</p>
            )}
          </div>
        </div>
        {institution && <p className="text-xs text-gray-500 mb-3">{institution}</p>}
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            tabIndex={panelTabIndex}
            className="mt-4 text-unc-ink font-medium text-sm hover:text-unc-dark inline-flex items-center gap-1"
          >
            Visit site<span className="sr-only"> for {name} (opens in a new tab)</span>
            <span aria-hidden>&rarr;</span>
          </a>
        )}
      </div>
    </div>
  );
}
