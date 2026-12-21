---
title: "High value leads tracker"
summary: "An internal lead tracker for AI Maso's outreach: a Tally form feeds Google Sheets, and a dark dashboard shows every lead, how long we've talked and who's due a follow-up."
date: 2026-12-13
status: live
draft: false
role: "Brief and prompts; Claude built it"
tools: ["Tally", "Google Sheets", "Vercel", "Claude"]
process:
  - step: "First prompt"
    note: "Gan wanted a good-looking tracker of everyone he reaches out to: a Tally form on one tab, a viewing tab, a dashboard, blacked out and premium, synced to Sheets and hosted on Vercel."
  - step: "Build"
    tool: "Tally"
    note: "Dashboard, Leads and Log a lead tabs. Days talked count themselves from first contact, and the data sits behind a passcode."
  - step: "Change 2"
    note: "Remade as a single HTML file so it could be viewed anywhere."
---
Spreadsheets were where leads went to be forgotten. This tracker logs each lead through a form, then shows the whole pipeline, what each person needs and who's due a follow-up. Real lead data stays private.
