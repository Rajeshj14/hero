"use client";

import { FormEvent, useState } from "react";

const ArrowUpRight = () => <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5"><path d="M4 16 16 4M7 4h9v9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;

export default function Home() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    setSubmitting(true);
    setFormError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: values.get("name"), email: values.get("email"), project: values.get("project") }),
      });
      if (!response.ok) throw new Error("Enquiry failed");
      form.reset();
      setSubmitted(true);
    } catch {
      setFormError("We could not send your enquiry right now. Please try again.");
    } finally { setSubmitting(false); }
  }

  return <main className="min-h-screen overflow-hidden bg-[#f5f4ef] text-[#1b1d1c]"><div className="mx-auto max-w-[1440px] px-5 py-5 sm:px-8 lg:px-12">
    <nav className="flex items-center justify-between rounded-full border border-black/10 bg-white/70 px-5 py-3 backdrop-blur sm:px-6"><a href="#top" className="flex items-center gap-2.5" aria-label="Northstar home"><span className="grid h-8 w-8 place-items-center rounded-full bg-[#e95431] text-sm font-black text-white">N</span><span className="text-sm font-bold tracking-[-0.03em]">NORTHSTAR</span></a><a href="#contact" className="group flex items-center gap-2 text-sm font-semibold">Let&apos;s talk <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"><ArrowUpRight /></span></a></nav>
    <section id="top" className="grid min-h-[calc(100vh-100px)] items-center gap-12 py-16 lg:grid-cols-[1.1fr_.9fr] lg:gap-20 lg:py-20"><div className="relative"><div className="absolute -left-16 top-2 -z-0 h-52 w-52 rounded-full bg-[#f4c57a] blur-3xl opacity-50" /><p className="relative mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#e95431]"><span className="h-px w-9 bg-[#e95431]" />Creative growth studio</p><h1 className="relative max-w-3xl font-serif text-[clamp(3.4rem,8vw,7.2rem)] leading-[0.88] tracking-[-0.065em]">Make your next move <em className="font-serif font-normal text-[#e95431]">matter.</em></h1><p className="relative mt-8 max-w-xl text-lg leading-8 text-[#5d625e] sm:text-xl">We turn ambitious ideas into brands people remember, products people use, and growth that compounds.</p><div className="relative mt-10 flex flex-wrap items-center gap-5"><a href="#contact" className="inline-flex items-center gap-3 rounded-full bg-[#1b1d1c] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#e95431]">Start a project <ArrowUpRight /></a><span className="text-sm text-[#727772]">Strategy · Brand · Digital</span></div><div className="relative mt-16 flex items-center gap-4 border-t border-black/10 pt-7"><div className="flex -space-x-3" aria-label="Our client partners">{["#e7aa76", "#778f8a", "#d6674c", "#a0aa7a"].map((color, index) => <span key={color} style={{ backgroundColor: color }} className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#f5f4ef] text-[10px] font-bold text-white">{index + 1}</span>)}</div><p className="text-sm leading-5 text-[#606560]"><strong className="text-[#1b1d1c]">40+ teams</strong> have found their next gear with us.</p></div></div>
      <div id="contact" className="relative rounded-[2rem] bg-[#1b1d1c] p-6 text-white shadow-2xl shadow-black/15 sm:p-9"><div className="absolute right-0 top-0 h-32 w-32 rounded-bl-[6rem] rounded-tr-[2rem] bg-[#e95431]" /><p className="relative text-xs font-bold uppercase tracking-[0.16em] text-[#f4c57a]">Your next chapter</p><h2 className="relative mt-3 max-w-sm font-serif text-4xl leading-[0.98] tracking-[-0.045em] sm:text-5xl">Tell us what you&apos;re building.</h2>{submitted ? <div className="mt-9 rounded-2xl bg-white/10 p-7"><p className="text-2xl font-semibold">Thank you — we&apos;re on it.</p><p className="mt-3 leading-7 text-white/70">Your note is in. Our team will be in touch within two working days.</p><button onClick={() => setSubmitted(false)} className="mt-6 text-sm font-bold text-[#f4c57a] underline underline-offset-4">Send another message</button></div> : <form onSubmit={handleSubmit} className="relative mt-8 grid gap-5"><label className="grid gap-2 text-sm font-medium">Your name<input required name="name" placeholder="How should we call you?" className="w-full border-b border-white/25 bg-transparent px-0 py-3 text-base font-normal outline-none placeholder:text-white/40 focus:border-[#f4c57a]" /></label><label className="grid gap-2 text-sm font-medium">Work email<input required type="email" name="email" placeholder="you@company.com" className="w-full border-b border-white/25 bg-transparent px-0 py-3 text-base font-normal outline-none placeholder:text-white/40 focus:border-[#f4c57a]" /></label><label className="grid gap-2 text-sm font-medium">What can we help with?<select required defaultValue="" name="project" className="w-full border-b border-white/25 bg-[#1b1d1c] px-0 py-3 text-base font-normal text-white outline-none focus:border-[#f4c57a]"><option value="" disabled>Select a focus area</option><option>Brand strategy & identity</option><option>Website & digital product</option><option>Growth & campaign</option><option>Something else</option></select></label>{formError && <p role="alert" className="text-sm text-[#ffb49f]">{formError}</p>}<button disabled={submitting} type="submit" className="mt-3 flex items-center justify-between rounded-full bg-[#f4c57a] px-6 py-4 text-sm font-bold text-[#1b1d1c] transition hover:bg-white disabled:cursor-wait disabled:opacity-70">{submitting ? "Sending…" : "Send enquiry"} <ArrowUpRight /></button></form>}<p className="relative mt-6 text-xs leading-5 text-white/45">By submitting, you agree to hear from our team about your enquiry. No spam, ever.</p></div>
    </section></div></main>;
}
