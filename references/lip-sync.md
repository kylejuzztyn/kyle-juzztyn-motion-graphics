# Lip-sync character system
Mouth shapes (visemes): A=M/B/P closed, B=neutral/slight open, C=E/I wide,
D=A open, E=O round, F=U/W small round, G=F/V teeth on lip, H=L/TH tongue,
X=rest/silence.
- Primary: Rhubarb Lip Sync (your local Rhubarb install) analyses audio to
  mouth-shape timings (English-oriented; check Malay results by ear/eye).
- Fallback: word timestamps from whisper-words, map letters->visemes as an
  approximation only (not true phoneme analysis); smooth shape changes,
  minimum hold ~60ms, rest shape X in pauses.
- Rig: body-base + eye variants (open/blink/look), mouth layer swapped per
  frame; blink every 2.5-5s; slight head bob on stressed words.
- Output lipsync.json: [{start,end,shape}] seconds, consumed by Remotion
  LipSyncAvatar component switching image by frame/FPS.
