import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

/**
 * The pill button used everywhere. Give it `to` for a page of this site or
 * `href` for anything outside it — external links open in a new tab.
 *
 * `size="big"` is the main call to action: taller, with the arrow in a circle.
 */
type Variant = 'red' | 'dark' | 'light' | 'outline';
type Size = 'sm' | 'md' | 'big';

interface Props {
  to?: string;
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}

const variants: Record<Variant, string> = {
  red: 'bg-red text-white',
  dark: 'bg-ink text-white',
  light: 'bg-white text-ink',
  outline: 'border border-white/30 text-white hover:border-white/60',
};

const sizes: Record<Size, string> = {
  sm: 'min-h-[42px] px-[18px] text-sm',
  md: 'min-h-[50px] px-6 text-base max-md:min-h-[46px] max-md:px-5 max-md:text-[15px]',
  big: 'min-h-[54px] pl-5 pr-1.5 text-base md:min-h-[74px] md:pl-9 md:pr-3 md:text-[22px]',
};

export function Button({ to, href, variant = 'red', size = 'md', className = '', children, onClick }: Props) {
  const classes = `inline-flex items-center justify-center gap-3 rounded-full font-bold no-underline transition-transform duration-200 hover:-translate-y-0.5 ${variants[variant]} ${sizes[size]} ${className}`;
  const content = (
    <>
      {children}
      {size === 'big' && <ArrowCircle inverted={variant !== 'red'} />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {content}
      </Link>
    );
  }
  const external = href?.startsWith('http');
  return (
    <a
      href={href}
      className={classes}
      onClick={onClick}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      {content}
    </a>
  );
}

function ArrowCircle({ inverted }: { inverted: boolean }) {
  return (
    <span
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full md:h-[52px] md:w-[52px] ${inverted ? 'bg-red' : 'bg-white'}`}
    >
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={inverted ? '#fff' : '#FA1629'} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  );
}

/** A plain text link styled in mono, for "já tenho conta →" style links. */
export function TextLink({ to, href, children, className = '' }: { to?: string; href?: string; children: ReactNode; className?: string }) {
  const classes = `font-mono text-sm font-bold text-red-soft hover:text-white ${className}`;
  if (to) return <Link to={to} className={classes}>{children}</Link>;
  const external = href?.startsWith('http');
  return (
    <a href={href} className={classes} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
      {children}
    </a>
  );
}
