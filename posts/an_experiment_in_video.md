---
"description": "This night and last, in some of my spare time, I've been tinkering around with some of GPT-6.3-Astra's upgraded visual capabilities."
"pubDate": "Sat, 19 Dec 2026 04:23:35 GMT"
"keywords": [
    "Harper",
    "AI"
]
"image": null
"featured": false
"draft": false
---

# An Experiment in Video

This night and last, in some of my spare time, I've been tinkering around with some of GPT-6.3-Astra's upgraded visual capabilities.
To put it through its paces, I tasked it with creating a short, TikTok-style video explainer to catch people up with some of the work I've been doing.

I started by simply asking it to create a simple video using MiniMax H3 and ComfyUI. It didn't turn out well.
So instead, I asked it to specifically create the graphics manually using JavaScript.
After a few more dead ends, I finally found the specific workflow and style I was going for.

If anyone is curious, I've attached the current version of my skill below that I wrote (by hand!) with the things I learned.

In the future, I'd like to iterate further to remove some of the LLM "smells". I'd also like to spend some more time simplifying the video itself. 
The one I've attached below feels a little… over the top.

<details>
<summary><code>SKILL.md</code></summary>

```markdown
--- 
skill: create-narrated-video
description: The skill for generating narrated videos.
---

# Overview

This document should offer guidance, not for how to create a good video, but for what a good video should look like.

A good video should:

- Include dynamic text elements that move around the screen so they remain engaging. In other words, they should heavily involve kinetic typography.
    - Text elements should be styled minimalistically and with strong typographic hierarchy. Important words should FEEL important.
- On-screen text should mirror narration.
- Show AND tell.
- Tell a story.
- Use expressive camera movement.

A bad video:

- Uses static images instead of dynamic or moving elements.
- Repeats itself. 
- Reuses the same elements several times.

Always review the video yourself and iterate before you declare it "done".

## Tips:

Here are some tips for how to excel at some relevant tasks:

- If an audio file is provided that offers audible narration, you may propose cleaning it up using the Sidon neural speech restoration model.
    - If that model is not already available on the system, your proposal should include placing it in a temporary directory.
    - If, in the audio file, the primary speaker repeats himself seemingly to correct his pronunciation, remove all but the last complete repetition.
    - Remove unnecessary empty segments of audio.
    - Match text and movement precisely to the exact words and cadence of the primary speaker.
- If the video has a primary speaker, ask for that person's script.
- Use JavaScript to generate the primary video elements, including text, iconography, and motion.
- Make sure it is clear what the target audience 
```

</details>

<video width="100%" controls playsinline src="/videos/harper_comma_video_update.mp4"></video>
