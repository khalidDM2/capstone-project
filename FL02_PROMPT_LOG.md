# FL-02: Prompt Engineering Iteration Log

## 1. FL-01 Target Task
**Task Selected (from `WORKFLOW.md`):** Generating structured, Conventional Commit messages and PR changelogs from raw `git diff` output.  
**Why it matters:** Raw diffs take 5–10 minutes to summarize manually after every feature branch, and naive AI summaries produce vague lines like *"Updated files and fixed bugs."*

---

## 2. Six-Version Iteration Log

### Version 0 — Naive One-Line Prompt
**Prompt:**
> `Write a commit message for this git diff.`

**Saved Output Excerpt:**
> `Update SettingsForm.jsx to add new inputs and handle form submission.`

**Observation:** Too vague. Gives a single generic sentence with no Conventional Commit prefix (`feat:`, `fix:`), no scope, and no explanation of why the change was made.

---

### Version 1 — Technique: Role Assignment
**Prompt:**
> `Act as a senior software engineer who enforces strict Git history hygiene. Write a commit message for this git diff.`

**Saved Output Excerpt:**
> `Refactored SettingsForm component to improve state handling and user input validation. This ensures better maintainability across the frontend codebase.`

**What changed & observed output difference:** Assigning a senior engineer role shifted the tone from casual to formal and added a "why" sentence ("ensures better maintainability"), but it still missed Conventional Commit formatting (`feat(settings):`) and invented generic filler.

---

### Version 2 — Technique: Context and Motivation
**Prompt:**
> `Act as a senior software engineer who enforces strict Git history hygiene. I am working on a Vite + React 18 capstone repository where every commit is audited for clarity and rollback safety. Write a commit message for this git diff so future reviewers know exact behavioral changes without reading every line.`

**Saved Output Excerpt:**
> `Add controlled state validation to SettingsForm (Display Name 3–30 chars, Email format check, Dark Mode toggle) and disable the Save button during async submission to prevent duplicate requests.`

**What changed & observed output difference:** Adding repository context and motivation ("rollback safety" and "without reading every line") stopped the model from writing generic praise and forced it to list the exact behavioral changes from the diff.

---

### Version 3 — Technique: Few-Shot Examples
**Prompt:**
> `[Version 2 Prompt] + Follow these exact examples of good commit messages:`
> `Example 1: feat(auth): add JWT token refresh interceptor on 401 responses`
> `Example 2: fix(cart): prevent negative item quantities when decrementing below 1`

**Saved Output Excerpt:**
> `feat(settings): validate profile fields and lock submit button during async save`

**What changed & observed output difference:** Providing two concrete few-shot examples immediately locked in the `<type>(<scope>): <imperative summary>` pattern under 72 characters without needing long grammar explanations.

---

### Version 4 — Technique: Output Structure
**Prompt:**
> `[Version 3 Prompt] + Format your response strictly into three sections:`
> `1. Subject Line (max 72 chars)`
> `2. Bullet Summary (max 3 bullets covering behavioral changes only)`
> `3. Breaking Changes (write "None" if none exist)`

**Saved Output Excerpt:**
> **Subject Line:** `feat(settings): validate profile inputs and handle async save errors`
> **Bullet Summary:**
> - Add inline error messages for Display Name (3–30 chars) and Email format
> - Disable Save button while `onSave` promise is pending
> - Display red alert banner when `onSave` rejects
> **Breaking Changes:** `None`

**What changed & observed output difference:** Specifying a rigid 3-part output structure eliminated conversational intros ("Here is your commit message:") and separated the short Git subject line from the PR body bullets.

---

### Version 5 — Technique: Step Decomposition
**Prompt:**
> `[Version 4 Prompt] + Before writing the final output, follow these steps internally:`
> `Step 1: Identify every added, modified, or removed state variable and handler in the diff.`
> `Step 2: Group related changes into user-facing behavior rather than listing line numbers.`
> `Step 3: Check if any prop signature changed to determine Breaking Changes.`
> `Step 4: Output only the formatted 3-section commit message.`

**Saved Output Excerpt:**
> **Subject Line:** `feat(settings): add inline validation and async error banner to SettingsForm`
> **Bullet Summary:**
> - Validate Display Name length and Email format on submit before calling `onSave`
> - Prevent duplicate submissions by disabling Save button during async requests
> - Surface failed save states via an inline red error banner
> **Breaking Changes:** `None (preserves existing onSave prop signature)`

**What changed & observed output difference:** Decomposing the analysis into 4 steps stopped the model from listing raw code syntax (`setSaving`, `useState`) in the bullets and made the Breaking Changes check verify the `onSave` prop signature accurately.

---

## 3. Cross-Model Comparison (Claude vs. ChatGPT)

I ran **Version 5** on the exact same `SettingsForm.jsx` git diff in both **Claude** and **ChatGPT** (fresh sessions):

| Dimension | Claude | ChatGPT |
| :--- | :--- | :--- |
| **Tone** | Crisp, engineering-focused, and zero preamble. Followed the "output only the formatted 3-section message" rule on the first try. | Slightly more explanatory; added a brief horizontal rule and bold labels, occasionally tending toward passive phrasing unless constrained. |
| **Accuracy** | Correctly spotted that `onSave({ name, email, darkMode })` kept backward compatibility and noted it under Breaking Changes. | Accurately summarized all three validation rules, though in one test it grouped the loading state and error banner into a single long bullet. |
| **Structure** | Strictly respected the 72-character subject line cap (68 chars) and kept bullets parallel in imperative mood (`Validate`, `Prevent`, `Surface`). | Followed the 3-section layout cleanly, but the subject line hit 76 characters (slightly over the 72-char Git standard) on the first run. |
| **Failure Points** | When given a massive multi-file diff (>500 lines), Claude occasionally over-compressed three separate bug fixes into one broad `feat:` subject line instead of suggesting splitting the commit. | Without explicit negative constraints, ChatGPT occasionally included minor formatting/whitespace tweaks in the behavioral bullets. |

---

## 4. Final Reusable Prompt Template

Anyone on a software development track can copy, paste, and fill in the bracketed placeholders below without needing my personal repository context:

```text
Act as a senior software engineer who enforces strict Git history hygiene.

Context & Motivation:
I am preparing a commit in a [TECH STACK, e.g., React / Node.js / Python] repository where every commit is audited for clarity and rollback safety. Reviewers need to understand exact behavioral changes without reading every line of the diff.

Examples of Good Subject Lines:
- feat(auth): add JWT token refresh interceptor on 401 responses
- fix(cart): prevent negative item quantities when decrementing below 1

Internal Analysis Steps (do not print these steps):
1. Identify every added, modified, or removed function, state variable, or API contract in the diff.
2. Group changes into user-facing or system-level behaviors rather than listing variable names.
3. Verify whether any public function parameters, props, or endpoints changed to detect breaking changes.

Output Format (return ONLY these three sections with no intro or outro):
1. Subject Line: `<type>(<scope>): <imperative summary>` (strictly under 72 characters)
2. Bullet Summary: 2–3 concise bullets starting with imperative verbs describing behavioral changes only
3. Breaking Changes: State exact signature changes, or write "None"

Git Diff to Analyze:
"""
[PASTE YOUR GIT DIFF HERE]
"""