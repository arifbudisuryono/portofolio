import { useState } from "react";
import { WHATSAPP } from "../../site";

const Form = () => {
  const [form, setForm] = useState({ name: "", subject: "", message: "" });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const send = (e) => {
    e.preventDefault();
    const text = [
      `Name: ${form.name.trim()}`,
      form.subject.trim() && `Subject: ${form.subject.trim()}`,
      `Message: ${form.message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={send} className="flex flex-col gap-5 rounded-xl bg-slate-800 p-6 md:p-8">
      <div>
        <label htmlFor="name" className="mb-1 block">Name</label>
        <input id="name" name="name" autoComplete="name" required value={form.name} onChange={update} className="field" />
      </div>
      <div>
        <label htmlFor="subject" className="mb-1 block">Subject (optional)</label>
        <input id="subject" name="subject" value={form.subject} onChange={update} className="field" />
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block">Message</label>
        <textarea id="message" name="message" rows="5" required value={form.message} onChange={update} className="field" />
      </div>
      <button type="submit" className="btn btn-solid">Send via WhatsApp</button>
      <p className="text-sm text-slate-300">This opens WhatsApp with your message filled in. You press send there.</p>
    </form>
  );
};

export default Form;
