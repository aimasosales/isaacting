---
title: "YouTube transcript automation"
summary: "An internal Python tool that turns any YouTube video into a timestamped transcript in one command, so ideas from long videos can be studied and used the same day."
date: 2026-12-20
status: live
draft: false
role: "Built the tool and put it to work the same day"
tools: ["Python", "Playwright", "notegpt.io", "youtube-transcript-api", "Claude"]
process:
  - step: "Wrote a script that drives notegpt.io"
    tool: "Python, Playwright"
    note: "It opens the site, pastes the video link, scrolls the whole transcript and saves it as a timestamped text file."
  - step: "Added a fallback"
    tool: "youtube-transcript-api"
    note: "If the site changes or fails, the script pulls the captions another way and saves debug files."
  - step: "Ran it on a video about quiz-style landing pages"
    tool: "Claude"
    note: "Turned the 12-minute transcript into simple notes and a list of changes to try."
  - step: "Applied it the same day as a lead capture mock"
    note: "Added four or five qualifying questions before a real estate client's valuation result, with hot leads routed to a call."
  - step: "Packaged it for the team"
    note: "One script plus a plain-English guide, so anyone can run it."
---
Good marketing ideas are buried in hour-long videos nobody has time to watch. I built a small tool to fix that: give it a YouTube link and it hands back the full transcript with timestamps, ready to study or feed to Claude.

The first run proved the point. I pulled the transcript of a video on quiz-style landing pages, turned it into notes, and within the same day had a mock lead capture flow for a real estate client that qualifies leads with a few questions before showing their valuation.
