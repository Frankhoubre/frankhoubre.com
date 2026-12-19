---
title: "How to Build a Visual Bible for an AI Animated Series"
date: "2026-12-19"
dateModified: "2026-12-19"
category: "tutoriels"
excerpt: "A practical method for building an AI visual bible: capped palette, lighting rules, turnaround sheets, and a five-second reject test before generation."
thumbnail: "/images/blog/creer-bible-visuelle-serie-anime-ia/hero.webp"
---

An AI-assisted animated series or short film rarely breaks on a bad prompt. It breaks when shot 14 looks impressive, shot 15 looks impressive too, and the two look like they came from different studios that never spoke to each other.

After finishing two episodes of [*Lost Garden*](https://www.lostgarden.world/en/making-of-lost-garden-episode-1) (about 38 minutes total, produced solo), my takeaway is straightforward: a visual bible is not an inspiration board. It is a rejection filter. Its real value is measured in how many pretty frames you throw away because they betray your world.

![Filmmaker wooden desk at dusk with printed character turnaround sketches, deep slate blue and wet stone swatch cards, and a warm brass lamp](/images/blog/creer-bible-visuelle-serie-anime-ia/hero.webp)

## Why a moodboard fails in generative production

A moodboard collects things you like. It opens doors. In generative filmmaking, you do not need help opening doors: an image model opens a hundred of them every minute. You need a rulebook that closes nearly all of them.

Without written rules before generation, two kinds of drift take over fast:

- **Color drift**: every new set sneaks in magenta neon, golden sunset highlights, or bright green mist that never existed in the previous scene.
- **Material drift**: one frame feels like flat hand-drawn cel animation, the next slips toward glossy 3D CGI, and the third mimics heavy oil paint.

In a 20-second teaser, fast cutting hides that mismatch. In a story running three to twenty minutes, viewers lose trust within a minute without always knowing why. The world simply stops obeying physical rules.

## The five blocks of a usable visual bible

You do not need an 80-page deck. Four to six sharp pages cover an entire short film, and you will actually keep that document open beside your monitor while generating shots.

### 1. Palette ceiling and banned colors

Lock three dominant colors and one scarce accent. Then write down the colors that are explicitly banned.

For a damp underground setting like *Lost Garden*, that means deep blue, wet slate stone, and cyan mist. Warm amber appears only from the lantern. Daylight yellow, saturated orange, and neon pink are banned. A forbidden list speeds up every review: you stop asking whether an image looks nice and start asking whether it follows the law.

### 2. Lighting rules

Document where light comes from, how hard it falls, and how shadows behave. This builds directly on the lighting principles behind [fixing weak lighting in AI visuals](/en/blog/comment-corriger-mauvais-lighting-ia).

Answer three simple questions:

- Is there one dominant light logic (overcast north window, dim practical bulb, firelight, diffuse cave mist)?
- Do blacks sit crushed and deep, or lifted and hazy?
- What ratio between lit face and shadowed face do you maintain in close-ups?

### 3. Character turnaround sheets before the first scene

This is the step almost everyone skips at first, and the one that drains the most credits later. For every recurring character, lock a neutral multi-angle sheet (front, three-quarter, profile, back), one full-body silhouette on a plain background, and two expression close-ups.

On *Lost Garden*, the knights had dedicated turnaround sheets from day one. Rose did not have a formal sheet early on, only two strong film stills. Whenever the camera angle or cyan rim light shifted, the models took liberties with her proportions. Making turnaround sheets for supporting roles too saves hours of retries.

### 4. Allowed textures and detail ceiling

Generative models default toward noise and ornament. If you leave surface grain undefined, they invent engravings, extra seams, and shiny highlights that boil the moment a frame moves.

List three permitted textures (wet stone, matte wool cloth, brushed dark metal) and three banned ones (mirror chrome, waxy skin, micro-engraved patterns). That constraint protects both art direction and temporal stability.

### 5. Framing and lens bounds

Decide in advance which focal lengths belong in your series. For example: 24 mm for oppressive environments, 35 mm for grounded human movement, 85 mm for silent close-ups. Rule out fisheye distortion, showy circular orbits, and impossible drone dives unless your story calls for them.

## Comparison: classic moodboard vs AI production bible

| Criterion | Classic moodboard | AI production bible |
|---|---|---|
| Role | Spark atmosphere | Accept or reject a frame in 5 seconds |
| Palette | Broad inspiring swatches | 3 dominants + 1 accent + banned hues |
| Characters | Loose reference photos | Front, 3/4, profile, back, silhouette |
| Lighting | Unrelated aesthetic examples | Source, hardness, and black floor locked |
| Textures | Left implied | Allowed and banned surfaces listed |
| Edit result | Pretty unrelated stills | One coherent, watchable sequence |

## The five-second reject test

Before animating any keyframe (in [Imaginode](https://imaginode.ai) or any multi-model workspace), run it through four fast checks:

1. **Thumbnail check**: shrink the frame to phone size. Does the main silhouette read instantly?
2. **Palette check**: did a banned hue sneak into a reflection or background corner?
3. **Neighbor check**: place the still right beside the previous and next planned frames. Does it feel like the same scene or two separate shows?
4. **Script check**: does this frame move the scene intent written in [ScreenWeaver](https://screenweaver.ai) (or your screenplay file)?

If a frame fails two checks, do not burn time trying to rescue it with extra prompt adjectives. Fix the reference or regenerate cleanly.

## Connecting the bible to grading and sound

A visual bible should extend into post-production. Mixing multiple video engines on one episode naturally creates subtle shifts in contrast and grain. Add a two-line post-production note at the end: target color temperature, shadow floor, shared grain layer, and ambient room tone.

Those two lines save hours when you move into [grading AI video in DaVinci Resolve](/en/blog/comment-etalonner-video-ia-davinci-resolve) and [sound design for AI video](/en/blog/comment-integrer-sound-design-video-ia). Keep a checklist of [common continuity errors in AI films](/en/blog/film-ia-erreurs-raccord-incoherences-visuelles-eviter) open during assembly as well.

## Keep it short and enforce it

The best bible is brief and used daily. Update it between sequences when a new location enters the story, never halfway through a single scene. Enforce the boring rules early, and the finished episode will hold together on its own.

## FAQ

**How long should a visual bible be for an AI short film?**
Four to six crisp pages are enough. The document needs to stay open beside your canvas during generation sessions, not gather dust as a sprawling slide deck.

**Should you write the visual bible before the screenplay?**
No. The script defines locations, pacing, and emotional turns first. The bible translates those narrative needs into hard visual rules before the first image gets generated.

**Can you feed frames from existing films into an AI bible?**
Use them strictly for internal analysis of light or blocking, never as direct generation references or studio-name prompts. Build your own reference frames from your own world rules.

**What is the most common mistake on character sheets?**
Stopping at a single flattering front portrait. As soon as the camera moves to a profile or low angle, models invent hair volume, jawlines, and costume details. Multi-angle sheets prevent most of that drift.

**How do you keep a bible intact when mixing several video models?**
Lock every keyframe to the same bible references before running image-to-video. Then unify color temperature, black floor, grain, and ambient sound during editing and grading.

**When should you update a visual bible?**
Between scenes or before starting a new episode when a new setting or recurring character joins the story. Changing palette or surface rules mid-scene forces you to redo already approved shots.
