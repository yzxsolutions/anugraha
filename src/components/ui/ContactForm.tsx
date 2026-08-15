"use client";

import { useState, FormEvent } from "react";
import { Send, CheckCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";

export default function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (formData: FormData) => {
    const newErrors: Record<string, string> = {};
    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;
    const email = formData.get("email") as string;
    const subject = formData.get("subject") as string;
    const message = formData.get("message") as string;

    if (!name?.trim()) newErrors.name = "Full name is required";
    if (!phone?.trim()) newErrors.phone = "Phone number is required";
    else if (!/^[+\d\s-]{10,15}$/.test(phone.trim()))
      newErrors.phone = "Please enter a valid phone number";
    if (!email?.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      newErrors.email = "Please enter a valid email address";
    if (!subject?.trim()) newErrors.subject = "Subject is required";
    if (!message?.trim()) newErrors.message = "Message is required";

    return newErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <FadeIn className="bg-white border border-warm-border rounded-sm p-8 md:p-12 text-center shadow-sm">
        <CheckCircle className="w-16 h-16 text-gold mx-auto mb-6" />
        <h3 className="font-display text-2xl text-maroon-dark mb-4">
          Thank You
        </h3>
        <p className="text-warm-gray leading-relaxed">
          Thank you for contacting Anugraha Textiles. Our team will get back to
          you soon.
        </p>
      </FadeIn>
    );
  }

  const inputClass =
    "w-full px-4 py-3 bg-cream border border-warm-border rounded-sm text-charcoal placeholder:text-warm-gray/60 focus:outline-none focus:ring-2 focus:ring-maroon/30 focus:border-maroon transition-all duration-300";

  return (
    <FadeIn>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-white border border-warm-border rounded-sm p-6 md:p-10 shadow-sm"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-2">
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className={inputClass}
              placeholder="Your full name"
            />
            {errors.name && (
              <p className="text-red-600 text-xs mt-1">{errors.name}</p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-charcoal mb-2">
              Phone Number *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              className={inputClass}
              placeholder="+91 XXXXX XXXXX"
            />
            {errors.phone && (
              <p className="text-red-600 text-xs mt-1">{errors.phone}</p>
            )}
          </div>

          <div className="md:col-span-2">
            <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-2">
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className={inputClass}
              placeholder="your@email.com"
            />
            {errors.email && (
              <p className="text-red-600 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          <div className="md:col-span-2">
            <label htmlFor="subject" className="block text-sm font-medium text-charcoal mb-2">
              Subject *
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              className={inputClass}
              placeholder="How can we help?"
            />
            {errors.subject && (
              <p className="text-red-600 text-xs mt-1">{errors.subject}</p>
            )}
          </div>

          <div className="md:col-span-2">
            <label htmlFor="message" className="block text-sm font-medium text-charcoal mb-2">
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              className={`${inputClass} resize-none`}
              placeholder="Your message..."
            />
            {errors.message && (
              <p className="text-red-600 text-xs mt-1">{errors.message}</p>
            )}
          </div>
        </div>

        <div className="mt-8">
          <Button type="submit" variant="primary" size="lg">
            <Send size={18} />
            Submit
          </Button>
        </div>
      </form>
    </FadeIn>
  );
}
