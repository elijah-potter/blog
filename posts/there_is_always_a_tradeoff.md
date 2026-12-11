---
"description": "If you ask him nicely, as I have, he is happy to share the things he has learned. Of the many nuggets of wisdom, some of which I have written about already, there is one that seems most broadly applicable."
"pubDate": "Fri, 11 Dec 2026 21:39:42 GMT"
"keywords":
  - "Jason"
  - "Workflows"
"image": null
"featured": false
"draft": false
---

# There Is Always a Tradeoff

[Jason Adams](https://jason.blog/) is an industry veteran. 
He has seen the software engineering profession from more sides than most.
If you ask him nicely, as I have, he is happy to share the things he has learned.

Of the many nuggets of wisdom, [some of which I have written about already](./the_best_of_om_malik.md), there is one that seems most broadly applicable.
He has a rule that seems to always be true, no matter the circumstance.
It's a rule that others corroborate.
Mark Pincus talks about it in his book, _Life at the Speed of Play_, which I have begun reading.

What's the rule, you ask?
**There is always a tradeoff.**

In any software project, although I suspect this applies to any project in general, there come moments where you need to decide what to work on next.
Inevitably, there are a ton of options.
You could work on this bug report or that new feature.
Or you could work on hardening your infrastructure or trying out OpenAI's newest model.
Most projects I have seen have a backlog of some kind with dozens of items like these.

The naive point of view taken by many computer science students is that you can simply create a priority queue of all of these items.
As long as you keep working and keep completing "things", you will have a successful product.

This is categorically untrue.
For one simple reason: There is always a tradeoff.

Most abstractly, every item has a cost (in time, in tokens, in energy, …) and every item has a return.
Completing task $X$ creates outcome $Y$.
That means there is always an expected return $Z = \frac{Y}{X}$.
Obviously, you want $Z$ to be above $1.00$, but even more so you want to only work on the stuff that has the greatest $Z$ possible.
It's a waste of time to work on $Z = 1.12$ stuff when you could be working on $Z = 10.00$ or $Z = 100.00$ stuff instead.

Individual things have tradeoffs too.
Adding a new button on this page might distract users from another button that is twice as helpful.
Swapping out one classifier for another more accurate one might juice some internal benchmark while also making the entire workflow longer.
Longer workflows make iterative loops longer too, which means everything else gets slower as a result.
Maybe it is not worth the cost?
Stuff that seems $Z = 10$ might be closer to $Z = .10$ at closer inspection.

Instead of jumping in and just doing what's next on the KanBan board next week, I implore you to __consider the tradeoffs__.
