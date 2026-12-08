import React from 'react';

const icons = {
  throughput: (
    <svg aria-hidden="true" focusable="false" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
  ),
  power: (
    <svg aria-hidden="true" focusable="false" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 10.5h.375c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125H21M3.75 18h15A2.25 2.25 0 0021 15.75v-6a2.25 2.25 0 00-2.25-2.25h-15A2.25 2.25 0 001.5 9.75v6A2.25 2.25 0 003.75 18z" />
    </svg>
  ),
  realtime: (
    <svg aria-hidden="true" focusable="false" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3" />
    </svg>
  ),
  portable: (
    <svg aria-hidden="true" focusable="false" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z" />
    </svg>
  ),
};

const capabilities = [
  { stat: '>100 Mbps', label: 'Neural data throughput', icon: icons.throughput },
  { stat: '<1 W', label: 'Power consumption', icon: icons.power },
  { stat: 'Real-Time', label: 'Closed-loop interfacing', icon: icons.realtime },
  { stat: 'Portable', label: 'Untethered operation', icon: icons.portable },
];

export function CapabilityGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {capabilities.map((cap) => (
        <div key={cap.stat} className="text-center p-6 rounded-2xl bg-gray-50/80 border border-gray-100">
          <div className="w-10 h-10 rounded-xl bg-unc/10 text-unc-ink flex items-center justify-center mx-auto mb-3">
            {cap.icon}
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">{cap.stat}</div>
          <div className="text-sm text-gray-500">{cap.label}</div>
        </div>
      ))}
    </div>
  );
}
