import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFields, contactFormUrl } from "../data/constants";
import { t } from "../i18n";
import { contactSchema } from "../lib/contactSchema";

const STATUS_VISIBLE_MS = 7000;
const emptyForm = Object.fromEntries(contactFields.map(({ name }) => [name, ""]));

/** Contact form: zod validation on the client, then a Formspree POST. `status` is { type, message }. */
export function useContactForm() {
  const [status, setStatus] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(contactSchema), defaultValues: emptyForm, mode: "onTouched" });

  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(null), STATUS_VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [status]);

  const submit = async (values) => {
    setStatus(null);
    try {
      const response = await fetch(contactFormUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      if (response.ok) {
        reset();
        setStatus({ type: "success", message: t("contact.form.success") });
      } else {
        const data = await response.json().catch(() => ({}));
        setStatus({ type: "error", message: data.errors?.[0]?.message ?? t("contact.form.error") });
      }
    } catch {
      setStatus({ type: "error", message: t("contact.form.network") });
    }
  };

  return { register, errors, isSubmitting, status, onSubmit: handleSubmit(submit) };
}
