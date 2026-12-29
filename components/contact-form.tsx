"use client";

import { TextArea, TextField } from "@/components/form-field";
import { ArrowCircle } from "@/components/home/ui";
import { site } from "@/lib/site";

// Opens WhatsApp with the message filled in; nothing is stored here
export default function ContactForm() {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const text = [
      `New message for ${site.fullName}`,
      `Name: ${values.get("name")}`,
      `Email: ${values.get("email")}`,
      `Phone: ${values.get("phone") || "Not provided"}`,
      `Subject: ${values.get("subject")}`,
      `Message: ${values.get("message")}`,
    ].join("\n");
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
    form.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-5 md:grid-cols-2">
      <TextField id="contact-name" name="name" label="Your name" autoComplete="name" required className="md:col-span-2" />
      <TextField id="contact-email" name="email" type="email" label="Email" autoComplete="email" required />
      <TextField id="contact-phone" name="phone" type="tel" label="Phone (optional)" autoComplete="tel" />
      <TextField id="contact-subject" name="subject" label="Subject" placeholder="Size or colour question" required className="md:col-span-2" />
      <TextArea id="contact-message" name="message" label="Message" rows={5} required className="md:col-span-2" />
      <button type="submit" className="group flex h-[56px] items-center justify-between rounded-full bg-avera-ink pl-8 pr-2 text-sm text-white transition-colors hover:bg-black md:w-fit md:gap-8">
        Continue on WhatsApp <ArrowCircle />
      </button>
    </form>
  );
}
