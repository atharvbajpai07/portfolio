import { useState, type FormEvent } from "react";
import { me } from "./data";

/** No backend: the message opens in the visitor's own mail app, already filled in. */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const field = (name: string) => String(data.get(name)).trim();
    const subject = `${field("name")} via your portfolio`;
    const body = `${field("message")}\n\n${field("name")}\n${field("email")}`;
    window.location.href = `mailto:${me.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className="contact" onSubmit={submit} onChange={() => setSent(false)}>
      <label>Your name<input name="name" autoComplete="name" required /></label>
      <label>Your email<input name="email" type="email" autoComplete="email" required /></label>
      <label className="wide">Message<textarea name="message" rows={5} maxLength={1500} required placeholder="The role, the team, and how to reach you" /></label>
      <button type="submit" className="button solid">Send message</button>
      <p className="wide" role="status">
        {sent ? `Your email app should now be open with the message. Press send there. Nothing opened? Write to ${me.email}.` : "This opens your email app with the message filled in."}
      </p>
    </form>
  );
}
