import React, { useRef, useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';

export const InteractiveBeforeAfter: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const beforeImage = '/images/lawn-before.jpg';
  const afterImage = '/images/lawn-after.jpg';

  const updateSliderFromPointer = (clientX: number) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    if (rect.width <= 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, Math.round(next))));
  };

  return (
    <section id="transformation" className="transformation-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="transformation-heading">
          <div className="transformation-heading-copy">
            <p className="transformation-eyebrow">
              <span />
              A space, transformed
            </p>
            <h2 className="font-serif">
              From a lawn in progress
              <br />
              <em>to a garden path.</em>
            </h2>
          </div>
          <p className="transformation-intro">
            Compare the garden during installation with its lawn and stepping
            stone finish. Drag across the image to explore the change.
          </p>
        </div>

        <div className="transformation-toolbar">
          <span className="transformation-hint ml-auto">
            {`Drag to reveal · ${sliderPosition}%`}
          </span>
        </div>

        <div
          ref={frameRef}
          className="transformation-frame mode-slider"
          onPointerDown={(event) => {
            isDraggingRef.current = true;
            updateSliderFromPointer(event.clientX);
          }}
          onPointerMove={(event) => {
            if (!isDraggingRef.current) return;
            updateSliderFromPointer(event.clientX);
          }}
          onPointerUp={() => {
            isDraggingRef.current = false;
          }}
          onPointerCancel={() => {
            isDraggingRef.current = false;
          }}
        >
          <img
            src={afterImage}
            alt="Garden with lawn and curved stepping-stone path"
            className="transformation-image transformation-image-after"
            draggable={false}
          />

          <div
            className="transformation-before-clip"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            aria-hidden="true"
          >
            <img
              src={beforeImage}
              alt=""
              className="transformation-image"
              draggable={false}
            />
            <div className="transformation-image-label transformation-label-before">
              Before
            </div>
          </div>

          <div
            className="transformation-after-label-clip"
            style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
            aria-hidden="true"
          >
            <div className="transformation-image-label transformation-label-after">
              After
            </div>
          </div>

          <div
            className="transformation-divider"
            style={{ left: `${sliderPosition}%` }}
            aria-hidden="true"
          >
            <span>
              <ArrowLeftRight className="h-5 w-5" />
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={sliderPosition}
            onChange={(event) => setSliderPosition(Number(event.target.value))}
            aria-label="Compare the site before and after landscaping"
            aria-valuetext={`${Math.round(sliderPosition)}% before image visible`}
            className="transformation-range"
          />

          <span className="transformation-frame-caption">
            Garden landscaping · Kerala
          </span>
        </div>
      </div>
    </section>
  );
};
