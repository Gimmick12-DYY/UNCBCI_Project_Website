import React from 'react';
import publications from '../../data/publications.json';

type Publication = {
  id: string;
  title: string;
  authors: string[];
  venue?: string;
  year?: number;
  url?: string;
};

export const metadata = {
  title: 'Publications',
  description: 'Publications from the BrainScan project team in neural engineering, computer architecture, and data processing.',
};

export default function PublicationsPage() {
  const pubs = (publications as Publication[]).sort((a, b) => (b.year || 0) - (a.year || 0));

  return (
    <div>
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 py-16 md:py-20 text-center">
          <p className="section-label mb-3">Publications</p>
          <h1 className="font-serif text-4xl md:text-5xl text-gray-900 mb-4">Publications</h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Our team publishes cutting-edge work in neural engineering, computer architecture, and data processing.
            These papers represent the foundational research behind BrainScan—from custom neural processing chips
            and BrainCore architecture to the signal processing methods the instrument builds on.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-12">
        <div className="space-y-4">
          {pubs.map((p) => (
            <article key={p.id} className="card p-6 flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <h2 className="text-lg font-bold text-gray-900 mb-2 leading-tight">
                  {p.url ? (
                    <a href={p.url} className="hover:text-unc-ink hover:underline underline-offset-4 transition-colors">
                      {p.title}
                    </a>
                  ) : (
                    p.title
                  )}
                </h2>
                <p className="text-sm text-gray-600 mb-1">{p.authors.join(', ')}</p>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  {p.venue && <span className="font-semibold text-unc-ink">{p.venue}</span>}
                  {p.venue && p.year && <span aria-hidden="true">&middot;</span>}
                  {p.year && <span>{p.year}</span>}
                </div>
              </div>
              {p.url && (
                <div className="flex-shrink-0 self-start md:self-center">
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 text-gray-600 rounded-lg hover:border-unc-ink hover:text-unc-ink transition-all text-sm font-medium"
                  >
                    View Paper
                    <svg aria-hidden="true" focusable="false" className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg><span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
