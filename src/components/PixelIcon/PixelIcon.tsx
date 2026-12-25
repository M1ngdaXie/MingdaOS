import { ACCENTS, ICONS, INK, INK_KEYS, PAPER, PAPER_KEYS, SHADE_KEYS, type IconName } from './icons';

interface Props {
  name: IconName;
  size?: number;
}

function tone(key: string, x: number, y: number, accent: string) {
  if (INK_KEYS.includes(key)) return INK;
  if (PAPER_KEYS.includes(key)) return PAPER;
  return SHADE_KEYS.includes(key) && (x + y) % 2 ? INK : accent;
}

/** Decorative pixel art; sizes that are multiples of 16 stay perfectly crisp. */
export default function PixelIcon({ name, size = 48 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
      {ICONS[name].flatMap((row, y) => [...row].map((key, x) => key !== '.' && (
        <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={tone(key, x, y, ACCENTS[name])} />
      )))}
    </svg>
  );
}
