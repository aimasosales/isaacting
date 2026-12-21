---
title: "Shanghai boarding-pass scroll story"
summary: "A scroll animation for Luca Bayati's Shanghai investor trip: a spinning ticket flattens, turns into cargo, loads onto a private jet, flies through storm clouds and lands on the Shanghai skyline. Built in one day from a teardown of United Carriers."
date: 2026-09-12
status: completed
draft: false
role: "Concept, storyboard and every prompt; Claude wrote the code"
client: "Luca Bayati"
tools: ["Claude", "GSAP"]
process:
  - step: "First prompt"
    note: "Study unitedcarriers.com and copy its animation method. My six beats: spinning ticket, flatten on scroll, a line turns it into cargo, loaded on a jet, white to dark clouds with a gold outline and lightning, arrive in Shanghai."
  - step: "Teardown"
    note: "United Carriers uses flat cutout images and one reused cloud picture, not AI video, so the whole sequence could be built in code."
  - step: "Prototype 1"
    tool: "GSAP"
    note: "All six beats working, with the spinning ticket flattening from wherever it is in its spin."
  - step: "Change 2"
    note: "My reference images: top-down view, plane facing down, runway first. Rebuilt in portrait with colours taken from my images."
  - step: "Change 3"
    note: "Portrait ticket and container, the VSL page's style, my own jet and cloud images, the red Shanghai photo, a smaller jet with the nose down."
  - step: "Final"
    note: "One self-contained file with a Trip details button so investors can skip the scroll."
---
The Dynasty Circle site's opening started here. I had a picture in my head of a trip told in one scroll, so I wrote it down as six beats, pointed Claude at the site that inspired it, and kept refining with my own images until it matched.
