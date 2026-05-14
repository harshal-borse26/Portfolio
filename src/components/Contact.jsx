import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(""); // "sending" | "success" | "error"

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    const form = new FormData();
    form.append("access_key", "YOUR_ACCESS_KEY_HERE"); // ← replace this
    form.append("name", formData.name);
    form.append("email", formData.email);
    form.append("message", formData.message);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: form,
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-2xl mx-auto relative z-10">
      <ScrollReveal>
        <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading text-center">
          Let's Connect
        </h2>
      </ScrollReveal>
      <ScrollReveal>
        <p className="text-slate-400 text-center mb-12">
          I'm actively looking for internship / junior frontend roles. Drop me a message and I'll get back to you within 24 hours.
        </p>
      </ScrollReveal>

      {/* Form */}
      <ScrollReveal>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-2">
              Your Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-[#4f8cff] transition"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">
              Your Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-[#4f8cff] transition"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="5"
              required
              value={formData.message}
              onChange={handleChange}
              placeholder="Hi Harshal, I saw your portfolio and..."
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-[#4f8cff] transition resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="glow-btn w-full bg-[#4f8cff] text-white py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-[#4f8cff]/30 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>

          {/* Status messages */}
          {status === "success" && (
            <p className="text-green-400 text-center mt-4">✅ Message sent! I'll reply soon.</p>
          )}
          {status === "error" && (
            <p className="text-red-400 text-center mt-4">❌ Something went wrong. Please email me directly at borseh47@gmail.com</p>
          )}
        </form>
      </ScrollReveal>

      {/* Direct email fallback */}
      <ScrollReveal>
        <p className="text-center text-slate-500 mt-10 text-sm">
          Or reach out directly:{" "}
          <a href="mailto:borseh47@gmail.com" className="text-[#4f8cff] hover:underline">
            borseh47@gmail.com
          </a>
        </p>
      </ScrollReveal>

      {/* Social links */}
      <ScrollReveal>
        <div className="flex justify-center gap-6 text-slate-400 mt-8">
          <a href="https://github.com/harshal-borse26" target="_blank" rel="noreferrer" className="hover:text-[#4f8cff]">GitHub</a>
          <a href="https://www.linkedin.com/in/harshal-borse-profile" target="_blank" rel="noreferrer" className="hover:text-[#4f8cff]">LinkedIn</a>
          <a href="https://www.instagram.com/harshal_borse_26/" target="_blank" rel="noreferrer" className="hover:text-[#4f8cff]">Instagram</a>
        </div>
      </ScrollReveal>
    </section>
  );
};

export default Contact;