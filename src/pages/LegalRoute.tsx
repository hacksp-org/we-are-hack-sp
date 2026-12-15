import { lazy, Suspense } from 'react';
import type { LegalDoc } from './Legal';

// The Markdown renderer is the heaviest dependency of the site and only these
// three pages need it, so it is loaded on demand.
const Legal = lazy(() => import('./Legal').then((m) => ({ default: m.Legal })));

export function LegalRoute({ doc }: { doc: LegalDoc }) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <Legal doc={doc} />
    </Suspense>
  );
}
