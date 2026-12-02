# Prompt Ladder: JavaScript Settings Form

---

## Baseline (Version 0) — Lazy Prompt
**Prompt:** `Write a JavaScript settings form.`

**Output Excerpt:**
```javascript
document.getElementById('settingsForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const email = document.getElementById('email').value;
  const notifications = document.getElementById('notifications').checked;
  if (!username || !email) {
    alert('Please fill in all fields!');
    return;
  }
  console.log('Saved:', { username, email, notifications });
});
**Why it is weak:** It wrote old plain JavaScript (`document.getElementById`) instead of React, guessed random fields, and used a browser `alert()` box.

---

## Version 1 — Layer: Real Context (Tech Stack)
**Prompt:** `Write a JavaScript settings form for a Vite + React 18 project using Tailwind CSS.`

**Output Excerpt:**
    export default function SettingsForm() {
      const [username, setUsername] = useState('');
      const [bio, setBio] = useState('');
      return (
        <form className="max-w-md mx-auto p-4 space-y-4">
          <input className="border p-2 w-full" value={username} onChange={(e) => setUsername(e.target.value)} />
          <textarea className="border p-2 w-full" value={bio} onChange={(e) => setBio(e.target.value)} />
        </form>
      );
    }

* **What changed in the prompt:** Added my real stack (Vite, React 18, Tailwind CSS).
* **What improved in the output:** Switched from plain DOM scripts to a real React component with Tailwind styling.
* **What still failed:** It guessed the wrong fields (`bio` instead of email/dark mode) and had zero validation errors.
* **What to try next:** Tell the AI the exact 3 fields and validation rules I need.

---

## Version 2 — Layer: Clearer Goal (Exact Fields & Rules)
**Prompt:** `Write a JavaScript settings form for a Vite + React 18 project using Tailwind CSS. Manage three fields: Display Name (required, 3-30 chars), Email (required, valid format), and Dark Mode toggle, showing inline error messages when invalid.`

**Output Excerpt:**
    const validate = () => {
      const errs = {};
      if (name.trim().length < 3 || name.trim().length > 30) errs.name = 'Name must be 3-30 characters';
      if (!/\S+@\S+\.\S+/.test(email)) errs.email = 'Enter a valid email';
      setErrors(errs);
      return Object.keys(errs).length === 0;
    };

* **What changed in the prompt:** Defined the exact 3 fields and validation rules.
* **What improved in the output:** Built a working `validate()` function with inline error text under invalid inputs.
* **What still failed:** The code became bulky and bloated with extra helper wrappers and long repetitive Tailwind classes.
* **What to try next:** Add strict constraints to ban extra libraries and force a short line limit.

---

## Version 3 — Layer: Constraints (No Libraries + Under 60 Lines)
**Prompt:** `Write a JavaScript settings form for a Vite + React 18 project using Tailwind CSS. Manage three fields: Display Name (required, 3-30 chars), Email (required, valid format), and Dark Mode toggle, showing inline error messages when invalid. Constraints: Use React useState only, no external libraries, and keep the entire component under 60 lines.`

**Output Excerpt:**
    return (
      <form onSubmit={handleSubmit} className="p-4 space-y-3">
        <input placeholder="Display Name" value={name} onChange={e => setName(e.target.value)} className="border p-2 w-full" />
        {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="border p-2 w-full" />
        <label><input type="checkbox" checked={dark} onChange={e => setDark(e.target.checked)} /> Dark Mode</label>
      </form>
    );

* **What changed in the prompt:** Added a strict "under 60 lines" limit and banned external libraries.
* **What improved in the output:** Removed all bloated wrapper code and kept the logic simple with `useState`.
* **What still failed (Made it worse):** To stay under 60 lines, the AI deleted `<label>` tags from the text inputs and used placeholders instead, hurting accessibility.
* **What to try next:** Remove the strict 60-line limit, require proper `<label>` tags, and lock the output format to code-only.

---

## Version 4 — Layer: Specified Output Format (Clean File Only)
**Prompt:** `Write a JavaScript settings form for a Vite + React 18 project using Tailwind CSS. Manage three fields: Display Name (required, 3-30 chars), Email (required, valid format), and Dark Mode toggle, showing inline error messages when invalid. Constraints: Use React useState only, no external libraries, and include accessible <label> tags for every input. Output format: Return only the complete code for SettingsForm.jsx with zero intro or outro text.`

**Output Excerpt:**
    import { useState } from 'react';

    export default function SettingsForm({ onSave }) {
      const [name, setName] = useState('');
      const [email, setEmail] = useState('');
      const [darkMode, setDarkMode] = useState(false);
      const [errors, setErrors] = useState({});

* **What changed in the prompt:** Brought back `<label>` tags and forced the output format to return only `SettingsForm.jsx` code with no chatting.
* **What improved in the output:** Gave clean, copy-paste-ready `.jsx` code with proper `<label htmlFor>` tags and no wasted text before or after the code.
* **What still failed:** If the save action fails or takes time, the user can click Submit multiple times and sees no error alert.
* **What to try next:** Add verification/error-handling rules for loading and failed save states.

---

## Version 5 — Layer: Verification & Error Handling
**Prompt:** `Write a JavaScript settings form for a Vite + React 18 project using Tailwind CSS. Manage three fields: Display Name (required, 3-30 chars), Email (required, valid format), and Dark Mode toggle, showing inline error messages when invalid. Constraints: Use React useState only, no external libraries, and include accessible <label> tags for every input. Verification: Disable the Save button while submitting, and show a red error banner if the async onSave call fails. Output format: Return only the complete code for SettingsForm.jsx with zero intro or outro text.`

**Output Excerpt:**
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState('');

    const handleSubmit = async (e) => {
      e.preventDefault();
      if (!validate()) return;
      setSaving(true);
      setSaveError('');
      try {
        await onSave({ name, email, darkMode });
      } catch (err) {
        setSaveError('Failed to save settings. Please try again.');
      } finally {
        setSaving(false);
      }
    };

* **What changed in the prompt:** Added loading and async error-handling requirements.
* **What improved in the output:** Added `saving` state to disable the button during submit and caught failed saves with a clear red banner.
* **What still failed:** None for a standalone component; ready to drop into any Vite + React project.
* **What to try next:** Nothing—this prompt is clean and reusable for any developer.

---

## Final Reusable Prompt (Ready for Anyone to Use)

    Write a JavaScript settings form component for a Vite + React 18 project using Tailwind CSS.

    Goal:
    Manage three user settings fields:
    1. Display Name (required, 3–30 characters)
    2. Email Address (required, valid email format)
    3. Dark Mode (boolean checkbox toggle)

    Behavior & Error Handling:
    - Validate inputs on submit and display inline red error messages below invalid fields.
    - Disable the Save button while the async onSave({ name, email, darkMode }) prop is running.
    - Catch errors from onSave and show a red error banner if saving fails.

    Constraints:
    - Use React useState only (no Formik, React Hook Form, or external validation libraries).
    - Include accessible <label htmlFor> tags on every input.

    Output Format:
    - Return only the complete code for SettingsForm.jsx with zero introductory or concluding text.