---
"description": "ESAHRE is a Chrome Extension that inserts itself on GitHub pages relevant to issue triage and PR review to surface your Hermes agent right were you need it most."
"pubDate": "Fri, 01 Jan 2027 19:14:52 GMT"
"keywords":
  - "Hermes"
  - "ESAHRE"
"image": null
"featured": false
"draft": false
---

# ESAHRE

![Code stream to Hermes](/images/esahre-code-stream.svg)

In my recent experiments with [Hermes](./hermes_is_actually_good), I've been trying to find ways to apply some of [Poteto's lessons](./poteto_is_right) to my work on Harper.
I have arrived at a flexible and extensible solution called ESAHRE (short for Elijah's Super Awesome Hermes Review Extension).

ESAHRE is a Chrome Extension that inserts itself on GitHub pages relevant to issue triage and PR review to surface your Hermes agent right were you need it most.
It's built to assume that your agent is already authenticated with your GitHub account. To use ESAHRE, it's assumed you agent can read PRs.

![ESAHRE adds Review with Hermes and Diagnose Actions buttons to a Harper pull request on GitHub.](/images/esahre-review.png)

I personally do not use it to review ALL the code that enters my inbox. Instead, I use it to check whether a PR conforms to my guidelines and to check for code correctness in the ways a static analyzer cannot.

[Get ESAHRE on GitHub](https://github.com/elijah-potter/esahre).
