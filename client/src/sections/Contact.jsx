
import { useState } from "react";
import {
  ArrowUpRight,
  Mail,
  Download,
  Send,
  Loader2,
  CheckCircle2,
  
  
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";



import { sendContactMessage } from "../api/contact.api";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // Replace these with your actual details
  const email = "your_email@gmail.com";
  const linkedinUrl = "https://linkedin.com/in/your-profile";
  const githubUrl = "https://github.com/your-username";

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const response = await sendContactMessage(formData);

      setSuccess(response.message);
      setFormData(initialForm);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to send message. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-transparent border-b border-dark/20 py-4 text-dark placeholder:text-dark/35 outline-none transition-colors focus:border-sand";

  return (
    <section
      id="contact"
      data-section
      data-theme="light"
      className="relative overflow-hidden bg-cream px-[7%] py-28 text-dark"
    >
      <div className="mx-auto max-w-[1500px]">

        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-dark/20 pb-5">
          <p className="text-xs tracking-[3px] text-sand">
            08 / GET IN TOUCH
          </p>

          <p className="text-xs tracking-[2px] text-dark/50">
            CONTACT
          </p>
        </div>

        {/* Main Heading */}
        <div className="py-20">
          <p className="mb-8 text-xs tracking-[4px] text-sand">
            HAVE A PROJECT IN MIND?
          </p>

          <h2 className="font-heading text-6xl leading-[0.95] md:text-8xl lg:text-[130px]">
            Let's start a
            <span className="block italic text-sand">
              conversation.
            </span>
          </h2>
        </div>

        {/* Content */}
        <div className="grid gap-20 lg:grid-cols-[0.8fr_1.2fr]">

          {/* Left Side */}
          <div className="flex flex-col justify-between">

            <div>
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 animate-pulse rounded-full bg-sand" />

                <p className="text-xs tracking-[2px]">
                  OPEN TO OPPORTUNITIES
                </p>
              </div>

              <p className="mt-8 max-w-md text-lg leading-relaxed text-dark/60">
                I'm always interested in meaningful collaborations,
                innovative ideas and opportunities to build something
                impactful.
              </p>
            </div>

            {/* Email */}
            <div className="mt-16">
              <p className="mb-5 text-xs tracking-[3px] text-dark/40">
                DROP ME AN EMAIL
              </p>

              <a
                href={`mailto:${email}`}
                className="group flex w-fit items-center gap-3 border-b border-dark/30 pb-3 text-lg transition hover:border-sand md:text-2xl"
              >
                <Mail size={20} />

                {email}

                <ArrowUpRight
                  size={20}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-16 flex flex-wrap gap-6">
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm text-dark/60 transition hover:text-sand"
              >
                <FaGithub  size={18} />

                GitHub
                <ArrowUpRight size={14} />
              </a>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm text-dark/60 transition hover:text-sand"
              >
                <FaLinkedin size={18} />
                LinkedIn
                <ArrowUpRight size={14} />
              </a>

              <a
                href="/resume.pdf"
                download="Priyank_Chaudhary_Resume.pdf"
                className="flex items-center gap-2 text-sm text-dark/60 transition hover:text-sand"
              >
                <Download size={17} />
                Resume
              </a>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="border border-dark/15 bg-white/30 p-7 md:p-12">

            <div className="mb-10 flex items-center justify-between">
              <h3 className="font-heading text-3xl italic">
                Send a message
              </h3>

              <span className="text-xs tracking-widest text-dark/40">
                01 — 04
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">

              {/* Name */}
              <div>
                <label className="text-xs tracking-widest text-dark/50">
                  YOUR NAME
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  maxLength={100}
                  className={inputClass}
                />
              </div>

              {/* Email */}
              <div>
                <label className="text-xs tracking-widest text-dark/50">
                  EMAIL ADDRESS
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                  maxLength={254}
                  className={inputClass}
                />
              </div>

              {/* Subject */}
              <div>
                <label className="text-xs tracking-widest text-dark/50">
                  SUBJECT
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Let's work together"
                  required
                  maxLength={150}
                  className={inputClass}
                />
              </div>

              {/* Message */}
              <div>
                <label className="text-xs tracking-widest text-dark/50">
                  YOUR MESSAGE
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your idea..."
                  rows={4}
                  required
                  maxLength={5000}
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* Honeypot */}
              <input
                type="text"
                name="website"
                value={formData.website}
                onChange={handleChange}
                tabIndex="-1"
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              {/* Feedback */}
              {success && (
                <p className="flex items-center gap-2 text-sm text-green-700">
                  <CheckCircle2 size={18} />
                  {success}
                </p>
              )}

              {error && (
                <p className="text-sm text-red-600">
                  {error}
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-between bg-dark px-7 py-5 text-cream transition hover:bg-sand hover:text-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span className="text-xs tracking-[3px]">
                  {loading ? "SENDING..." : "SEND MESSAGE"}
                </span>

                {loading ? (
                  <Loader2 size={20} className="animate-spin" />
                ) : (
                  <Send
                    size={19}
                    className="transition-transform group-hover:translate-x-1"
                  />
                )}
              </button>

            </form>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-24 flex flex-col justify-between gap-4 border-t border-dark/20 pt-6 text-xs tracking-widest text-dark/40 md:flex-row">
          <p>BASED IN INDIA · AVAILABLE WORLDWIDE</p>
          <p>GOOD THINGS START WITH A CONVERSATION.</p>
        </div>

      </div>
    </section>
  );
}

export default Contact;
