"use client";

import * as React from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { company } from "@content/company";
import { contact } from "@content/contact";
import { products } from "@/lib/products";
import { cn } from "@/lib/utils";

type FieldName = "name" | "email" | "product" | "message";
type Errors = Partial<Record<FieldName, string>>;

const copy = contact.form;

/**
 * No backend is wired up. Rather than pretend to submit, the form
 * validates, then hands the visitor a prefilled mailto and says plainly
 * that nothing was transmitted — a contact form that silently discards a
 * message is a worse outcome than one that admits it is not connected.
 */
export function ContactForm() {
  const [errors, setErrors] = React.useState<Errors>({});
  const [status, setStatus] = React.useState<"idle" | "sending" | "handed-off">(
    "idle",
  );
  const formRef = React.useRef<HTMLFormElement>(null);

  function validate(data: FormData): Errors {
    const next: Errors = {};
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name) next.name = copy.errors.nameRequired;
    if (!email) {
      next.email = copy.errors.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = copy.errors.emailInvalid;
    }
    if (message.length < 10) {
      next.message = copy.errors.messageTooShort;
    }
    return next;
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const found = validate(data);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      // Move focus to the first field with a problem.
      const first = Object.keys(found)[0] as FieldName;
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");

    const subject = `${copy.mail.subjectPrefix}${
      data.get("product") || copy.mail.subjectFallback
    }`;
    const body = [
      `${copy.mail.labels.name}: ${data.get("name")}`,
      `${copy.mail.labels.email}: ${data.get("email")}`,
      `${copy.mail.labels.product}: ${
        data.get("product") || copy.mail.labels.productFallback
      }`,
      "",
      String(data.get("message")),
    ].join("\n");

    window.location.href = `mailto:${company.supportEmail}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    setStatus("handed-off");
  }

  if (status === "handed-off") {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-4 rounded-[var(--radius-panel)] border border-brand-soft bg-tint p-8"
      >
        <CheckCircle2 aria-hidden="true" className="size-7 text-brand-ink" />
        <div>
          <h3 className="text-h3">{copy.success.heading}</h3>
          <p className="measure mt-2 text-body">
            {copy.success.bodyBefore}
            <a
              href={`mailto:${company.supportEmail}`}
              className="font-semibold text-brand-ink underline underline-offset-4"
            >
              {company.supportEmail}
            </a>
            {copy.success.bodyAfter}
          </p>
        </div>
        <Button variant="secondary" onClick={() => setStatus("idle")}>
          {copy.success.back}
        </Button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col gap-6"
    >
      <Field
        name="name"
        label={copy.fields.name.label}
        error={errors.name}
        autoComplete="name"
      />
      <Field
        name="email"
        type="email"
        label={copy.fields.email.label}
        hint={copy.fields.email.hint}
        error={errors.email}
        autoComplete="email"
      />

      <div>
        <Label htmlFor="product">
          {copy.fields.product.label}{" "}
          <span>{copy.fields.product.optionalSuffix}</span>
        </Label>
        <select
          id="product"
          name="product"
          className="mt-2 h-11 w-full rounded-full border border-line bg-canvas px-4 text-[0.9375rem] text-ink transition-colors hover:border-line-strong"
          defaultValue=""
        >
          <option value="">{copy.fields.product.emptyOption}</option>
          {products.map((product) => (
            <option key={product.id} value={product.shortName}>
              {product.shortName}
            </option>
          ))}
        </select>
      </div>

      <div>
        <Label htmlFor="message">{copy.fields.message.label}</Label>
        <p id="message-hint" className="mt-1 text-sm text-muted">
          {copy.fields.message.hint}
        </p>
        <Textarea
          id="message"
          name="message"
          rows={6}
          className="mt-2"
          aria-describedby={
            errors.message ? "message-hint message-error" : "message-hint"
          }
          aria-invalid={errors.message ? true : undefined}
        />
        {errors.message ? (
          <p id="message-error" role="alert" className="mt-2 text-sm text-flag">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" disabled={status === "sending"}>
          {status === "sending" ? (
            <>
              <Loader2 aria-hidden="true" className="animate-spin" />
              {copy.submitting}
            </>
          ) : (
            copy.submit
          )}
        </Button>
        <p className="text-sm text-muted">{copy.submitNote}</p>
      </div>
    </form>
  );
}

function Field({
  name,
  label,
  hint,
  error,
  type = "text",
  autoComplete,
}: {
  name: FieldName;
  label: string;
  hint?: string;
  error?: string;
  type?: string;
  autoComplete?: string;
}) {
  const hintId = hint ? `${name}-hint` : undefined;
  const errorId = error ? `${name}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      {hint ? (
        <p id={hintId} className="mt-1 text-sm text-muted">
          {hint}
        </p>
      ) : null}
      <Input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
        className={cn("mt-2", error && "border-flag")}
      />
      {error ? (
        <p id={errorId} role="alert" className="mt-2 text-sm text-flag">
          {error}
        </p>
      ) : null}
    </div>
  );
}
