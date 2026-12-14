/**
 * The cut-out diagonal shapes from the Hack SP badge. They are decoration
 * only (aria-hidden) and sit absolutely inside a `relative overflow-hidden`
 * parent. Colours default to the brand red and the page ink so the shape
 * "cuts" into whatever it sits on.
 */
const RED = '#FA1629';
const INK = '#151515';

interface ShapeProps {
  className?: string;
  fill?: string;
}

/** Red wedge rising from the right, ink wedge from the left: the bottom edge of the badge. */
export function EdgeShards({ className = '', red = RED, ink = INK }: { className?: string; red?: string; ink?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 180" preserveAspectRatio="none" className={`pointer-events-none absolute bottom-[-1px] left-0 w-full ${className}`}>
      <polygon points="520,180 1440,30 1440,180" fill={red} />
      <polygon points="0,40 900,180 0,180" fill={ink} />
    </svg>
  );
}

/** A small triangle in the top-right corner of a card. */
export function CornerShard({ className = 'h-[26%] w-[46%]', fill = RED }: ShapeProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className={`pointer-events-none absolute right-0 top-0 ${className}`}>
      <polygon points="100,0 100,70 18,0" fill={fill} />
    </svg>
  );
}

/** A wedge along the bottom-left of a card. */
export function FootShard({ className = 'h-[38%] w-[60%]', fill = INK }: ShapeProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className={`pointer-events-none absolute bottom-0 left-0 ${className}`}>
      <polygon points="0,30 100,100 0,100" fill={fill} />
    </svg>
  );
}

/** Two opposite wedges cutting a big panel (bottom-left and top-right). */
export function PanelShards({ fill = INK }: { fill?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1000 300" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
      <polygon points="0,170 520,300 0,300" fill={fill} />
      <polygon points="1000,0 1000,90 700,0" fill={fill} />
    </svg>
  );
}

/** Red and black wedges meeting at the base of a card (community card). */
export function BaseShards({ className = 'h-[130px]' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1000 200" preserveAspectRatio="none" className={`pointer-events-none absolute bottom-0 left-0 w-full ${className}`}>
      <polygon points="430,200 1000,70 1000,200" fill={RED} />
      <polygon points="0,110 560,200 0,200" fill="#000" />
    </svg>
  );
}
