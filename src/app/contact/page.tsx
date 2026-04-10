"use client";

import type { Metadata } from "next";
import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      {/* Hero */}
      <section className="pt-20 pb-12 px-4 bg-gradient-to-b from-surface to-background">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-[family-name:var(--font-playfair)] font-bold text-gradient-gold mb-4">
            Get in Touch
          </h1>
          <p className="text-silver/60 max-w-2xl mx-auto">
            Have a question about our shrimp, need care advice, or want to
            place a custom order? We would love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto">
          {submitted ? (
            <div className="bg-surface border border-gold/30 rounded-sm p-12 text-center border-glow">
              <div className="text-gold mb-4">
                <svg
                  className="w-16 h-16 mx-auto"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-[family-name:var(--font-playfair)] font-bold text-foreground mb-2">
                Message Sent
              </h2>
              <p className="text-silver/60">
                Thank you for reaching out. We will get back to you as soon as
                possible.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm text-silver/80 mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full bg-surface border border-border rounded-sm px-4 py-3 text-foreground placeholder:text-silver/30 focus:outline-none focus:border-gold/50 transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm text-silver/80 mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full bg-surface border border-border rounded-sm px-4 py-3 text-foreground placeholder:text-silver/30 focus:outline-none focus:border-gold/50 transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm text-silver/80 mb-2"
                >
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  className="w-full bg-surface border border-border rounded-sm px-4 py-3 text-foreground focus:outline-none focus:border-gold/50 transition-colors"
                >
                  <option value="general">General Inquiry</option>
                  <option value="availability">Species Availability</option>
                  <option value="order">Order Question</option>
                  <option value="care">Care Advice</option>
                  <option value="wholesale">Wholesale Inquiry</option>
                  <option value="custom">Custom Order</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm text-silver/80 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  className="w-full bg-surface border border-border rounded-sm px-4 py-3 text-foreground placeholder:text-silver/30 focus:outline-none focus:border-gold/50 transition-colors resize-none"
                  placeholder="Tell us what you're looking for..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-3 bg-gradient-to-r from-gold-dark via-gold to-gold-light text-background font-semibold rounded-sm tracking-wide hover:opacity-90 transition-opacity"
              >
                Send Message
              </button>
            </form>
          )}

          {/* Additional Info */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-foreground font-semibold mb-1">Shipping</h3>
              <p className="text-silver/60 text-sm">
                Mon - Wed shipments
                <br />
                Nationwide delivery
              </p>
            </div>
            <div>
              <h3 className="text-foreground font-semibold mb-1">Response Time</h3>
              <p className="text-silver/60 text-sm">
                Within 24 hours
                <br />
                Usually much sooner
              </p>
            </div>
            <div>
              <h3 className="text-foreground font-semibold mb-1">Social</h3>
              <p className="text-silver/60 text-sm">
                Follow us for updates
                <br />
                on new arrivals
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
