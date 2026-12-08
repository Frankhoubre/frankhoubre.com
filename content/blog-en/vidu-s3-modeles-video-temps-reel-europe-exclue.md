---
title: "Vidu S3: open real-time video models, but not in Europe"
date: "2026-12-08"
time: "09:00"
category: "actualite"
excerpt: "Shengshu released the weights of Vidu S3, real-time avatars and video editing. But its license excludes the EU, the UK and the US. What that means for you."
thumbnail: "/images/blog/vidu-s3-modeles-video-temps-reel-europe-exclue/hero.webp"
---

**Shengshu, the Chinese company behind Vidu, has released the weights of Vidu S3 on Hugging Face: two video models that run in real time, one for avatars, one for editing.** That's rare for models this size. But there's a catch if you work in Europe, the UK or the US: the license excludes the European Union, the United Kingdom, the United States and South Korea.

The Defiant flagged those limits on December 7, 2026. I read the license myself on Hugging Face on December 8, because not every report says the same thing.

This is based on [Vidu S3's official Hugging Face page](https://huggingface.co/GensPI/Vidu-S3) and [the text of its license](https://huggingface.co/GensPI/Vidu-S3/blob/main/LICENSE), read on December 8, 2026, on [The Defiant's report of December 7](https://thedefiant.io/frontier/ai/vidu-releases-s3-video-models-with-limits-on-who-can-use-them) and on [AI Weekly's report of December 8](https://aiweekly.co/alerts/shengshu-opens-vidu-s3-family-of-real-time-1080p-video-models). I haven't run the models, and I can't legally do so from France.

![A small home studio at night: an open PC with two large glowing graphics cards, a monitor showing a virtual presenter mid-gesture, a webcam on a tripod and a ring light](/images/blog/vidu-s3-modeles-video-temps-reel-europe-exclue/hero.webp)

## What Shengshu released

![Vidu S3's Hugging Face page: the Vidu S banner, links to the technical report, the GitHub code and the Avatar and Editing websites, then the key features, Avatar, Editing and real-time 1080p](/images/blog/vidu-s3-modeles-video-temps-reel-europe-exclue/hugging-face.webp)

*Source: Hugging Face, GensPI/Vidu-S3 page, captured on December 8, 2026.*

According to the official page, Vidu S3 includes two models:

- **Avatar** generates a character that talks continuously, with lip sync and body movement. You talk to it, direct it, and add reference images during the session.
- **Editing** transforms a video or a live camera feed: change an outfit, a prop or a background, from text or reference images, while following the original motion.

Each model comes in a **Pro** and a **Mini** version. The Pro versions are "mixture of experts" models: 133 billion parameters for Avatar Pro, with 24 billion active at a time, and 125 billion for Editing Pro, with 16 billion active. The Mini versions are 19 and 12.8 billion. Shengshu says they stream **1080p in real time on multiple consumer graphics cards**. The technical report on arXiv gives no frame rate, AI Weekly notes.

## What the license actually says

![Excerpt from the Vidu S3 license on Hugging Face: the definition of the excluded territories, the European Union, the United Kingdom, the United States and the Republic of Korea, and of the one-million-dollar annual revenue threshold](/images/blog/vidu-s3-modeles-video-temps-reel-europe-exclue/licence.webp)

*Source: Vidu S3 license on Hugging Face, captured on December 8, 2026.*

This is where it gets complicated. The "Vidu S3 Community Model License Agreement", dated December 6, 2026, defines **excluded territories**: the European Union, the United Kingdom, the United States and the Republic of Korea. Usage rights, commercial or not, only apply outside those territories, unless Shengshu gives written authorization.

Two more rules matter:

- **The one-million cap.** Above one million dollars in annual revenue from products using the model, you must notify Shengshu and get its approval before continuing.
- **The required credit.** A commercial product using it must display "Vidu S3" in its interface.

Be careful with quick summaries. AI Weekly wrote on December 8 that the weights came out under a CC BY 4.0 license, a very permissive one. The text published on Hugging Face says otherwise. That text is what counts.

![Diagram in three cards: what's open, the weights and code of Avatar and Editing in Pro and Mini; what's excluded, the EU, the UK, the US and South Korea without written authorization; above one million dollars in revenue, Shengshu must approve](/images/blog/vidu-s3-modeles-video-temps-reel-europe-exclue/schema-en.webp)

## What it changes for you

If you make training videos with an avatar, or live streams with a virtual presenter, Vidu S3 shows where the technology is going: a character that reacts while you talk to it, instead of a video rendered over several minutes. For now, my [guide to creating a talking avatar with HeyGen](/blog/creer-avatar-parlant-videos-formation-heygen) remains the simplest legal route from Europe.

My practical advice:

- **Don't download the weights for client work** from an excluded territory. Even on your own machine, the license doesn't give you that right.
- **Always read the license, not the headline.** "Open weights" doesn't mean "free everywhere". It's the same check as for [open-weight image models like FLUX.2](/blog/flux-2-open-weights-images-ia-local-2026).
- **Watch the online offer.** The page also links to Vidu's API and to Avatar and Editing websites. Their terms need to be read separately.

## What we don't know

- **Why Europe is excluded.** Shengshu doesn't explain it in the documents I read.
- **Real-world performance.** Neither the frame rate nor the minimum graphics card is given precisely.
- **How to get written authorization.** The license provides for it, without saying on what terms.

## FAQ

### What is Vidu S3?

Two video models from Shengshu, Avatar and Editing, that generate or edit 1080p video in real time. Their weights are on Hugging Face.

### Can I use it in Europe?

Not under the published license: the European Union is one of the excluded territories, unless Shengshu gives written authorization. The same goes for the UK, the US and South Korea.

### Is the license CC BY 4.0?

No. Some outlets reported that, but the license published on Hugging Face is Shengshu's own, with territorial exclusions.

### Does it need special hardware?

Shengshu mentions multiple consumer graphics cards for real-time 1080p, without naming them.

### What does the Avatar model do?

It generates a character that talks and moves continuously, with lip sync, and reacts to what you say during the session.

### And the Editing model?

It edits a video or a live camera feed: outfit, props, background, from text or reference images.

## Sources

- Hugging Face, "GensPI/Vidu-S3" page, read on December 8, 2026.
- Shengshu, "Vidu S3 Community Model License Agreement", December 6, 2026, read on December 8, 2026.
- The Defiant, "Vidu Releases S3 Video Models With Limits on Who Can Use Them", December 7, 2026.
- AI Weekly, "Shengshu Opens Vidu S3 Family of Real-Time 1080p Video Models", December 8, 2026.
