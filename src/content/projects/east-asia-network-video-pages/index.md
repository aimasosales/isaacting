---
title: "Video sales page and pre-call page for East Asia Network"
summary: "A premium video sales page and pre-call page for Luca Bayati's East Asia Network offer, built over a week of prompts with Claude, ending in a question-by-question application form wired to Google Sheets and GoHighLevel."
date: 2026-09-10
status: completed
draft: false
role: "Art direction and every prompt; Claude wrote the code"
client: "Luca Bayati"
tools: ["Claude", "Playwright", "Google Apps Script", "GoHighLevel"]
process:
  - step: "10 Sep, first prompt"
    note: "Use the red Shanghai skyline as a faded background, Luca's sitting photo as the cover for every video, the car and watch shots as social proof, the video up top with one clear button, DM Serif Display and Manrope, premium for enterprises."
  - step: "First build"
    note: "Images cropped and compressed, fonts swapped, video moved into the hero. Found that one unescaped apostrophe had been killing every script on the original page."
  - step: "Change 2"
    note: "Bigger background, centre both pages, fix the off-centre FAQ, same cover on the FAQ videos, rename to East Asia Network, more buttons. Fixed stray closing tags that broke the layout."
  - step: "11 Sep, change 3"
    note: "Centre and enlarge the video, smoother text, fade the background edges to black, swap in the real deliverables from the pitch deck. Checked on laptop, phone and landscape."
    tool: "Playwright"
  - step: "16 Sep, change 4"
    note: "Add a Typeform-style form at the bottom: name, number, qualifying questions, offer, capital, how soon to start, in the site's style."
  - step: "17 Sep, connected"
    tool: "Google Apps Script"
    note: "Answers post to my Apps Script, which sends them on to Google Sheets and GoHighLevel."
---
This is how I build with AI: I direct, Claude writes the code, and each round of feedback is a short, specific prompt. Over a week the pages went from a rough draft to a premium video page with an application form that lands leads in Google Sheets and GoHighLevel.
