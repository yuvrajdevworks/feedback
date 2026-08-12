"use client";

import { FormEvent, useState } from "react";

type FeedbackData = {
  name: string;
  email: string;
  category: string;
  message: string;
};

const initialForm: FeedbackData = {
  name: "",
  email: "",
  category: "Feature Request",
  message: "",
};

export default function FeedbackForm() {
  const [form, setForm] = useState<FeedbackData>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <section className="feedback-card">
      <h1 className="feedback-title">Share Your Feedback</h1>
      <p className="feedback-subtitle">
        Tell us what is working, what is not, and what you want next.
      </p>

      <form className="form-grid" onSubmit={handleSubmit}>
        <label htmlFor="name">
          Name
          <input
            id="name"
            value={form.name}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, name: event.target.value }))
            }
            required
          />
        </label>

        <label htmlFor="email">
          Email
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, email: event.target.value }))
            }
            required
          />
        </label>

        <label htmlFor="category">
          Category
          <select
            id="category"
            value={form.category}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, category: event.target.value }))
            }
          >
            <option>Feature Request</option>
            <option>Bug Report</option>
            <option>General Feedback</option>
          </select>
        </label>

        <label htmlFor="message">
          Message
          <textarea
            id="message"
            value={form.message}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, message: event.target.value }))
            }
            required
          />
        </label>

        <button type="submit">Submit Feedback</button>
      </form>

      {submitted ? <p className="status">Thanks, feedback submitted.</p> : null}
    </section>
  );
}
