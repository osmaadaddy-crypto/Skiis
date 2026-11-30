# Cinematography, Camera Rigs & Pacing (Explained Simply + Studio Math)

Think of your camera as a curious human cameraman holding a smooth movie camera inside your world. A real cameraman never freezes like a statue for 5 seconds, never teleports randomly every half-second, and always zooms in RIGHT when someone points at an important clue!

---

## The 6 Golden Camera Laws

### Law 1: The Camera Is Always Breathing (Never Freeze!)
- **Simple Idea:** Even when two characters are just talking quietly, slowly glide the camera forward a tiny bit — like leaning in because the conversation is getting juicy!
- **Exact Rule:** Keep the camera moving in **70% to 90% of all frames**. On quiet dialogue holds, apply a smooth **push-in creep of `0.15% to 0.35%` zoom per frame** (about `1.00 -> 1.07` over 3 seconds). Never leave a dead frozen frame for `12+` frames.
- **Zero Fake Shaky-Cam:** Do NOT add random jittery handheld wobble (`HF residual <= 0.25 px`). Keep glides silky smooth and save camera shake strictly for physical slams!

### Law 2: Fewer Nervous Cuts, More Smooth Travel
- **Simple Idea:** Cutting every 1 second gives viewers a headache and hides your gorgeous 3D/2.5D worlds! Instead, hold a rich room or street for **3.5 to 6 seconds** while gliding the camera across the props and characters.
- **Exact Rule:**
  - **9:16 Shorts (~60s):** Aim for **6 to 10 major setups** (3 to 4 shots per 30 seconds). Travel inside one shot from wide to close or follow a moving car/bullet/letter!
  - **16:9 Documentaries:** Hard-cut cleanly on new chapters/locations, use **8-frame moving cross-dissolves** (both shots gliding gently during the dissolve!) for time jumps, and use **portal match-cuts** (3D book page-flip zoom, shattered glass wipe, doorway fly-through) for big story moments.

### Law 3: Smooth "Car Braking" Motion Curves (Symmetric Ease-In-Out)
- **Simple Idea:** When a real car starts moving, it speeds up gently, cruises, and brakes gently to a stop — it NEVER goes from 0 to 100 mph in 1 frame!
- **Exact Rule:** Use symmetric ease-in-out glides (`~10 frames` ease-in, `~10 to 12 frames` ease-out; `Easing.inOut(Easing.cubic)`). Bigger camera moves should travel **faster** (up to 25 px/f normally, or 45–80 px/f with motion blur on whip pans), not lazily slower.

### Law 4: Arrive 2 Frames BEFORE the Magic Word!
- **Simple Idea:** If the narrator says *"He pulled out a golden COMPASS!"*, your close-up zoom onto the compass should finish arriving **a tiny blink (2 frames) BEFORE** the narrator says *"COMPASS"*. Your brain sees the picture, then hears the word — it feels pure magic!
- **Exact Rule:** Keyframe every prop close-up arrival, dissolve midpoint, and red stamp slam at `T(word) - 2 frames` (`0 to 3 frames` before word onset).

### Law 5: Big vs. Tiny Contrast (Play With Scale!)
- **Simple Idea:** Show the whole massive canyon, glowing city, or busy street so the hero looks tiny (30%–45% of the video), THEN slam super close onto their rim-lit eyes, gripping fingers, or tiny ticking compass!
- **Foreground Magic:** Put a blurred near-lens object (grass blades, doorway, car hood, counter lip) in front of the camera in about **half of all moving shots** to multiply the 3D parallax feel.

### Law 6: Damped Impact Shake (Strictly For Slams!)
- **Simple Idea:** When a heavy red rubber stamp slams onto a Polaroid, or a door kicks open, the table shakes hard for 1 frame and dies down rapidly in 4 frames.
- **Exact Formula:** Flip sign every frame with exponential decay over **3 to 6 frames**:
  `shakeX = Math.sin(t * 21.7) * intensity * Math.exp(-t * 0.58)`
  `shakeY = Math.cos(t * 27.3) * intensity * Math.exp(-t * 0.58)`
  `shakeRoll = Math.sin(t * 15.9) * (intensity * 0.045) * Math.exp(-t * 0.58)`

---

## The 10 Studio Camera Rigs (Pick One Per Shot in `PICTURE_PLAN.md`)

| Rig Name | Simple Analogy | Exact Use Case & Motion |
| :--- | :--- | :--- |
| **1. Push Hold** | Leaning forward to hear a secret | Dialogue, stoic portrait reveal; smooth `1.00 -> 1.08` zoom, horizon level |
| **2. Horizontal Side-Track** | Walking alongside your friend on the sidewalk | Character walking/biking left-to-right across 4 parallax planes (`0.1x, 0.7x, 1.0x, 1.25x`) |
| **3. High-to-Low Crane** | A bird swooping from the sky down onto the street | Opening a town, street, mine, or cemetery; descends smoothly to eye level |
| **4. Chase / Tracking** | Filming out the window of a car driving beside the hero | Running, biking, driving; subject stays framed while textured ground/buildings stream past |
| **5. Orbit Rig** | Slowly walking in a circle around two people arguing | Standoff, betrayal reveal; camera arcs 30–100 deg while rim-light sweeps across silhouette |
| **6. Operator Catch** | Turning your head to watch an airplane zoom past | Flying object, speeding car; camera coasts with `0.1s` lag and lands subject on brightest sky shape |
| **7. Macro Prop Insert** | Holding a magnifying glass over a clue | Compass, newspaper, gold pan, boarding pass; tight framing + heavy background DOF blur (`10–14 px`) |
| **8. Over-the-Shoulder (OTS)** | Peeking past one person's shoulder at who they're talking to | Confrontations; blurred foreground hair-fade shoulder frames lit rim-sheen face |
| **9. Flat-Lay 2.5D Desk** | Looking slightly angled down at a detective's map table | Vintage map, Polaroid board, open lore book; `rotateX(6 deg)`, smooth glide + 3D wall zoom-out |
| **10. Portal Fly-Through** | Diving straight through an open window or book picture | Seamless transition from archive book illustration or doorway straight into live Scene 1 |

---

## 16:9 Wide Documentary vs. 9:16 Vertical Shorts

- **16:9 Wide (`1920x1080`, 30fps):** Plenty of room left-to-right! Use wide side-scrolling streets, left-vs-right confrontations, ensemble lineups, and angled split-screen phone calls. Keep HUD banners `>= 60 px` inside edges.
- **9:16 Vertical (`1080x1920`, 30fps):** The frame is tall and skinny (only ~56% as wide as 16:9!).
  - **Stage movement IN DEPTH (walking toward/away from camera) or VERTICALLY (high-to-low crane, hanging lamp above, textured floor below)** — a character walking sideways exits a vertical screen in 0.5 seconds!
  - Put captions (when requested: bold white sans, thin black stroke, 1–3 words) in the **60%–74% height safe band** so they never cover eyes or collide with TikTok/YouTube UI buttons at the bottom 18% and right 15%.
