import { z } from "zod";
import { t } from "../i18n";

export const MESSAGE_MAX_LENGTH = 2000;

export const contactSchema = z.object({
  name: z.string().trim().min(2, t("contact.form.errors.name")),
  email: z.string().trim().pipe(z.email(t("contact.form.errors.email"))),
  subject: z.string().trim().min(3, t("contact.form.errors.subject")),
  message: z
    .string()
    .trim()
    .min(10, t("contact.form.errors.messageMin"))
    .max(MESSAGE_MAX_LENGTH, t("contact.form.errors.messageMax", { max: MESSAGE_MAX_LENGTH })),
});
