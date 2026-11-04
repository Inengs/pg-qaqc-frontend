import hexagon from '../assets/hexagon.png';
import logoWhite from '../assets/logo-white.png';

interface HexMarkProps {
  className?: string;
}

/** The PivotGIS hexagon mark (red). Size it with a width utility, e.g. `w-[76px]`. */
export function HexMark({ className }: HexMarkProps) {
  return <img className={className} src={hexagon} alt="" width={360} height={310} />;
}

/** White hexagon + wordmark with the tagline underneath, for the hero panel. */
export function Lockup() {
  return (
    <div className="flex w-[clamp(250px,27vw,400px)] flex-col gap-2">
      <img className="block h-auto w-full" src={logoWhite} alt="PivotGIS" width={1000} height={176} />
      {/* 24.5% = where the wordmark starts inside logo-white.png, so the tagline sits under it. */}
      <span className="ml-[24.5%] text-[clamp(0.58rem,0.78vw,0.74rem)] font-medium tracking-[0.42em] whitespace-nowrap">
        OIL &amp; GAS SERVICES
      </span>
    </div>
  );
}