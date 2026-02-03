# Next.js Interview Exercise

This is a simplified feedback submission app built with Next.js 14 (App Router).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

---

## Context

This app allows users to submit feedback through a form. The feedback is sent to an API endpoint and, upon success, the user should be redirected to a dashboard page.

**QA has reported the following issues:**

1. Sometimes submitting the form does not redirect to the dashboard
2. The API request succeeds (returns 200 with success: true)
3. The UI stays in "Submitting..." state indefinitely
4. This happens more frequently when there are network issues

---

## Your Task

**You do NOT need to fully implement fixes.**

Please:

1. **Walk through the codebase** - Explain the project structure and data flow
2. **Identify potential issues** - Where do you think the bugs might be?
3. **Explain your reasoning** - How did you arrive at your conclusions?
4. **Propose solutions** - Describe how you would fix the issues (verbally)
5. **Discuss testing** - How would you prevent regressions?

---

## Focus Areas

We're evaluating:

- **Code comprehension** - Can you quickly understand unfamiliar code?
- **Debugging approach** - How do you identify and isolate issues?
- **Communication** - Can you explain technical concepts clearly?
- **Engineering judgment** - Do you consider edge cases and tradeoffs?

---

## Project Structure

```
app/
├── page.tsx              # Home page with the form
├── layout.tsx            # Root layout
├── dashboard/
│   ├── page.tsx          # Success page after submission
│   ├── loading.tsx       # Loading state
│   └── error.tsx         # Error boundary
└── api/
    └── submit/route.ts   # API endpoint for form submission

components/
├── Form.tsx              # Form component with submission logic
└── SubmitButton.tsx      # Button with loading state

lib/
├── api.ts                # API client utilities
└── validation.ts         # Input validation
```

---

## Time

This exercise should take approximately **20-30 minutes**.

Good luck!
