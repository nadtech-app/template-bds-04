"use client";

import { Globe, MessageCircle, X } from "lucide-react";
import Image from "next/image";
import { type SubmitEvent, useId, useRef, useState } from "react";
import "./contact.css";

type ContactDetails = {
  email: string;
  phone: string;
  zalo: string;
  facebook: string;
  messenger: string;
  map: string;
  website: string;
  credit: string;
};

type FormContent = {
  title: string;
  description: string;
  prompt: string;
  name: string;
  phone: string;
  email: string;
  rooms: string;
  floors: string;
  roomOptions: string[];
  floorOptions: string[];
  submit: string;
  background: string;
};

type LegalContent = { title: string; paragraphs: string[] };

type FooterContent = {
  background: string;
  logo: string;
  partnerLogo: string;
  location: string;
  email: string;
  phone: string;
  connect: string;
  copyright: string;
  legal: LegalContent[];
};

export function Contact({ form, contact }: { form: FormContent; contact: ContactDetails }) {
  const [draft, setDraft] = useState("");
  const headingId = useId();

  function composeEmail(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const fields = [
      [form.name.replace(/\*$/, ""), "name"],
      [form.phone.replace(/\*$/, ""), "phone"],
      [form.email, "email"],
      [form.rooms, "rooms"],
      [form.floors, "floors"],
    ];
    const body = fields
      .map(([label, name]) => [label, String(values.get(name) ?? "").trim()])
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${value}`)
      .join("\r\n");
    const subject = "Đăng ký tư vấn The Upper East Saigon";
    const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft(mailto);
    window.location.assign(mailto);
  }

  return (
    <section className="upper-contact" id="contact" aria-labelledby={headingId}>
      <Image src={form.background} alt="" fill unoptimized sizes="100vw" className="upper-contact-backdrop" />
      <div className="upper-contact-card">
        <h2 id={headingId}>{form.title}</h2>
        <p className="upper-contact-description">{form.description}</p>
        <form
          className="upper-contact-fields"
          action={`mailto:${contact.email}`}
          method="post"
          encType="text/plain"
          onSubmit={composeEmail}
          onChange={() => setDraft("")}
        >
          <input name="name" className="upper-contact-full" aria-label={form.name} placeholder={form.name} autoComplete="name" maxLength={150} required />
          <input name="phone" type="tel" aria-label={form.phone} placeholder={form.phone} autoComplete="tel" maxLength={40} required />
          <input name="email" type="email" aria-label={form.email} placeholder={form.email} autoComplete="email" maxLength={250} />
          <p className="upper-contact-full upper-contact-prompt">{form.prompt}</p>
          <ContactSelect name="rooms" label={form.rooms} options={form.roomOptions} />
          <ContactSelect name="floors" label={form.floors} options={form.floorOptions} />
          <button type="submit" className="upper-contact-submit upper-contact-full">
            {form.submit}
          </button>
          {draft && (
            <p role="status" className="upper-contact-full upper-contact-feedback">
              Hãy xác nhận gửi trong ứng dụng email. <a href={draft}>Mở lại email soạn sẵn</a>
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function ContactSelect({ name, label, options }: { name: string; label: string; options: string[] }) {
  return (
    <label className="upper-contact-select">
      <span className="sr-only">{label}</span>
      <select name={name}>
        {options.map(option => <option key={option}>{option}</option>)}
      </select>

    </label>
  );
}

export function Footer({ footer, contact }: { footer: FooterContent; contact: ContactDetails }) {
  return (
    <footer id="footer" className="upper-footer">
      <Image src={footer.background} alt="" fill unoptimized sizes="100vw" className="upper-contact-backdrop" />
      <div className="upper-footer-inner">
        <Image src={footer.logo} alt="The Upper East Saigon" width={323} height={170} unoptimized className="upper-footer-logo" />
        <div className="upper-footer-info">
          <div className="upper-footer-item">
            <span>{footer.location}</span>
            <a href={contact.map} target="_blank" rel="noopener noreferrer">Google Maps</a>
          </div>
          <div className="upper-footer-links">
            <div className="upper-footer-item">
              <span>{footer.email}</span>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </div>
            <div className="upper-footer-item">
              <span>{footer.phone}</span>
              <a href={`tel:${contact.phone}`}>{contact.phone}</a>
            </div>
            <div className="upper-footer-item">
              <span>{footer.connect}</span>
              <div className="upper-footer-social">
                <a href={contact.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><span aria-hidden>f</span></a>
                <a href={contact.messenger} target="_blank" rel="noopener noreferrer" aria-label="Messenger"><MessageCircle size={17} aria-hidden /></a>
                <a href={contact.website} target="_blank" rel="noopener noreferrer" aria-label="NAD Technologies"><Globe size={17} aria-hidden /></a>
                <a href={contact.zalo} target="_blank" rel="noopener noreferrer">Zalo</a>
              </div>
            </div>
          </div>
          <Image src={footer.partnerLogo} alt="Bách Lộc" width={388} height={57} unoptimized className="upper-footer-partner" />
          <div className="upper-footer-bottom">
            <p>{footer.copyright}</p>
            <div className="upper-footer-policies">
              {footer.legal.map(policy => <Policy key={policy.title} policy={policy} />)}
            </div>
          </div>
        </div>
        <p className="upper-footer-credit"><a href={contact.website} target="_blank" rel="noopener noreferrer">{contact.credit}</a> {" · "}<a href="https://maps.app.goo.gl/nGjwQy53cUoebNkU9">Google Maps</a></p>
      </div>
    </footer>
  );
}

function Policy({ policy }: { policy: LegalContent }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const headingId = useId();

  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>{policy.title}</button>
      <dialog
        className="upper-footer-policy"
        ref={dialog}
        aria-labelledby={headingId}
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="upper-footer-policy-panel">
          <form method="dialog">
            <button type="submit" className="upper-footer-policy-close" aria-label="Đóng">
              <X size={24} aria-hidden />
            </button>
          </form>
          <h2 id={headingId}>{policy.title}</h2>
          <div className="upper-footer-policy-content" tabIndex={0}>
            {policy.paragraphs.map((paragraph, index) => {
              if (paragraph.startsWith("• ")) {
                return (
                  <ul key={index}>
                    {paragraph.split("\n").map(item => <li key={item}>{item.replace(/^• /, "")}</li>)}
                  </ul>
                );
              }

              return <p key={index}>{paragraph}</p>;
            })}
          </div>
        </div>
      </dialog>
    </>
  );
}
