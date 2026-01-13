'use client';

import { useState } from 'react';

export default function FeedbackPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    };

    // (For now just simulate submit)
    setTimeout(() => {
      console.log(data);
      setSuccess(true);
      setLoading(false);
      e.currentTarget.reset();
    }, 1000);
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-linear-to-br from-sky-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-6">
      <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-8">
        <h1 className="text-2xl font-bold text-center mb-2">
          Feedback
        </h1>
        <p className="text-center text-slate-600 dark:text-slate-400 mb-6">
          We would love to hear your thoughts
        </p>

        {success && (
          <p className="mb-4 text-center text-green-600 font-medium">
            ✅ Thank you for your feedback!
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            type="text"
            placeholder="Your name"
            required
            className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-sky-400"
          />

          <input
            name="email"
            type="email"
            placeholder="Your email"
            required
            className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-sky-400"
          />

          <textarea
            name="message"
            placeholder="Your feedback"
            rows={4}
            required
            className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-sky-400"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-sky-500 text-white font-medium hover:bg-sky-600 transition disabled:opacity-60"
          >
            {loading ? 'Submitting...' : 'Submit Feedback'}
          </button>
        </form>
      </div>
    </main>
  );
}
