import React from 'react';

const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>;

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div aria-hidden="true" className="w-8 h-8 rounded-full bg-unc-dark flex items-center justify-center">
                <span className="text-white text-[7px] font-bold font-sans">Logo</span>
              </div>
              <h2 className="font-bold text-lg text-gray-900">BrainScan</h2>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed max-w-sm">
              BrainScan: An Instrument for High-Bandwidth Real-Time Closed-Loop Neural Interfacing.
            </p>
            <p className="text-xs text-gray-600 leading-relaxed">
              Supported by NSF Major Research Instrumentation Grant{' '}
              <a
                href="https://www.nsf.gov/awardsearch/show-award?AWD_ID=2510152"
                target="_blank"
                rel="noreferrer"
                className="text-unc-ink underline underline-offset-2 hover:text-unc-dark transition-colors"
              >
                #2510152<NewTab />
              </a>
            </p>
          </div>

          <nav aria-labelledby="footer-pages" className="space-y-4">
            <h2 id="footer-pages" className="text-xs font-semibold uppercase tracking-wider text-gray-600">Pages</h2>
            <ul className="space-y-2">
              <li><a href="/why" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">About BrainScan</a></li>
              <li><a href="/application" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">Application</a></li>
              <li><a href="/publications" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">Publications</a></li>
              <li><a href="/resources" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">Resources</a></li>
              <li><a href="/people" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">People</a></li>
              <li><a href="/partners" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">Partners</a></li>
              <li><a href="/accessibility" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">Accessibility</a></li>
            </ul>
          </nav>

          <div className="space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-600">Links</h2>
            <ul className="space-y-2">
              <li>
                <a href="https://www.cs.unc.edu/~raghav/" target="_blank" rel="noreferrer" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                  Prof. Pothukuchi<NewTab />
                </a>
              </li>
              <li>
                <a href="https://www.nsf.gov/awardsearch/show-award?AWD_ID=2510152" target="_blank" rel="noreferrer" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                  NSF Award<NewTab />
                </a>
              </li>
              <li>
                <a href="https://www.unc.edu" target="_blank" rel="noreferrer" className="text-gray-600 hover:text-gray-900 transition-colors text-sm">
                  UNC Chapel Hill<NewTab />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
          <p>&copy; {new Date().getFullYear()} BrainScan. All rights reserved.</p>
          <p className="mt-2 md:mt-0">
            Website by{' '}
            <a
              href="https://www.yuyangdeng.com"
              target="_blank"
              rel="noreferrer"
              className="text-gray-700 underline underline-offset-2 hover:text-unc-ink transition-colors"
            >
              Yuyang Deng<NewTab />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
