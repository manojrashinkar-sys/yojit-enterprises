"use client";

import { useId, useRef, useState } from "react";
import { AlertCircle, Mail, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { productCategories } from "@/config/site";
import {
  enquiryMailtoHref,
  enquiryWhatsAppHref,
  type EnquiryDetails,
} from "@/lib/contact-links";
import { cn } from "@/lib/utils";

/**
 * Frontend-only enquiry form.
 *
 * There is no backend and no API route. On submit the form:
 *   1. validates every field in the browser,
 *   2. builds a clean, human-readable message,
 *   3. opens WhatsApp via a wa.me deep link with the message pre-filled,
 *   4. offers a `mailto:` fallback for visitors who prefer email.
 *
 * Nothing the visitor types is stored, transmitted to this site, or sent to any
 * analytics service. The values only ever reach the messaging app the visitor
 * chooses to open.
 *
 * Accessibility: every field has a real `<label>`; invalid fields get
 * `aria-invalid` plus `aria-describedby` pointing at their own error message, so
 * screen readers announce the specific problem; the error summary is a live
 * region; and focus moves to the first invalid field on a failed submit.
 */

type FieldName = keyof EnquiryDetails;

const AUTOMATION_OPTIONS = [
  "Manual",
  "Semi-automatic",
  "Fully automatic (PLC / HMI)",
  "Not decided yet",
] as const;

const EMPTY: EnquiryDetails = {
  name: "",
  company: "",
  phone: "",
  email: "",
  location: "",
  product: "",
  capacity: "",
  automation: "",
  message: "",
};

/** Fields that must be filled in before the message can be sent. */
const REQUIRED: FieldName[] = ["name", "phone", "product", "message"];

const LABELS: Record<FieldName, string> = {
  name: "Name",
  company: "Company",
  phone: "Phone number",
  email: "Email",
  location: "City / Country",
  product: "Product requirement",
  capacity: "Required capacity",
  automation: "Automation preference",
  message: "Message",
};

function validate(values: EnquiryDetails): Partial<Record<FieldName, string>> {
  const errors: Partial<Record<FieldName, string>> = {};

  for (const field of REQUIRED) {
    if (values[field].trim() === "") {
      errors[field] = `${LABELS[field]} is required.`;
    }
  }

  if (values.name.trim() !== "" && values.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }

  // Accepts national and international formats: 8–15 digits, optional +,
  // spaces, hyphens and brackets.
  if (values.phone.trim() !== "") {
    const digits = values.phone.replace(/\D/g, "");
    if (digits.length < 8 || digits.length > 15) {
      errors.phone = "Please enter a valid phone number with country or area code.";
    }
  }

  // Email is optional, but must be plausible if given.
  if (values.email.trim() !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address, or leave this field empty.";
  }

  if (values.message.trim() !== "" && values.message.trim().length < 10) {
    errors.message = "Please add a little more detail about your requirement.";
  }

  return errors;
}

export function ContactForm() {
  const formId = useId();
  const [values, setValues] = useState<EnquiryDetails>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const fieldId = (name: FieldName) => `${formId}-${name}`;
  const errorId = (name: FieldName) => `${formId}-${name}-error`;

  const update = (name: FieldName, value: string) => {
    setValues((previous) => ({ ...previous, [name]: value }));
    // Clear a field's error as soon as the visitor starts fixing it.
    if (errors[name]) {
      setErrors((previous) => {
        const next = { ...previous };
        delete next[name];
        return next;
      });
    }
  };

  /** Validates, then hands the message to WhatsApp or the email client. */
  const submit = (channel: "whatsapp" | "email") => {
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setSubmitted(true);

    const firstInvalid = (Object.keys(nextErrors) as FieldName[])[0];
    if (firstInvalid) {
      formRef.current
        ?.querySelector<HTMLElement>(`#${CSS.escape(fieldId(firstInvalid))}`)
        ?.focus();
      return;
    }

    const href =
      channel === "whatsapp" ? enquiryWhatsAppHref(values) : enquiryMailtoHref(values);

    if (channel === "whatsapp") {
      window.open(href, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = href;
    }
  };

  const errorCount = Object.keys(errors).length;

  const inputClasses = (name: FieldName) =>
    cn(
      "w-full rounded-md border bg-white px-3.5 py-2.5 text-[0.95rem] text-navy-900",
      "placeholder:text-steel-400 transition-colors",
      "min-h-11",
      errors[name]
        ? "border-red-500 focus:border-red-600"
        : "border-steel-300 hover:border-steel-400 focus:border-royal-600",
    );

  const labelClasses = "mb-1.5 block text-sm font-semibold text-navy-900";

  /**
   * Error paragraph for a field, linked to it via `aria-describedby`.
   * A plain render helper rather than a nested component, so React is not asked
   * to reconcile a freshly-created component type on every keystroke.
   */
  const fieldError = (name: FieldName) =>
    errors[name] ? (
      <p id={errorId(name)} className="mt-1.5 flex items-start gap-1.5 text-xs text-red-600">
        <AlertCircle className="mt-px size-3.5 shrink-0" aria-hidden="true" />
        {errors[name]}
      </p>
    ) : null;

  const describedBy = (name: FieldName) => (errors[name] ? errorId(name) : undefined);

  return (
    <form
      ref={formRef}
      // No action/method: submission is handled entirely in the browser.
      onSubmit={(event) => {
        event.preventDefault();
        submit("whatsapp");
      }}
      noValidate
      className="rounded-lg border border-steel-200 bg-white p-6 sm:p-8"
    >
      <h2 className="font-heading text-xl text-navy-900 sm:text-2xl">
        Send Your Requirement
      </h2>
      <p className="mt-2.5 text-sm leading-relaxed text-steel-600">
        Fill in the details below. The form opens WhatsApp with your enquiry already
        written out, so you can review it before sending. An email option is available
        too. Fields marked with an asterisk are required.
      </p>

      {/* Error summary — announced when validation fails. */}
      <div aria-live="polite" aria-atomic="true">
        {submitted && errorCount > 0 ? (
          <div className="mt-6 flex gap-3 rounded-md border border-red-200 bg-red-50 p-4">
            <AlertCircle className="mt-0.5 size-4.5 shrink-0 text-red-600" aria-hidden="true" />
            <p className="text-sm text-red-700">
              {errorCount === 1
                ? "Please correct the highlighted field before sending."
                : `Please correct the ${errorCount} highlighted fields before sending.`}
            </p>
          </div>
        ) : null}
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        {/* Name */}
        <div>
          <label htmlFor={fieldId("name")} className={labelClasses}>
            Name <span className="text-red-600">*</span>
          </label>
          <input
            id={fieldId("name")}
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("name")}
            className={inputClasses("name")}
            placeholder="Your full name"
          />
          {fieldError("name")}
        </div>

        {/* Company */}
        <div>
          <label htmlFor={fieldId("company")} className={labelClasses}>
            Company
          </label>
          <input
            id={fieldId("company")}
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(event) => update("company", event.target.value)}
            className={inputClasses("company")}
            placeholder="Company or dairy name"
          />
        </div>

        {/* Phone */}
        <div>
          <label htmlFor={fieldId("phone")} className={labelClasses}>
            Phone number <span className="text-red-600">*</span>
          </label>
          <input
            id={fieldId("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describedBy("phone")}
            className={inputClasses("phone")}
            placeholder="+91 98765 43210"
          />
          {fieldError("phone")}
        </div>

        {/* Email */}
        <div>
          <label htmlFor={fieldId("email")} className={labelClasses}>
            Email
          </label>
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email")}
            className={inputClasses("email")}
            placeholder="you@company.com"
          />
          {fieldError("email")}
        </div>

        {/* Location */}
        <div>
          <label htmlFor={fieldId("location")} className={labelClasses}>
            City / Country
          </label>
          <input
            id={fieldId("location")}
            name="location"
            type="text"
            autoComplete="address-level2"
            value={values.location}
            onChange={(event) => update("location", event.target.value)}
            className={inputClasses("location")}
            placeholder="Nashik, India"
          />
        </div>

        {/* Product requirement */}
        <div>
          <label htmlFor={fieldId("product")} className={labelClasses}>
            Product requirement <span className="text-red-600">*</span>
          </label>
          <select
            id={fieldId("product")}
            name="product"
            value={values.product}
            onChange={(event) => update("product", event.target.value)}
            aria-invalid={errors.product ? true : undefined}
            aria-describedby={describedBy("product")}
            className={inputClasses("product")}
          >
            <option value="">Select a product category</option>
            {productCategories.map((category) => (
              <option key={category.slug} value={category.name}>
                {category.name}
              </option>
            ))}
            <option value="Complete turnkey dairy plant">
              Complete turnkey dairy plant
            </option>
            <option value="Other / not listed">Other / not listed</option>
          </select>
          {fieldError("product")}
        </div>

        {/* Capacity */}
        <div>
          <label htmlFor={fieldId("capacity")} className={labelClasses}>
            Required capacity
          </label>
          <input
            id={fieldId("capacity")}
            name="capacity"
            type="text"
            value={values.capacity}
            onChange={(event) => update("capacity", event.target.value)}
            className={inputClasses("capacity")}
            placeholder="e.g. 5,000 LPH or 10 KLPD"
          />
        </div>

        {/* Automation */}
        <div>
          <label htmlFor={fieldId("automation")} className={labelClasses}>
            Automation preference
          </label>
          <select
            id={fieldId("automation")}
            name="automation"
            value={values.automation}
            onChange={(event) => update("automation", event.target.value)}
            className={inputClasses("automation")}
          >
            <option value="">Select a preference</option>
            {AUTOMATION_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <label htmlFor={fieldId("message")} className={labelClasses}>
            Message <span className="text-red-600">*</span>
          </label>
          <textarea
            id={fieldId("message")}
            name="message"
            rows={5}
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={describedBy("message")}
            className={cn(inputClasses("message"), "resize-y")}
            placeholder="Describe your requirement — product type, throughput, available utilities, site location and timeline."
          />
          {fieldError("message")}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <Button type="submit" variant="whatsapp" size="lg" className="sm:flex-1">
          <MessageCircle className="size-4.5" aria-hidden="true" />
          Send via WhatsApp
        </Button>

        <Button
          type="button"
          variant="secondary"
          size="lg"
          onClick={() => submit("email")}
          className="sm:flex-1"
        >
          <Mail className="size-4.5" aria-hidden="true" />
          Send via Email
        </Button>
      </div>

      <p className="mt-5 text-xs leading-relaxed text-steel-500">
        This form does not submit to a server. Your details are used only to compose the
        message in WhatsApp or your email client, and are not stored on this website or
        sent to any analytics service.
      </p>
    </form>
  );
}
