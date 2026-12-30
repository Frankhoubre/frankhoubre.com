---
title: "Muse Video 2 vs Happy Wan: 720p Audio or 45s Multi-Ref?"
date: "2027-01-26"
dateModified: "2026-12-28"
category: "comparatifs"
excerpt: "Meta Muse Video 2 vs Alibaba Happy Wan: verified Dec 2026 API rates ($0.08/s vs $0.068 to $0.28/s), ref traps, and Higgsfield bundle math."
thumbnail: "/images/blog/muse-video-2-vs-happy-wan-workflow/hero.webp"
affiliate: true
---

Between Meta's **Muse Video 2** (released December 17, 2026) and Alibaba's **Happy Wan / HappyWan Prime**, budget-conscious AI filmmakers suddenly have two very strong alternatives to flagship Seedance pricing. Pick **Muse Video 2** when you want fast, synchronous **720p clips with native audio at `$0.08/s`** (`$0.32` for a 4-second shot generated in 24 seconds in our December 17 gateway probe) and up to **20 reference images** without using a locked start frame. Pick **Happy Wan** when you need resolution flexibility (**480p, 720p, or 1080p**), clips **up to 45 seconds**, a clean audio toggle, or the ability to combine a start frame with up to **10 reference images** right inside Higgsfield's cheapest plans.

*Disclosure: I co-founded [ScreenWeaver](https://www.screenweaver.ai/), which connects storyboarding and multi-model video nodes to a free script editor. This guide contains a disclosed affiliate link to [Higgsfield](https://higgsfield.ai/?fpr=frank70) (I earn a commission at no extra cost to you if you subscribe). All API figures come from the December 17, 2026 Imaginode Gateway probe and official specs; Higgsfield prices come from December 28, 2026 captures.*

![Filmmaker framing an urban rooftop dusk shot on a cinema rig representing motion and workflow testing between Muse Video 2 and Happy Wan](/images/blog/muse-video-2-vs-happy-wan-workflow/hero.webp)

## Muse Video 2 vs Happy Wan at a glance

These two models look similar on a headline feature checklist (long clips, native audio, multi-reference inputs), but their API quirks and price curves behave very differently in production.

<ComparisonTable caption="Meta Muse Video 2 vs Alibaba Happy Wan / HappyWan Prime (Dec 2026)" source="https://higgsfield.ai/pricing" checkedOn="2026-12-28">

| Point | Meta Muse Video 2 | Alibaba Happy Wan / HappyWan Prime |
|---|---|---|
| Release / probe date | Released Dec 17, 2026 (Imaginode probe Dec 17) | Active Dec 2026 across APIs & Higgsfield |
| Endpoint style | Synchronous (4s clip returned in 24s in probe) | Standard async queue / platform studio |
| Duration range | 4 to 30 seconds | 2 to 45 seconds |
| Resolution tiers | 720p | 480p, 720p, 1080p |
| Per-second base rate (API) | $0.08/s (720p w/ native audio) | $0.068/s (480p), $0.14/s (720p), $0.28/s (1080p) |
| Reference images | Up to 20 reference images | Up to 10 reference images |
| Start frame + refs caveat | `startImageExcludesRefs` (cannot mix both) | Check gateway rules; supports up to 10 refs |
| Native audio | Included in 720p rate | Toggle on / off |
| Higgsfield plan availability | Discounted up to 64% in Dec 28 promo until Jan 3 | 54 videos (Starter), 240 (Plus), 600 (Ultra) |

</ComparisonTable>

*Note: Muse Video 2 timing (`24s` for a `4s` clip), pricing (`$0.08/s` = `$0.32` for `4s`), `20` ref limit, and `startImageExcludesRefs` constraint come directly from the December 17, 2026 Imaginode Gateway probe. Happy Wan rates (`480p $0.068/s`, `720p $0.14/s`, `1080p $0.28/s`) reflect verified December 2026 API pricing.*

If you are coming from older Wan tests, read [why Wan 2.7 disappointed compared to Kling and Seedance](/en/blog/wan-27-video-decevant-kling-seedance) for historical context on how far Alibaba's video lineup moved in late 2026. For flagship 4K multi-ref work, also check [Seedance 2.6 vs Kling 4.5](/en/blog/seedance-2-6-vs-kling-4-5-student-guide).

## Meta Muse Video 2: why speed and `$0.08/s` change daily practice

When you are training your eye as an AI director, **turnaround time and cost per mistake** determine how fast you improve. Waiting five minutes to spend `$2.51` on a 4-second 1080p test (like Seedance 2.6 on API) encourages timid, overly cautious prompting.


![Muse Video 2 vs HappyWan Prime: 5 s & 30 s Cost: USD base rate benchmarks (Muse $0.08/s 720p audio vs HappyWan $0.068 / $0.14 / $0.28/s).](/images/blog/muse-video-2-vs-happy-wan-workflow/schema-1.webp)

In the **December 17, 2026 Imaginode Gateway probe**, **Meta Muse Video 2** flipped that equation:

- **Synchronous endpoint:** the 4-second 720p test clip returned in **24 seconds** total. That feels close to interactive storyboarding rather than batch rendering.
- **Base cost `$0.08/s` with native audio:** a 4-second shot costs **`$0.32`**, a 10-second beat costs **`$0.80`**, and a full 30-second take costs **`$2.40`**. At 720p, that is **43% cheaper per second than Happy Wan's `$0.14/s` 720p rate**, and more than **3x cheaper than Seedance 2.6's 720p probe rate** (`$1.021` for 4s).
- **Up to 20 reference images:** huge headroom for keeping outfits, props, vehicles, and lighting mood anchored across multiple cuts.

### Watch the `startImageExcludesRefs` trap

Before you build a whole workflow around Muse Video 2, read that flag twice: **`startImageExcludesRefs`**.

On Muse Video 2's gateway schema, **passing a locked start image disables your additional reference images for that call**. For AI filmmakers who generate a gorgeous keyframe in Nano Banana or Flux and *also* want to pass secondary character sheets or location angles to stabilize a pan or reveal, that constraint breaks your habit immediately.

Two practical workarounds when practicing with Muse Video 2:

1. **Use multi-ref mode (no start image)** for medium-wide scenes, action beats, and exploratory blocking where identity consistency across 5 to 20 assets matters more than matching pixel one of a specific frame.
2. **Use start-frame mode (no extra refs)** for exact first-frame continuations where the keyframe already contains the character, costume, and background you want to animate forward.

## Alibaba Happy Wan / HappyWan Prime: resolution ladder and volume economics

Where Muse Video 2 bets on one crisp, fast tier (720p with audio), **Happy Wan / HappyWan Prime** gives you a three-rung ladder tailored to student production stages:

- **480p at `$0.068/s`:** `$0.27` for 4s, `$0.68` for 10s, `$2.04` for 30s, **`$3.06` for a full 45s shot**. Slightly cheaper than Muse Video 2 per second, great for rough animatics, timing checks, and rhythm editing.
- **720p at `$0.14/s`:** `$0.56` for 4s, `$1.40` for 10s, `$4.20` for 30s, `$6.30` for 45s. Almost double Muse Video 2's per-second rate at 720p, so only pick Happy Wan 720p when you need its motion feel, 2 to 3s micro-cuts, 30 to 45s length, or audio-off control.
- **1080p at `$0.28/s`:** `$1.12` for 4s, `$2.80` for 10s, `$8.40` for 30s, `$12.60` for 45s. This is where Happy Wan separates itself from Muse Video 2's 720p ceiling: you can actually finish straight at 1080p without an external upscaler.

Happy Wan also supports **2-second minimum clips** (super useful for snappy montage inserts and match cuts), **up to 10 reference images**, and an **explicit native audio toggle** so you do not pay visual attention overhead or clash with a custom ElevenLabs track and film score when you want silent picture only.

## Exact API math vs Higgsfield subscription bundles

Let's line up the real dollar cost of generating four common shot lengths on API, then compare against Higgsfield's December 28, 2026 EU subscription grid.


![Muse Video 2 vs HappyWan Prime: Limits That Matter: Avoid wasted credits by checking reference rules, duration caps, and output resolution.](/images/blog/muse-video-2-vs-happy-wan-workflow/schema-2.webp)

<ComparisonTable caption="Estimated API cost by shot duration (computed from verified Dec 2026 rates)" checkedOn="2026-12-28">

| Shot length | Muse Video 2 (720p, $0.08/s) | Happy Wan (480p, $0.068/s) | Happy Wan (720p, $0.14/s) | Happy Wan (1080p, $0.28/s) |
|---|---|---|---|---|
| 4 seconds | $0.32 | $0.27 | $0.56 | $1.12 |
| 10 seconds | $0.80 | $0.68 | $1.40 | $2.80 |
| 30 seconds | $2.40 | $2.04 | $4.20 | $8.40 |
| 45 seconds | N/A (max 30s) | $3.06 | $6.30 | $12.60 |

</ComparisonTable>

Inside [Higgsfield](https://higgsfield.ai/?fpr=frank70) (affiliate link), you buy credits rather than paying raw gateway rates per second, and **Happy Wan** is explicitly used as the headline high-volume benchmark on every individual tier card checked on December 28, 2026.

<Gallery caption="Higgsfield Cinema Studio 4.0 and December 28 New Year Sale pricing">
<Screenshot src="higgsfield-studio-2026-12-22.webp" alt="Higgsfield Cinema Studio 4.0 showing references, film setup, camera, color palette, lighting controls, and 80-credit Generate button" caption="Cinema Studio 4.0 prints your shot credit cost before you click Generate." source="https://higgsfield.ai/cinema-studio" capturedAt="2026-12-22" />
<Screenshot src="higgsfield-pricing-2026-12-28.webp" alt="Higgsfield annual pricing page on December 28, 2026 showing Starter 19 euros (54 Happy Wan videos), Plus 30 euros instead of 59 (240 Happy Wan videos), Ultra 45 euros instead of 129 (600 Happy Wan videos), plus New Year promo up to 64% off Muse and up to 70% off Happy Wan until Jan 3" caption="Higgsfield EU excl. VAT pricing (Dec 28, 2026): Happy Wan delivers 54 videos on Starter, 240 on Plus, and 600 on Ultra." source="https://higgsfield.ai/pricing" capturedAt="2026-12-28" />
</Gallery>

Check the effective cost per Happy Wan video listed right on Higgsfield's December 28, 2026 cards (EU excl. VAT):

- **Starter (€19/mo, 270 credits):** **54 Happy Wan videos** (~**€0.35 per listed video**). For a learner practicing framing and camera motion every evening, 54 shots a month is enough to build an entire 2-minute montage with generous retakes.
- **Plus (€59/mo monthly renewal, €30/mo annual -50%, 1,200 credits):** **240 Happy Wan videos** (~**€0.25 per listed video** at regular monthly renewal, or ~**€0.13** on the annual promo).
- **Ultra (€129/mo monthly renewal, €45/mo annual -65%, 3,000 credits):** **600 Happy Wan videos** (~**€0.22 per listed video** at regular renewal, or ~**€0.08** on annual promo).

Notice the December 28 promo bar also ran **up to 64% off Muse** and **up to 70% off Happy Wan** generation prices until January 3, 2027. Always verify the live credit badge inside the studio button after promos end rather than assuming seasonal numbers last all year.

For a broader view on how Higgsfield compares to other creative workspaces, read [Higgsfield vs FLORA](/en/blog/higgsfield-vs-flora-ai-creative-workflow) and [Higgsfield vs OpenArt](/en/blog/higgsfield-vs-openart).

## Which workflow should students actually practice?

Here is the three-step loop I recommend in my AI filmmaking training notes when combining both engines on a zero-waste student budget:

![Avoid startImageExcludesRefs in Your Workflow: node-graph routing diagram separating character-reference mode from start-keyframe mode.](/images/blog/muse-video-2-vs-happy-wan-workflow/schema-3.webp)

1. **Draft pacing cheap.** Test your beat order and camera energy in **Happy Wan 480p** (`$0.068/s`) or **Muse Video 2 720p** (`$0.08/s`). Muse Video 2 wins this step whenever you want fast 24-second turnaround and built-in scratch audio to judge rhythm immediately.
2. **Respect your reference strategy.** If a shot relies on a multi-character, multi-prop style pack (up to 20 refs) and you do not need a locked first frame, stay on **Muse Video 2**. If you need a fast 2-second montage insert, silent video output, or a single 30 to 45 second take, switch to **Happy Wan**.
3. **Finish final selects selectively.** Render final hero shots at **Happy Wan 1080p** (`$0.28/s`) when you want direct HD output, or step up to Seedance 2.6 / Kling 4.0 only on the 20% of shots that carry the emotional climax of the scene.

> **Frank's cut:** students waste the most money chasing 1080p and 4K on rough drafts. A well-directed 720p shot with strong lighting, crisp sound design, and a motivated cut looks ten times more cinematic than a drifting 4K shot with no story purpose.

## Keep drafts and final cuts connected to your script

When you bounce between Muse Video 2 drafts, Happy Wan 1080p renders, and external upscalers, folder chaos becomes your real bottleneck. You forget which shot matches line 32 of your dialogue or which reference pack went into Take 4.

<Screenshot src="screenweaver-pipeline-2026-10-19.webp" alt="ScreenWeaver production workspace tying draft and final clips to the screenplay" caption="ScreenWeaver keeps draft passes, locked sheets, and final renders tied to the exact scene they belong to." source="https://www.screenweaver.ai" capturedAt="2026-10-19" />

That is the exact workflow gap [ScreenWeaver](https://www.screenweaver.ai/) (disclosure: I co-founded it) is designed to close. Writing your screenplay is free, and your breakdown, storyboard frames, character references, and video nodes live side by side in the same project. On Auteur and Studio plans during the staged rollout, you can even connect your Higgsfield balance directly inside ScreenWeaver video nodes (plus 10 ScreenWeaver credits per run; Higgsfield Unlimited perks do not transfer over external connections).

Start with the [4-stage 2027 AI filmmaking roadmap](/en/blog/how-to-learn-ai-filmmaking-2027-roadmap) if you want the full curriculum order from script to final sound mix.

<Methodology date="2026-12-28">

Muse Video 2 specs (sync endpoint, 24s latency for a 4s 720p clip with native audio, `$0.08/s` base rate, 20-image reference cap, and `startImageExcludesRefs` behavior) were verified via the Imaginode Gateway probe on December 17, 2026. Happy Wan / HappyWan Prime specs (2 to 45s duration, 480p `$0.068/s`, 720p `$0.14/s`, 1080p `$0.28/s`, up to 10 refs, native audio toggle) were checked in December 2026 alongside Higgsfield's EU excl. VAT pricing cards (`higgsfield.ai/pricing`, captured December 28, 2026) and Cinema Studio 4.0 interface (captured December 22, 2026).

- Calculated: exact API shot costs at 4s, 10s, 30s, and 45s, plus per-listed-video EUR costs on Higgsfield Starter, Plus, and Ultra.
- Not verified: exact credit cost per single Muse Video 2 shot inside Higgsfield after the January 3, 2027 promo ends, and direct visual sharpness comparisons on identical prompts between Muse 720p and Happy Wan 720p.
- Conflict of interest: the author co-founded ScreenWeaver and uses a disclosed affiliate link to Higgsfield.

</Methodology>

<CtaScreenWeaver title="Stop losing draft clips across ten folders" text="Screenwriting is free in ScreenWeaver. Keep every Muse, Happy Wan, Kling, or Seedance shot tied directly to its script beat and storyboard frame." destination="script" />

## FAQ

**What is the `startImageExcludesRefs` caveat on Meta Muse Video 2?**

Verified in the December 17, 2026 Imaginode Gateway probe, `startImageExcludesRefs` means that if you pass a locked start frame image into Muse Video 2, you cannot simultaneously pass additional reference images in the same request. Choose either start-frame lock or multi-reference mode (up to 20 images) per shot.

**Which is cheaper at 720p, Muse Video 2 or Happy Wan?**

On raw API base rates verified in December 2026, **Muse Video 2 is 43% cheaper at 720p**: `$0.08/s` with native audio (`$0.32` for 4s), versus Happy Wan at `$0.14/s` (`$0.56` for 4s). Happy Wan becomes cheaper only when you drop to 480p drafting (`$0.068/s`).

**Can Muse Video 2 export native 1080p video?**

No, not in the December 17, 2026 Imaginode Gateway probe specification, which covers 720p with native audio (4 to 30 seconds). If you need direct 1080p output without upscaling, Happy Wan offers a 1080p tier at `$0.28/s`.

**How many Happy Wan videos are included in Higgsfield plans?**

Per `higgsfield.ai/pricing` checked December 28, 2026 (EU excl. VAT), **Starter (€19/mo, 270 cr)** lists **54 Happy Wan videos**, **Plus (€59/mo renewal, €30/mo annual -50%, 1,200 cr)** lists **240 Happy Wan videos**, and **Ultra (€129/mo renewal, €45/mo annual -65%, 3,000 cr)** lists **600 Happy Wan videos**.

**Why does Happy Wan's native audio toggle matter for filmmakers?**

When you plan to lay down custom voice-over (for example via ElevenLabs), Foley, and a dedicated music score, turning native audio off keeps the shot focused purely on picture motion and avoids unwanted synthetic sound clutter during editing.

**Can I mix Muse Video 2 and Happy Wan in the same short film?**

Yes, and doing so saves money. Use Muse Video 2 for fast 24-second 720p tests and multi-ref shots (up to 20 images), then use Happy Wan for 480p animatics, 2-second montage inserts, silent B-roll, 30 to 45 second takes, or native 1080p selects.
