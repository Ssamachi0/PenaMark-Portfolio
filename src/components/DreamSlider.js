"use client";

import { useState } from "react";

// Two drawings of the same fairground from the game's first night.
// The range input covers the picture, so mouse, touch and arrow keys all work.
export default function DreamSlider() {
  const [split, setSplit] = useState(58);

  return (
    <figure className="dream">
      <div className="dream-stage" style={{ "--split": `${split}%` }}>
        <img
          className="pixel"
          src="/dreameater/fair-nightmare.png"
          width="480"
          height="270"
          loading="lazy"
          alt="The same fairground as a nightmare: dark red ground, cracks, and a broken carousel"
        />
        <img
          className="pixel dream-top"
          src="/dreameater/fair-dream.png"
          width="480"
          height="270"
          loading="lazy"
          alt="A child's dream of a fairground at sunset, with a Ferris wheel, a carousel and balloons"
        />
        <input
          type="range"
          min="0"
          max="100"
          value={split}
          onChange={(event) => setSplit(Number(event.target.value))}
          aria-label="Turn the dream into a nightmare"
          aria-valuetext={`${100 - split}% nightmare`}
        />
        <span className="dream-handle" aria-hidden="true" />
      </div>
      <figcaption>Drag to turn the dream. This is night one of the game.</figcaption>
    </figure>
  );
}
