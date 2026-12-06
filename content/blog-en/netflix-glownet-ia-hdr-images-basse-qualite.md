---
title: "GlowNet: Netflix's AI that makes poor footage gradable"
date: "2026-12-06"
time: "09:00"
category: "actualite"
excerpt: "Netflix showed GlowNet, an AI that turns compressed 8-bit images into 16-bit HDR material for post-production. What it does, and what it doesn't."
thumbnail: "/images/blog/netflix-glownet-ia-hdr-images-basse-qualite/hero.webp"
---

**Netflix has unveiled GlowNet, an AI that turns low-quality images into HDR material usable in post-production.** Compression, 8 bits, low resolution: the tool cleans up, upscales to 4K, goes to 16 bits and widens the range of light and color. The team described it in a Netflix Technology Blog post in early December 2026, covered by GIGAZINE on December 3 and by Wccftech on December 5.

If you make films with AI, this matters more than it looks. Netflix explicitly lists **AI-generated images** among the sources GlowNet is meant to make usable, alongside archive footage and stock video.

This is based on [GIGAZINE's article of December 3, 2026](https://gigazine.net/gsc_news/en/20261203-netflix-glownet/) and [Wccftech's of December 5](https://wccftech.com/netflixs-glownet-ai-turns-low-quality-8-bit-videos-into-stunning-16-bit-4k-hdr-footage/), which summarize the post. [The Netflix Technology Blog post](https://netflixtechblog.com/how-netflix-turns-low-fidelity-media-into-production-grade-hdr-with-glownet-a13b8b1ae8da) was behind an anti-bot check when I tried to read it, so I didn't read it directly.

![A color grading suite at night: a large reference monitor shows a sunset landscape, dull on the left and rich in color on the right, in front of a grading control panel with trackballs](/images/blog/netflix-glownet-ia-hdr-images-basse-qualite/hero.webp)

## What Netflix presented

![GIGAZINE article: Netflix has developed GlowNet, an AI that converts low-quality images and videos into HDR material for film production, with the header of the Netflix Technology Blog post, How Netflix Turns Low-Fidelity Media into Production-Grade HDR with GlowNet](/images/blog/netflix-glownet-ia-hdr-images-basse-qualite/gigazine.webp)

*Source: GIGAZINE, December 3, 2026, captured on December 6, 2026.*

The post starts from a simple point, according to GIGAZINE: in production, resolution isn't enough. What counts is **how much light and color information each pixel holds**. Standard 8-bit video clips the highlights, loses the shadows and shows banding in gradients as soon as you push the grade.

A cinema camera records far more than a screen can show. That's what lets you change exposure or color after the fact without breaking the image. Archive footage, stock video and AI-generated images don't have that headroom. GlowNet is meant to give it back.

The first version was finished at the end of 2024. Netflix has refined it since with feedback from filmmakers, and it's already being tested in some studios, according to GIGAZINE.

## How it works

![Wccftech excerpt: a before and after GlowNet comparison of a backlit kitchen table, dull input on the left and HDR output on the right, followed by the three modules, Structure Engine, Scene Engine and Color Engine](/images/blog/netflix-glownet-ia-hdr-images-basse-qualite/wccftech.webp)

*Source: Wccftech, December 5, 2026, image by Netflix, captured on December 6, 2026.*

GlowNet chains three modules, according to both reports:

- **Structure Engine** removes compression artifacts, goes from 8 to 16 bits and upscales to 4K using neighboring frames. It's tuned to **keep motion blur and shallow depth of field**, where a standard upscaler tends to sharpen everything.
- **Scene Engine** analyzes the scene to estimate the missing light and color. It can't recover what was never filmed: it fills in based on how light really behaves, like the different color of a plant in sun and in shade.
- **Color Engine** expands the dynamic range and color gamut from that estimate.

The detail professionals will care about: the output is delivered in **ACES**, the film industry's color management standard. The image enters editing, visual effects and grading like a real camera shot, instead of being an HDR file locked to one kind of display.

![Diagram in three steps: Structure Engine removes compression, goes to 16 bits and upscales to 4K; Scene Engine estimates missing light and color; Color Engine expands dynamic range and delivers in ACES](/images/blog/netflix-glownet-ia-hdr-images-basse-qualite/schema-en.webp)

## What the colorists said

Netflix ran a blind test with professional colorists at the EnergaCAMERIMAGE 2025 festival. Each had to match images processed by different tools to a reference in DaVinci Resolve. According to GIGAZINE, GlowNet produced **the easiest images to work with**, with the lowest abandonment rate. The tools compared: LTX HDR, Runway Ruby and Topaz Hyperion 2.5.

Another finding reported by GIGAZINE: on 4K material, colorists cared more about **headroom in light and color** than about more resolution. The latest version reportedly holds up to exposure changes from -3 to +3 without degrading. That's Netflix's result, on its own test.

## What it changes for you

Today, an AI-generated shot often arrives as compressed 8-bit video. It looks fine on screen, but it breaks as soon as you grade it next to real footage. That's one reason an AI film often looks "flat" next to shot images.

GlowNet isn't available to you: Netflix plans to add it to its Media Production Suite, for its production teams. But it shows where the craft is heading. You can see the same move at Amazon, which [used AI to bring MGM classics to HD on Prime Video](/blog/prime-video-ia-classiques-mgm-hd), and at Runway, Topaz or LTX on the tools side.

Meanwhile, a few habits for your own shots:

- **Generate at the best quality available**, and keep the original files, not a recompressed export.
- **Upscale and convert to HDR before grading**, at the start of the chain. Netflix says the same about GlowNet: that's where it helps most.
- **Check the intended blur after upscaling.** A background that turned sharp gives away a processed shot.
- **Test your shot with exposure pushed** to +2 and -2. If it breaks there, it will break in the grade.

For the rest of the chain, I covered how [Mr. David Fincher used AI to fix his actors' dialogue and lips](/blog/fincher-ia-cliff-booth-doublage-levres): post-production is becoming AI's first real ground in traditional filmmaking.

## What we don't know

- **The release date** in Netflix's Media Production Suite. Nothing has been announced.
- **Results on video**: according to GIGAZINE, Netflix wants to extend its evaluation from still images to video.
- **Access outside Netflix.** No product or price has been announced for other studios.

## FAQ

### What is GlowNet?

A Netflix AI that turns a low-quality image or video (compressed, 8-bit, low resolution) into 16-bit HDR material in 4K, usable in post-production.

### When did Netflix present it?

In a Netflix Technology Blog post in early December 2026, covered by GIGAZINE on December 3 and Wccftech on December 5.

### Does GlowNet invent details?

It can't recover what wasn't filmed. It estimates missing light and color based on how light really behaves, according to Netflix.

### Why does the ACES format matter?

Because it's the standard for colorists and visual effects. An image in ACES fits into the post-production chain like a camera shot.

### Can I use GlowNet?

No. Netflix plans to add it to its Media Production Suite for its own productions. No public access has been announced.

### What does it change for an AI film?

Generated shots will blend better with filmed footage and hold up to real grading. Until then, keep your original files at the best quality you can.

## Sources

- Netflix Technology Blog, "How Netflix Turns Low-Fidelity Media into Production-Grade HDR with GlowNet", December 2026 (not readable without an anti-bot check on December 6).
- GIGAZINE, "Netflix has developed 'GlowNet,' an AI that converts low-quality video into movie-quality 4K 16-bit HDR video", December 3, 2026.
- Wccftech, "Netflix's GlowNet AI Turns Low-Quality 8-Bit Videos Into Stunning 16-Bit 4K HDR Footage", December 5, 2026.
