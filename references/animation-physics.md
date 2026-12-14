# Animation physics
- Ease-out for entrances (fast start, soft land), ease-in for exits, ease-in-out
  for moves. Springs for pop/bounce: stiffness 180-320, damping 14-22, mass 1.
- Kinetic text: word/line reveal on voiceover timestamps; scale 0.4->1 with
  circInOut for emphasis; stagger 60-100ms per word/line.
- Overshoot 4-8% then settle; never linear except loops/rotation.
- Camera: slow dolly/pan 2-5%/s; whip pan 180-260ms with motion blur feel;
  shake amplitude small (2-6px at 1080p), decay fast.
- Floating elements: sine bob 6-12px, 2.4-4s period, phase-offset per element.
- Behind-subject text: duplicate subject mask above text layer; text slides
  between background and subject; check mask edges at 100% zoom.
- Reading time: min ~0.35s per word on screen; hold end card >=1.2s.
