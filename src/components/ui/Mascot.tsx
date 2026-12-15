import { images } from '../../content/images';

const mascots = images.mascots;

/** The capybara; `coding` sits in a rounded box because it is drawn on dark grey. */
export function Mascot({ kind, className = '', alt = '' }: { kind: keyof typeof mascots; className?: string; alt?: string }) {
  if (kind === 'coding') {
    return (
      <div className={`overflow-hidden rounded-3xl bg-[#2b2b2b] ${className}`}>
        <img src={mascots.coding} alt={alt} className="block w-full" />
      </div>
    );
  }
  return <img src={mascots[kind]} alt={alt} className={`block ${className}`} />;
}
