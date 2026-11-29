---
title: "Comfy Desktop 1.2: ComfyUI without nodes, with six apps"
date: "2026-11-29"
time: "10:00"
category: "actualite"
excerpt: "Comfy Desktop 1.2 adds six apps that get a result without opening a graph, and installs ComfyUI in one click. What it changes if nodes scare you."
thumbnail: "/images/blog/comfy-desktop-1-2-apps-sans-nodes/hero.webp"
---

**ComfyUI** has always had the same reputation: very powerful, but intimidating. With **Comfy Desktop 1.2**, released on 23 November, the Comfy team adds **apps that don't ask you to open a single node**: drop in an image, click Run, get the result.

If you gave up on ComfyUI in front of a screen full of wires, this may be the right time to come back.

This is based on [the official post on Comfy's blog](https://blog.comfy.org/p/comfy-desktop-becomes-your-front), published on 23 November 2026, and [the Comfy Desktop download page](https://www.comfy.org/download). I read both on 29 November. I haven't installed 1.2 yet: this is what was announced, not a test.

![A wooden desk at night: a laptop shows a dark interface with a few large app tiles, next to an external graphics card enclosure, a coiled cable, a notebook and a mug under a desk lamp](/images/blog/comfy-desktop-1-2-apps-sans-nodes/hero.webp)

## What Comfy announced

![Comfy blog post of 23 November 2026: Comfy Desktop becomes your front door to everything ComfyUI; with version 1.2 it gets a new dark look and grows from a launcher into a platform; screenshot of the sidebar with Home, Apps, Assets and the Comfy Cloud and ComfyUI builds](/images/blog/comfy-desktop-1-2-apps-sans-nodes/comfy-blog.webp)

*Source: Comfy's official blog, captured on 29 November 2026.*

Until now, Comfy Desktop was mostly an **installer**: the easiest way to run ComfyUI on your own machine. Version 1.2 turns it into a **platform**, with a new dark look, a page for each of your builds, and above all an **Apps** tab.

Each app does one job through a simple interface. The engine and the graph are the same underneath: ComfyUI does the work, you just don't see it.

![Excerpt from Comfy's blog: six apps are available today, Remove Background for clean cut-outs, SDR to HDR for high dynamic range, Product Ads to turn a product shot into ad-ready visuals, Extend the Picture to outpaint beyond the frame, Character Swap and Product Swap to replace a character or a product in a scene](/images/blog/comfy-desktop-1-2-apps-sans-nodes/apps.webp)

*Source: Comfy's official blog, captured on 29 November 2026.*

## The six apps, and what they cost

- **Remove Background**: clean cut-outs from any image.
- **SDR to HDR**: bring a standard image into high dynamic range.
- **Product Ads**: turn a product shot into an ad visual.
- **Extend the Picture**: extend the image beyond its frame.
- **Character Swap** and **Product Swap**: replace a character or a product in a scene.

Apps run **on your own GPU or on Comfy Cloud**. According to Comfy, apps built on **open models are free to run locally**, and apps that use partner models consume credits. For now, they are all made by the Comfy team. Publishing your own apps is announced, with no date.

![Diagram in three cards: the apps, six tools with no graph; where they run, free on your GPU with open models or in the cloud with credits for partner models; installation, one click, with shared model folders and a snapshot before every update](/images/blog/comfy-desktop-1-2-apps-sans-nodes/schema-en.webp)

## Installation finally gets simple

This is the other half of the announcement, and to me the most useful one. Comfy Desktop installs ComfyUI **in one click**, with no terminal and no Python environment to set up. Your models, inputs and outputs can be **shared across several builds**, without editing the paths file by hand.

And Comfy Desktop takes **a snapshot of your install before every update**. If an update breaks everything, you roll back in moments. Anyone who has lost an evening to a broken custom node will get it.

![Comfy Desktop download page: run on your hardware, free forever, with a download button and a preview of the new build screen](/images/blog/comfy-desktop-1-2-apps-sans-nodes/comfy-desktop.webp)

*Source: comfy.org, captured on 29 November 2026.*

## What I think

It's the right direction. ComfyUI loses a lot of creators at install time and in front of the first graph. A "drop in, run, get it" app is a front door. And nothing is taken from regulars: Comfy says you can open each app's workflow in the graph editor.

But six apps is still few, and they mostly target product images and retouching. For video and storytelling, you'll still go through the graph. In the comments under the post, several users also say they prefer the portable version, which is still available.

## What it means for you

- **If ComfyUI scared you off, try again with Desktop 1.2.** One-click install removes the most painful part.
- **Start with an app, then open its workflow.** It's a great way to learn how a graph is built.
- **Check which apps are free locally.** The ones that go through a partner model consume credits.
- **Back up before adding custom nodes**, even though Desktop does it before every update.
- **For video, keep the graph.** My [ComfyUI guide for beginner creators](/blog/comfyui-guide-video-createurs-debutants) and the one on [understanding the nodes of a film pipeline](/blog/comfyui-noeuds-debutant-pipeline-cinema) are still your starting point.

## What we don't know

- **Which models** power each app, and which ones are free locally.
- **When** users will be able to publish their own apps.
- **How much GPU memory** each app needs on your machine.

## FAQ

### What is Comfy Desktop 1.2?

The new version of ComfyUI's desktop app, released on 23 November 2026. It adds a new look, a page per build and an apps tab that gets a result without opening a graph.

### What are the six apps?

Remove Background, SDR to HDR, Product Ads, Extend the Picture, Character Swap and Product Swap, according to Comfy's blog.

### Are the apps free?

Those built on open models are free when you run them on your own GPU. Those that use partner models consume credits.

### Do I need to know nodes?

Not for the apps. Yes as soon as you want to build your own workflow, especially for video.

### Can I publish my own apps?

Not yet. Comfy says it is working on it, with no date.

### Which systems does it run on?

Windows, macOS and Linux, from the comfy.org download page.

## Sources

- Comfy's official blog, "Comfy Desktop becomes your front door to everything ComfyUI", 23 November 2026.
- Comfy, Comfy Desktop download page, accessed on 29 November 2026.
