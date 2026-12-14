# Audio mix & sound design
- Voice-over source: user's own upload, ElevenLabs/Cartesia with the user's
  own API key, VoiceStudio local (non-commercial model), or no voice —
  quota/licence/key-safety guide in references/voiceover-and-fonts.md.
  Check quota and commercial licence before generating; never commit keys.
- Voiceover is king: -16 LUFS integrated, true peak <=-1 dBTP (ffmpeg loudnorm).
- Music ducking: sidechain or manual keyframes, -10 to -14 dB under voice,
  attack 80ms, release 300ms; swell in gaps >0.6s.
- SFX timed to animation: whoosh on transitions, pop on scale-in, shutter on
  photo/card, riser before reveal; SFX peak below voice, short tails.
- Original or licensed/royalty-free music only in products/Gumroad examples.
  Copyrighted trending songs: never embed; buyers add in TikTok/CapCut.
- Check clipping, silence gaps, and sync drift at start/middle/end.
