import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple validation
    if (!form.name || !form.email || !form.message) {
      alert("Please fill out all fields.");
      return;
    }
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="max-w-xl mx-auto p-10">
      <h2 className="text-3xl font-bold mb-6 text-indigo-950 dark:text-emerald-400 text-center">
        Contact Me
      </h2>

      {submitted && (
        <p className="text-emerald-600 dark:text-emerald-400 text-center mb-4 font-bold">
          Message sent successfully!
        </p>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className="p-3 border border-indigo-300 dark:border-indigo-800 bg-white dark:bg-gray-900 rounded"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="p-3 border border-indigo-300 dark:border-indigo-800 bg-white dark:bg-gray-900 rounded"
        />
        <textarea
          name="message"
          placeholder="Message"
          value={form.message}
          onChange={handleChange}
          rows="4"
          className="p-3 border border-indigo-300 dark:border-indigo-800 bg-white dark:bg-gray-900 rounded"
        ></textarea>
        <button
          type="submit"
          className="bg-indigo-950 text-emerald-400 dark:bg-emerald-600 dark:text-gray-950 font-bold p-3 rounded"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}