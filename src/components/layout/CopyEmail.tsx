import { useState } from 'react';
import { contactEmail, links } from '../../lib/links';

/**
 * The contact e-mail. It is a normal mailto link, but a computer with no
 * mail app set up does nothing when you click one, so the click also copies
 * the address and says so, in place of the address for a moment.
 */
export function CopyEmail({ className = '' }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
    } catch {
      // Clipboard API blocked (no permission, not focused, old browser): copy through a selection.
      const field = document.createElement('textarea');
      field.value = contactEmail;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      const done = document.execCommand('copy');
      field.remove();
      if (!done) return; // nothing copied: the mailto link still does its job
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <a href={links.contact} onClick={copy} className={className} aria-live="polite">
      {copied ? 'e-mail copiado ✓' : contactEmail}
    </a>
  );
}
