---
title: "Micro-Edits: the AI that helps editors cut to the half second"
date: "2026-12-07"
time: "09:00"
category: "actualite"
excerpt: "Cornell and Adobe Research presented Micro-Edits, a tool that suggests the fine cuts of an edit without deciding for you. What it does, and what it doesn't."
thumbnail: "/images/blog/micro-edits-cornell-adobe-ia-montage-coupes/hero.webp"
---

**Researchers from Cornell and Adobe Research have presented Micro-Edits, a tool that helps editors fine-tune the cuts in a scene.** When to cut to the listener, how long to hold a pause, which frame to cut on: the tool suggests options, the editor picks. The Cornell Chronicle described it on December 2, 2026, and Tech Edition covered it on December 5.

It isn't a product you can install. It's research. But it answers a question many editors ask as AI moves into their software: what does the machine still do badly, and what should stay in human hands?

This is based on [the Cornell Chronicle's article of December 2, 2026](https://news.cornell.edu/stories/2026/12/computational-tool-can-give-filmmakers-more-time-create), read on December 7, and on [Tech Edition's article of December 5](https://www.techedt.com/adobe-develops-experimental-ai-tool-to-simplify-video-editing). I haven't tested the tool, which isn't public.

![An editing suite at night: two large monitors, one showing a blurred frame of a sunlit kitchen, the other a timeline of colored blocks, a jog wheel controller, a keyboard, headphones and a warm desk lamp](/images/blog/micro-edits-cornell-adobe-ia-montage-coupes/hero.webp)

## What Cornell and Adobe presented

![Cornell Chronicle, December 2, 2026: Computational tool can give filmmakers more time to create, with an illustration of an editor at a screen](/images/blog/micro-edits-cornell-adobe-ia-montage-coupes/cornell.webp)

*Source: Cornell Chronicle, December 2, 2026, captured on December 7, 2026.*

The paper is called "Micro-Edits: Computational Support for Fine-Scale Edits in Film". It won a Best Paper Honorable Mention at **UIST**, the ACM's main conference on user interfaces, held November 2 to 5 in Detroit, according to the Cornell Chronicle.

The lead author is Mr. Nhan Tran, a computer science PhD student at Cornell, who did the research in 2025 during an internship at Adobe. He worked with Mr. Abe Davis, an assistant professor at Cornell, and two research scientists at Adobe Research.

The starting idea, as Mr. Davis puts it in the Cornell Chronicle: AI can only fully automate something when there is one right answer. In editing, every artist tells a different story. The best it can do is **remove the options that make no sense** and leave the rest to the editor.

## Three kinds of micro-edits

![Extract from the Cornell Chronicle: for view edits, AI models find synchrony windows where sound and picture can be separated without lip-sync errors, with three options, character focus, cut-on-action and cut-before-blink](/images/blog/micro-edits-cornell-adobe-ia-montage-coupes/cornell-options.webp)

*Source: Cornell Chronicle, December 2, 2026, captured on December 7, 2026.*

The tool starts from a rough cut. It handles three families of decisions:

- **Rhythm.** You slide a cut to shorten a pause or hold a moment longer, with sound and picture kept together. Tech Edition mentions keyboard shortcuts to adjust during playback, without stopping the video for every try.
- **View.** You split picture from sound around an existing cut to guide where the audience looks. AI models compute "synchrony windows": intervals where the picture can move without the lip sync looking off. Inside them, the tool suggests giving a chosen character more screen time, **cutting on action**, or **cutting just before a blink**, tracked frame by frame.
- **Reaction.** The tool finds moments when a character is on screen but not speaking. You can browse them by character or emotion and lay them over the continuing dialogue.

![Diagram in three cards: rhythm, slide the cut while keeping sound and picture together; view, split picture from sound inside a window that is safe for lip sync; reaction, show the listener, sorted by character or emotion](/images/blog/micro-edits-cornell-adobe-ia-montage-coupes/schema-en.webp)

## What editors said

The team first interviewed six experienced editors and gave them two one-minute scenes to recut. Finding: professionals make many decisions **at the single-frame level**. Then came two tests with **16 editors** in total. Median rating: **7 out of 7** for efficiency and for enjoyment, according to the Cornell Chronicle.

Be careful with that number. It's the participants' opinion of a research tool, not a measure of time saved on a real film. Mr. Tran sums up the intent: shifting a cut by half a second can make a moment funny, tense or emotional, and the goal is to remove the mechanical friction so editors start experimenting again.

## What it changes for you

If you edit films made with AI, you know the problem. Generated shots often come with odd breaths, lingering looks, lines that start half a second late. Fine cutting is where the film comes alive, and it's the slowest part of the job.

Micro-Edits isn't in Premiere yet. But Adobe is already adding AI there, as I covered in [Adobe MAX 2026's editing announcements](/blog/adobe-max-2026-premiere-ia-montage). This research shows another path than "AI edits for you": AI shows you the right options, you stay the editor.

Until then, you can apply the method by hand:

- **Lock the structure first**, then do a pass on rhythm only: pauses, line entries and exits.
- **Do a "view" pass**: on every dialogue, ask who the audience should be watching, and split picture from sound if needed.
- **Cut before the blink.** It's an old editor's rule, and on a generated face, a badly placed blink gives the shot away fast.
- **Keep a bank of reactions.** From your generations, save the shots where the character listens. They'll rescue more than one scene.

For the full method, my [guide to AI-assisted video editing](/blog/guide-complet-montage-video-assiste-intelligence-artificielle) covers the chain end to end.

## What we don't know

- **Whether Adobe will put it in Premiere.** Nothing has been announced.
- **The real time saved** on a full project: the tests used short scenes.
- **How the tool behaves with AI-generated shots**, where lip sync is sometimes already imperfect.

## FAQ

### What is Micro-Edits?

A research tool from Cornell and Adobe Research that helps editors fine-tune a scene's cuts: rhythm, view and reaction shots.

### Can I use it?

No. It's research presented at UIST 2026. No release in any software has been announced.

### Does the AI edit instead of the editor?

No. It finds the possible options and removes the ones that make no sense. The final choice stays with the editor.

### What is a synchrony window?

An interval around a cut where the picture can be shifted relative to the sound without the lip-sync error being visible.

### What do editors think of it?

The 16 editors in the tests gave it a median rating of 7 out of 7 for efficiency and enjoyment, according to the Cornell Chronicle.

### Who led the research?

Mr. Nhan Tran, a PhD student at Cornell, with Mr. Abe Davis and two research scientists at Adobe Research. The work was done in 2025, during Mr. Tran's internship at Adobe.

## Sources

- Cornell Chronicle, "Computational tool can give filmmakers more time to create", December 2, 2026.
- Tech Edition, "Adobe develops experimental AI tool to simplify video editing", December 5, 2026.
