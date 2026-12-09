import { useState } from "react";
import emailjs from "@emailjs/browser";
import { FaWhatsapp } from "react-icons/fa";
import {
  Mail,
  MapPin,
  Briefcase,
  MessageCircle,
} from "lucide-react";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";
import toast from "react-hot-toast";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const whatsappNumber = "254790274022";
  const emailAddress = "georgealuku460@gmail.com";

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      toast.success("Message sent successfully!");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <section id="contact" className="glass-section py-28 bg-slate-950 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          subtitle="Contact"
          title="Let's Build Something Amazing"
        />

        <div className="grid lg:grid-cols-2 gap-12 mt-16">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Get In Touch</h2>
            <p className="text-slate-300 leading-8">
              I'm always interested in discussing new software projects,
              mobile apps, websites, backend systems, Unity games, internships,
              and freelance work.
            </p>

            <div className="space-y-5">
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-4">
                  <Mail className="text-cyan-300" />
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <a
                      href={`mailto:${emailAddress}`}
                      className="text-slate-300 hover:text-cyan-300"
                    >
                      {emailAddress}
                    </a>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-4">
                  <MessageCircle className="text-green-400" />
                  <div>
                    <h3 className="font-semibold">WhatsApp</h3>
                    <a
                      href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                        "Hi George, I visited your portfolio and would like to discuss a project."
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-300 hover:text-green-400"
                    >
                      Chat with me
                    </a>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-4">
                  <MapPin className="text-cyan-300" />
                  <div>
                    <h3 className="font-semibold">Location</h3>
                    <p className="text-slate-300">Kenya</p>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-4">
                  <Briefcase className="text-cyan-300" />
                  <div>
                    <h3 className="font-semibold">Availability</h3>
                    <p className="text-green-400">Available for Freelance</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-6 sm:p-8">
            <form onSubmit={sendEmail} className="space-y-5">
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                className="glass-input w-full p-4 rounded-xl"
              />

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email Address"
                required
                className="glass-input w-full p-4 rounded-xl"
              />

              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Subject"
                required
                className="glass-input w-full p-4 rounded-xl"
              />

              <textarea
                rows={7}
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                required
                className="glass-input w-full p-4 rounded-xl resize-y"
              />

              <Button>
                {loading ? "Sending..." : "Send Message"}
              </Button>
            </form>

            <div className="mt-8">
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  "Hi George, I visited your portfolio and would like to discuss a project."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-green-600/90 hover:bg-green-500 rounded-xl py-4 transition shadow-lg shadow-green-950/30"
              >
                <FaWhatsapp size={24} />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
