import { useState } from "react";

import SectionHeading from "../components/SectionHeading.jsx";
import { profile } from "../config/portfolio";
import { portfolioApi } from "../services/api";

const initial = { name: "", email: "", subject: "", message: "" };

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name (at least 2 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Please enter a valid email address.";
  if (values.subject.trim().length < 3) errors.subject = "Please enter a subject (at least 3 characters).";
  if (values.message.trim().length < 10) errors.message = "Please write a message of at least 10 characters.";
  return errors;
}

export default function Contact() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [serverMessage, setServerMessage] = useState("");

  const set = (field) => (e) => setValues((v) => ({ ...v, [field]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus("sending");
    setServerMessage("");
    try {
      const res = await portfolioApi.sendContact(values);
      setStatus("success");
      setServerMessage(res.detail || "Message sent. Thank you!");
      setValues(initial);
    } catch (err) {
      setStatus("error");
      setServerMessage(err.message || "Could not send the message. Please try again later.");
    }
  }

  return (
    <section><div className="container">
      <SectionHeading title="Contact" subtitle="Send a message — it is saved in the site database and shown only to the site owner in Django Admin. No email service is needed." />
      {profile.email ? <p style={{ marginBottom: 16 }}>Email: <a href={`mailto:${profile.email}`}>{profile.email}</a></p> : null}
      {status === "success" && <div className="alert alert-success" role="status">{serverMessage}</div>}
      {status === "error" && <div className="alert alert-error" role="alert">{serverMessage}</div>}
      <form className="form" onSubmit={onSubmit} noValidate>
        <label>Name<input value={values.name} onChange={set("name")} placeholder="Your name" autoComplete="name" />{errors.name && <span className="field-error">{errors.name}</span>}</label>
        <label>Email<input type="email" value={values.email} onChange={set("email")} placeholder="you@example.com" autoComplete="email" />{errors.email && <span className="field-error">{errors.email}</span>}</label>
        <label>Subject<input value={values.subject} onChange={set("subject")} placeholder="Subject" />{errors.subject && <span className="field-error">{errors.subject}</span>}</label>
        <label>Message<textarea rows={6} value={values.message} onChange={set("message")} placeholder="Hi Sandeep, …" />{errors.message && <span className="field-error">{errors.message}</span>}</label>
        <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send Message"}
        </button>
      </form>
    </div></section>
  );
}
