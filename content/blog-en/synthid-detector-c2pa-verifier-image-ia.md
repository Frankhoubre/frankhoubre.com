---
title: "Google's SynthID Detector now reads C2PA credentials"
date: "2026-12-13"
time: "09:00"
category: "actualite"
excerpt: "Google's AI detector now checks C2PA credentials on top of its SynthID watermark, for images, video and audio. What it can see, and what it can't."
thumbnail: "/images/blog/synthid-detector-c2pa-verifier-image-ia/hero.webp"
---

**On December 10, 2026, Google updated its SynthID Detector tool: on top of its own invisible watermark, it now reads the C2PA credentials of the images, videos and audio files you upload.** In practice, one tool tells you both whether a file carries the mark of one of Google's AI partners and what its production history says: which software, which edits.

For anyone making images and films with AI, it's one more step toward a world where every file travels with its own "logbook". And it raises a simple question: do your images have one?

This is based on [Google's announcement of December 10, 2026](https://blog.google/innovation-and-ai/technology/ai/new-updates-to-synthid-detector/) and on [The Verge's article of December 11](https://www.theverge.com/ai-artificial-intelligence/1055315/google-synthid-c2pa-ai-images-video), which details the update, both read on December 13.

![A photographer examines a print with a magnifying glass in a dark office, in front of a screen showing padlock and verification icons](/images/blog/synthid-detector-c2pa-verifier-image-ia/hero.webp)

## What Google announced

![Google's announcement of December 10, 2026, "New updates to SynthID Detector": the tool checks C2PA credentials alongside SynthID watermarks from Google and partners OpenAI, NVIDIA, Kakao, Apple and HeyGen](/images/blog/synthid-detector-c2pa-verifier-image-ia/google.webp)

*Source: blog.google, December 10, 2026, captured on December 13, 2026.*

The announcement comes down to three points:

- **SynthID Detector reads C2PA.** The tool checks the C2PA credentials (Content Credentials) of uploaded images, videos and audio files, alongside SynthID watermarks.
- **One more partner.** The SynthID watermark was already used by Google and by OpenAI, NVIDIA, Kakao and Apple. HeyGen, the AI video and avatar platform, joins the list.
- **An API for businesses.** Google Cloud is making its Verify AI API generally available for images. According to The Verge, it checks pixels for signs of generation and verifies C2PA metadata, including "cryptographic digital signatures, certified signing entity, model name, and recorded edit history".

## SynthID and C2PA are two different things

![The Verge article: "Google's SynthID Detector is checking for C2PA metadata now", the tool can show information such as the apps used and the editing history](/images/blog/synthid-detector-c2pa-verifier-image-ia/verge.webp)

*Source: The Verge, December 11, 2026, captured on December 13, 2026.*

People often mix them up, so let me lay it out:

- **SynthID** is an invisible watermark, slipped into the pixels or the sound at the moment of creation. You can't see it. But as The Verge points out, only a few companies use it.
- **C2PA** is a metadata standard: a history written into the file, which can say who produced it, with which tools, from which images, and what edits were made. It is far more widespread: Photoshop supports it, as do cameras from Canon, Nikon and Sony.

Bringing both into one tool makes sense. One spots generation, the other tells the story of how the file was made.

![Three-card diagram: the SynthID watermark, invisible, added by Google and its partners; C2PA credentials, the history written into the file; and the limit, the tool does not prove an image is real](/images/blog/synthid-detector-c2pa-verifier-image-ia/schema-en.webp)

## What it doesn't do

Don't treat this tool as a truth detector. It finds what has been marked: a SynthID watermark or C2PA credentials. An image made with a model that marks nothing, or whose metadata has been stripped (a screenshot, a re-export, some social networks), will tell it nothing. No signal doesn't prove an image is authentic.

That's the very debate I covered with [Adobe's CTO, who wants to label the original rather than the AI](/blog/c2pa-etiqueter-originalite-pas-ia-adobe). And the story of [the New York Times asking its photographers to avoid Photoshop 2027](/blog/new-york-times-photoshop-2027-ia-photographes) shows the other risk: a real photo, retouched with an AI tool, can end up flagged as "AI" in the public's eyes.

## What this changes for you

> 💡 **Frank's take:** if you make films or ads with AI, assume your files will be checked one day, by a client, a platform or a broadcaster. The simplest approach is to be transparent from the start. Full disclosure: I'm building ScreenWeaver, a preproduction tool (script, storyboard) for films made with AI. You have a right to know.

Three habits to adopt now:

1. **Keep your source files.** The original exports, with their metadata, are proof of your method. A screenshot of your render proves nothing.
2. **Say how it was made.** If a platform or client asks "is this AI?", a clear answer beats a detector giving one for you.
3. **Test your own renders.** Run one of your images through SynthID Detector to see what it says. You'll know what your audience will see.

And if you're interested in how generated content is being regulated, I wrote about [the DEFIANCE Act and deepfakes](/blog/loi-defiance-deepfakes-sexuels-createurs).

## What we don't know

- **Access.** The announcement doesn't say who can use SynthID Detector without restriction, or in which countries.
- **Size limits.** Nothing is said about the length of videos or the size of accepted files.
- **Verify AI API pricing.** Google says it's generally available for images, with no price in the announcement I read.
- **Reliability.** No detection rate or false positive rate has been published.

## FAQ

### What is SynthID Detector?

A Google tool that checks whether an image, video or audio file carries the invisible SynthID watermark and, since December 10, 2026, its C2PA credentials.

### What's the difference between SynthID and C2PA?

SynthID is an invisible watermark slipped into content when it's created. C2PA is a metadata standard that describes the file's history: author, tools, edits.

### Which companies use SynthID?

Google and its partners OpenAI, NVIDIA, Kakao and Apple, joined by HeyGen with this update.

### Can SynthID Detector prove an image is real?

No. It finds the marks and metadata that are present. With no watermark and no C2PA credentials, it can't conclude anything.

### Does a screenshot remove C2PA credentials?

It can, because a screenshot creates a new file without the original's history. That's why you should keep your source files.

### What is Verify AI?

A Google Cloud API, generally available for images since December 10, 2026, that combines pixel analysis with C2PA metadata verification.

## Sources

- Google, "New updates to SynthID Detector", blog.google, December 10, 2026.
- The Verge, "Google's SynthID Detector is checking for C2PA metadata now", December 11, 2026.
