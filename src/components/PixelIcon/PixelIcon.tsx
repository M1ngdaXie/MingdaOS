import { ICONS, PALETTE, type IconName } from './icons';

interface Props {
  name: IconName;
  size?: number;
  className?: string;
}

/** Decorative pixel art; sizes that are multiples of 16 stay perfectly crisp. */
export default function PixelIcon({ name, size = 48, className }: Props) {
  const rects = ICONS[name].flatMap((row, y) => {
    // Merge horizontal runs of the same colour into one rect
    const runs = [...row.matchAll(/([^.])\1*/g)];
    return runs.map(run => (
      <rect key={`${run.index}-${y}`} x={run.index} y={y} width={run[0].length} height={1} fill={PALETTE[run[1]]} />
    ));
  });
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
      {rects}
    </svg>
  );
}
