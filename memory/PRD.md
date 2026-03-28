# VibeMeter — GitHub Vibe Coding Detector

## Problem Statement
Build a full-stack web app that analyzes public GitHub repos and produces a "Vibe Score" (0-100) estimating AI-assistance likelihood. Uses unauthenticated GitHub REST API v3.

## Architecture
- **Frontend**: React + Tailwind CSS, IBM Plex Sans + JetBrains Mono fonts
- **Backend**: FastAPI + httpx for async GitHub API calls
- **Database**: MongoDB (caching analysis results for 1 hour)
- **Design**: Dark theme (#0A0A0A), Electric Orange (#FF6B00) accent

## User Personas
- Developers curious about AI code patterns
- Tech community members evaluating repos
- Open source maintainers

## Core Requirements
- GitHub URL input with "Analyze" button
- 9 scored signals (100 total points) + 2 informational signals
- Animated score gauge with band classification
- Signal breakdown with expandable cards
- AI IDE tool & SDK badge detection
- 1-hour cache per repo
- Rate limit handling (60 req/hr unauthenticated)

## What's Been Implemented (Feb 2026)
- [x] Full backend analysis pipeline with 11 signals
- [x] Score calculation with proper band classification
- [x] MongoDB caching (1 hour TTL)
- [x] Rate limit detection and graceful degradation
- [x] Animated SVG score gauge
- [x] Repo summary card with stats
- [x] Signal breakdown grid with expandable details
- [x] AI IDE artifacts + SDK dependency badge display
- [x] Disclaimer section
- [x] Terminal-style analysis progress animation
- [x] Example repo links (React, FastAPI, nanoGPT)
- [x] Error handling with retry flow
- [x] Responsive design
- [x] All tests passing (100% backend + frontend)

## Prioritized Backlog
### P0 (Done)
- All 11 signals implemented
- Full UI with gauge, cards, badges
- Caching + rate limit handling

### P1
- Share results as image/link
- History of recently analyzed repos
- Comparison mode (analyze 2 repos side by side)

### P2
- Optional GitHub token input for increased rate limits
- Dark/light theme toggle
- Score calibration refinements
- Batch analysis mode

## Signal Calibration Update (Feb 2026)
### Problem
User reported `sagaraggarwal86/JAAR-jmeter-plugin` (known vibe-coded repo) scored only 33/100 "Slightly Vibe Coded".

### Root Causes & Fixes
1. **Emoji regex** - Missing Unicode range \U2300-\U23FF (⏱️ etc). Fixed.
2. **README sections** - Required exact "Usage"; now accepts synonyms ("Quick Start", "Getting Started"). Lowered from 5/5 to 4/5 threshold. Added markdown table density + verbose README checks.
3. **Commit patterns** - First-commit detail was skipped when 100 commits returned. Now always samples 3 commits (oldest, middle, recent). Added "Add files via upload" detection + burst cluster analysis (>30% of diffs under 2 min).
4. **Commit messages** - Added bot/automated commit detection (Dependabot bumps, merge commits). Added generic message pattern matching. Lowered diversity thresholds.
5. **Test coverage** - Added placeholder test detection (tiny files <200-500 bytes).
6. **AI phrases** - Expanded from 7 to 24 phrases, lowered match threshold from 3 to 2.

### Result
Score improved: 33 → 60/100 "Moderately Vibe Coded". All tests passing 100%.
