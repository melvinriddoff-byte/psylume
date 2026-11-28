import type { CSSProperties } from "react";
import "./ArchComposition.css";

/** Four-point brand star, drawn in a 2 × 2 box centred on 0,0. */
const STAR = "M0 -1 Q.18 -.18 1 0 Q.18 .18 0 1 Q-.18 .18 -1 0 Q-.18 -.18 0 -1Z";

/** Custom properties that drive each shape's animation timing. */
type Vars = Record<`--${string}`, string>;
const v = (vars: Vars) => vars as CSSProperties;

/** A star that pops in and then twinkles. */
function Twinkle({ x, y, size, fill, vars }: { x: number; y: number; size: number; fill: string; vars: Vars }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="scene__tw" style={v(vars)}>
        <path d={STAR} fill={fill} transform={`scale(${size})`} />
      </g>
    </g>
  );
}

/** A small star that also floats up and down. */
function Drifter(props: { x: number; y: number; size: number; fill: string; vars: Vars; drift: Vars }) {
  const { x, y, drift, ...rest } = props;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="scene__drift" style={v(drift)}>
        <Twinkle x={0} y={0} {...rest} />
      </g>
    </g>
  );
}

/**
 * Hero artwork: four arch figures under a breathing halo, with a slowly
 * turning orbit ring and twinkling stars. Purely decorative, so it is hidden
 * from assistive technology. Motion is off for visitors who prefer reduced motion.
 */
export default function ArchComposition({ className = "" }: { className?: string }) {
  return (
    <svg className={`scene ${className}`.trim()} viewBox="0 0 600 740" aria-hidden="true" focusable="false">
      {/* halos */}
      <circle className="scene__halo" cx="300" cy="320" r="250" fill="var(--scene-halo)" />
      <circle className="scene__halo2" cx="300" cy="320" r="180" fill="var(--c04-peach)" />

      {/* orbit ring with a gold star riding it */}
      <g className="scene__orbit-fade">
        <g className="scene__orbit">
          <circle className="scene__ring" cx="300" cy="320" r="290" />
          <Twinkle x={300} y={30} size={14} fill="var(--c06-gold)" vars={{ "--a": "1.6s", "--p": ".9s", "--hi": "1.5", "--lo": ".8" }} />
        </g>
      </g>

      {/* indigo figure with white star */}
      <g className="scene__person" style={v({ "--d": ".2s" })}>
        <path d="M300 740V310A120 120 0 0 1 540 310V740Z" fill="var(--c03-indigo)" />
        <Twinkle x={420} y={376} size={36} fill="var(--white)" vars={{ "--a": "1.3s", "--p": "1.2s", "--hi": "1.3", "--lo": ".85" }} />
      </g>

      {/* coral figure with mauve head */}
      <g className="scene__person" style={v({ "--d": ".4s" })}>
        <path d="M110 740V465A105 105 0 0 1 320 465V740Z" fill="var(--c01-coral)" />
        <circle className="scene__head" cx="215" cy="305" r="35" fill="var(--c02-mauve)" style={v({ "--d": "1.7s", "--amp": "10px" })} />
      </g>

      {/* peach figure */}
      <g className="scene__person" style={v({ "--d": ".6s" })}>
        <path d="M270 740V580A80 80 0 0 1 430 580V740Z" fill="var(--c04-peach)" />
      </g>

      {/* navy figure with gold star and mauve head */}
      <g className="scene__person" style={v({ "--d": ".8s" })}>
        <path d="M450 740V575A65 65 0 0 1 580 575V740Z" fill="var(--c07-navy)" />
        <circle className="scene__head" cx="515" cy="472" r="22" fill="var(--c02-mauve)" style={v({ "--d": "2.1s", "--amp": "8px" })} />
        <Twinkle x={515} y={605} size={16} fill="var(--c06-gold)" vars={{ "--a": "1.7s", "--p": "1s", "--hi": "1.4", "--lo": ".8" }} />
      </g>

      {/* floating twinkles */}
      <Drifter x={50} y={234} size={14} fill="var(--c06-gold)" vars={{ "--a": "1.8s", "--p": "1.1s", "--hi": "1.5", "--lo": ".7" }} drift={{ "--amp": "-10px", "--dp": "1.6s", "--dd": "2.4s" }} />
      <Drifter x={72} y={550} size={10} fill="var(--c01-coral)" vars={{ "--a": "2s", "--p": "1.3s", "--hi": "1.6", "--lo": ".7" }} drift={{ "--amp": "8px", "--dp": "1.4s", "--dd": "2.6s" }} />
      <Drifter x={560} y={124} size={12} fill="var(--c03-indigo)" vars={{ "--a": "2.2s", "--p": ".9s", "--hi": "1.5", "--lo": ".7" }} drift={{ "--amp": "-12px", "--dp": "1.8s", "--dd": "2.8s" }} />
      <Drifter x={509} y={61} size={9} fill="var(--c06-gold)" vars={{ "--a": "2.4s", "--p": "1.2s", "--hi": "1.7", "--lo": ".6" }} drift={{ "--amp": "9px", "--dp": "1.5s", "--dd": "3s" }} />
    </svg>
  );
}
