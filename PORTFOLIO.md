# Portfolio Framing & Case Studies

**Voice Card:** Direct, plain, precise, grounded, zero fluff.

---

## Case Study 1: Capstone Repository & AI Toolchain Setup

### The Problem
Starting a capstone project without explicit style rules or repository scaffolding creates messy Git histories and inconsistent AI-generated code. I needed a reproducible setup on Windows with enforced commit standards and working AI assistance before writing features.

### What I Did (and What I Decided)
* **Built Local Scaffolding:** Initialized a local Git repository with `.gitignore`, `LICENSE.txt`, `README.md`, and `CLAUDE.md` to enforce 2-space indentation and Conventional Commits on every AI prompt.
* **Pivoted Under Credit Limits:** When Claude Code CLI ran out of API credits during a documentation audit, I switched to VS Code's built-in AI Chat panel to inspect open files directly and expand `README.md` without stalling work.
* **Fixed Remote Tracking:** Created an empty GitHub repository (`khalidDM2/capstone-project`), fixed a malformed remote origin URL, and pushed four clean local commits to `main`.

### What Came of It
* Published a live, documented starter repository at `https://github.com/khalidDM2/capstone-project`.
* Established a reusable `CLAUDE.md` ruleset that keeps AI output aligned with project conventions.
* Mapped my recurring development tasks in `WORKFLOW.md` to separate manual security reviews from automated formatting and AI-assisted drafting.

---

## Case Study 2: React Settings Form Implementation

### The Problem
User settings interfaces break down when form state, validation feedback, and save states are scattered across unorganized components. I needed a clean, predictable React settings form built directly inside the `capstone-project` workspace.

### What I Did (and What I Decided)
* **Structured Controlled Inputs:** Built a modular React settings form using explicit state management rather than uncontrolled DOM references so validation errors surface immediately on input change.
* **Scoped AI Generation:** Used Claude Code in VS Code to scaffold the initial component structure (`+867/-37` lines), then reviewed and trimmed unnecessary boilerplate so every handler matched my project conventions.
* **Verified Build Integrity:** Compiled and checked the Vite build (`dist`) locally to verify zero runtime or bundling errors.

### What Came of It
* Delivered a working, validated React settings interface integrated into the Vite codebase.
* Kept component logic readable and maintainable without external form-library bloat.

---

## Bio & Contact / CTA

### Bio
Full-stack developer building practical React and Node.js applications. I focus on clean repository structure, strict Git discipline, and using AI tools with explicit constraints instead of guesswork.

### Contact / CTA
**Audience:** Engineering leads and technical hiring managers looking for developers who ship clean, maintainable code.  
**Action:** Review my code and commit history at [github.com/khalidDM2](https://github.com/khalidDM2) or email me at `khalid905@yahoo.com`.

---

## Before / After Copy Edit

| Section | Generic AI Copy (Before) | Edited Voice Copy (After) | What Changed |
| :--- | :--- | :--- | :--- |
| **Repo Setup** | *"Leveraged cutting-edge AI tools to seamlessly optimize repository setup and spearhead documentation excellence."* | *"Set up local Git scaffolding, added `CLAUDE.md` rules, and used VS Code AI chat to expand the README."* | Removed buzzwords ("leveraged", "seamlessly", "spearhead") and named the exact files and tools used. |
| **Problem Solving** | *"Demonstrated high adaptability by navigating complex API credit constraints with innovative solutions."* | *"When Claude Code CLI ran out of API credits, I switched to the VS Code AI Chat panel to finish the review."* | Cut self-congratulatory filler and stated the exact operational pivot. |