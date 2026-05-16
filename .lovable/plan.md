# Eshi's Comfort Space — Build Plan

A dreamy, late-night cozy emotional comfort website with glassmorphism UI, ambient animations, and multiple themed experiences.

## Visual Direction

- **Palette**: creamy beige `#f5ecd9`, lavender `#cdb4f0`, soft pink `#f7c8d4`, warm white `#fff8f0`, deep purple `#2a1b4a` (night bg). Defined as oklch tokens in `src/styles.css`.
- **Typography**: "Caveat" / "Dancing Script" (handwritten) for emotional accents; "Quicksand" or "Inter" for body; "Cormorant Garamond" for elegant headers. Loaded via Google Fonts in `__root.tsx`.
- **Effects**: glassmorphism (`backdrop-blur` + translucent surfaces), soft glows via box-shadow, floating particle layers, custom sparkle cursor, page fade/slide transitions.

## Routes (TanStack file-based)

```
src/routes/
  __root.tsx              -> global shell: fonts, ambient audio, particle layer, cursor, nav
  index.tsx               -> Loading screen + auto-transition to /welcome
  welcome.tsx             -> "Hey Eshi" hub with 4 main buttons
  mood.tsx                -> Mood selection grid (6 cards)
  mood.overwhelmed.tsx    -> Rain + breathing orb experience
  mood.tired.tsx          -> Cozy lamp + sleepy cat
  mood.lonely.tsx         -> Night sky with clickable star notes
  mood.anxious.tsx        -> Calming variant (grounding 5-4-3-2-1)
  mood.numb.tsx           -> Gentle warm experience
  mood.proud.tsx          -> Celebratory comforting experience
  safe-corner.tsx         -> Emergency Hug centerpiece
  study.tsx               -> Pomodoro + lofi player + checklist
  smile.tsx               -> Goofy messages + cat gifs + fake notifications
  letter.tsx              -> Hidden letter (unlocked via moon clicks or password)
  goodnight.tsx           -> Final fade-out page
```

## Components

```
src/components/
  ambient/
    ParticleField.tsx       -> floating stars, tulips, sparkles (canvas/CSS)
    SparkleCursor.tsx       -> custom cursor trail
    AmbientAudio.tsx        -> looping soft music with mute toggle
    FloatingReminders.tsx   -> mini comfort notifications popping in
    PageTransition.tsx      -> fade wrapper for route changes
  experiences/
    BreathingOrb.tsx        -> animated 4-7-8 breathing circle
    RainLayer.tsx           -> CSS rain animation
    NightSky.tsx            -> star field with clickable hidden notes
    SleepyCat.tsx           -> SVG/Lottie-style animated cat
    HugButton.tsx           -> giant glowing emergency hug
    PomodoroTimer.tsx       -> 25/5 timer with controls
    LofiPlayer.tsx          -> embedded lofi audio with play/pause
    TaskChecklist.tsx       -> local-storage backed todo
    GoofyFeed.tsx           -> rotating funny messages + cat gifs
    SecretLetter.tsx        -> handwritten-style letter reveal
  ui/
    GlassCard.tsx           -> reusable glassmorphism card
    GlowButton.tsx          -> primary button with hover glow
    TypewriterText.tsx      -> typewriter animation
```

## Key Interactions

- **Loading → Welcome**: typewriter "A small place made for you 🌷" then 2.5s fade.
- **Mood cards**: hover glow + scale, click navigates to themed sub-route.
- **Overwhelmed**: breathing orb expands/contracts on 4s/7s/8s; comforting messages fade in sequentially.
- **Lonely**: 30+ stars scattered; clicking reveals a note in a glass tooltip.
- **Safe corner**: hug button triggers zoom + heart burst + comfort message.
- **Letter unlock**: moon icon in nav counts clicks (stored in `sessionStorage`); 5 clicks unlocks `/letter`. Also accepts password "ayan".
- **Floating reminders**: global component shows random comfort messages every 45s.

## Tech Choices

- **Animations**: Framer Motion (`motion/react`) for page transitions, orb, cards, hearts. CSS keyframes for ambient layers (rain, particles, twinkle).
- **Audio**: HTML5 `<audio>` with royalty-free ambient track (use a public CDN URL or placeholder). Muted by default, toggleable.
- **Images**: generate hero/background art via image generation — cozy room, night sky, lamp-lit desk, dreamy moon. Save to `src/assets/`.
- **State**: local component state + `sessionStorage` for letter unlock & checklist.
- **SEO**: per-route `head()` with unique titles/descriptions.
- **Responsive**: Tailwind responsive classes, mobile-first; particle counts reduced on small screens.

## Build Order

1. Design tokens + global fonts + `__root.tsx` shell (particles, cursor, audio, reminders).
2. Reusable UI (`GlassCard`, `GlowButton`, `TypewriterText`, `PageTransition`).
3. Loading + Welcome + Mood selection routes.
4. Mood experience routes (overwhelmed, tired, lonely + 3 lighter variants).
5. Safe Corner + Study Mode + Make Me Smile.
6. Secret Letter + Goodnight pages + moon-click unlock wiring.
7. Generated background imagery + final polish pass (transitions, mobile QA).

Result: a complete, production-ready emotional comfort site with all 11 flow stages, ambient effects, and immersive interactions.