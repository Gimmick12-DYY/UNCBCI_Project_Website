import React from 'react';

export const metadata = {
  title: 'Accessibility',
  description: 'Accessibility statement for the BrainScan / UNC BCI Project website.',
};

const linkClass = 'text-unc-ink underline underline-offset-4 hover:text-unc-dark';

export default function AccessibilityPage() {
  return (
    <article className="max-w-3xl mx-auto px-6 py-16 space-y-10">
      <header className="space-y-4">
        <p className="section-label">Accessibility</p>
        <h1 className="font-serif text-4xl md:text-5xl text-gray-900">Accessibility Statement</h1>
        <p className="text-lg text-gray-700 leading-relaxed">
          The BrainScan project at UNC-Chapel Hill is committed to making this website usable by everyone, including
          people with disabilities.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-gray-900">Our standard</h2>
        <p className="text-gray-700 leading-relaxed">
          This site follows the{' '}
          <a className={linkClass} href="https://digitalaccessibility.unc.edu/digital-accessibility-standards/">
            UNC-Chapel Hill Digital Accessibility Standards
          </a>
          , which adopt the{' '}
          <a className={linkClass} href="https://www.w3.org/TR/WCAG22/">
            Web Content Accessibility Guidelines (WCAG) 2.2 Level AA
          </a>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-gray-900">What we have done</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed">
          <li>A &ldquo;Skip to main content&rdquo; link and consistent page landmarks on every page.</li>
          <li>Everything works with a keyboard, with a clearly visible focus indicator.</li>
          <li>Details shown on hover (team bios, partner details, system components) can also be opened with a button and closed with Escape.</li>
          <li>Text and controls meet WCAG AA color-contrast ratios.</li>
          <li>Text alternatives for informative images; decorative images and icons are hidden from screen readers.</li>
          <li>Labelled form fields, unique page titles and a logical heading structure.</li>
          <li>Animation is reduced when your device is set to reduce motion.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-gray-900">Report a barrier</h2>
        <p className="text-gray-700 leading-relaxed">
          If anything on this site is hard to use, please email{' '}
          <a className={linkClass} href="mailto:raghav@cs.unc.edu?subject=BrainScan%20website%20accessibility">
            raghav@cs.unc.edu
          </a>{' '}
          with the page address and a description of the problem, and we will provide the information in another
          format. You can also contact the{' '}
          <a className={linkClass} href="https://digitalaccessibility.unc.edu/">
            UNC Digital Accessibility Office
          </a>
          .
        </p>
      </section>
    </article>
  );
}
