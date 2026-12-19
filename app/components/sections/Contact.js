"use client";

import { contactFields, personalInfo, socialLinks } from "../../data/constants";
import { useContactForm } from "../../hooks/useContactForm";
import { t } from "../../i18n";
import FormField from "../common/FormField";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";

const statusClass = {
  success:
    "bg-green-100 dark:bg-green-900 border-green-400 dark:border-green-600 text-green-700 dark:text-green-300",
  error: "bg-red-100 dark:bg-red-900 border-red-400 dark:border-red-600 text-red-700 dark:text-red-300",
};
const linkedin = socialLinks.find(({ id }) => id === "linkedin");

export default function Contact() {
  const { register, errors, isSubmitting, status, onSubmit } = useContactForm();

  return (
    <Section id="contact" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-0 md:px-8">
        <SectionHeader title={t("contact.title")} subtitle={t("contact.subtitle")} />

        <div className="mb-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={`mailto:${personalInfo.email}`}
            className="rounded-full bg-teal-600 px-6 py-3 font-medium text-white hover:bg-teal-700"
          >
            {personalInfo.email}
          </a>
          <a
            href={linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-gray-300 px-6 py-3 font-medium text-gray-800 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-100 dark:hover:bg-gray-700"
          >
            {t("contact.linkedin")}
          </a>
        </div>
        <p className="mb-8 text-center text-sm text-gray-500 dark:text-gray-400">{t("contact.timezone")}</p>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 sm:p-8">
          {status && (
            <div role="status" className={`mb-6 p-4 rounded-lg border ${statusClass[status.type]}`}>
              {status.message}
            </div>
          )}

          <form onSubmit={onSubmit} noValidate className="grid md:grid-cols-2 gap-6">
            {contactFields.map(({ name, type, half }) => (
              <FormField
                key={name}
                name={name}
                type={type}
                label={t(`contact.form.${name}.label`)}
                placeholder={t(`contact.form.${name}.placeholder`)}
                error={errors[name]}
                registration={register(name)}
                className={half ? "" : "md:col-span-2"}
              />
            ))}
            <div className="md:col-span-2 text-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto inline-flex justify-center items-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-gradient-to-r from-teal-700 to-cyan-700 hover:from-teal-800 hover:to-cyan-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
              >
                {isSubmitting ? t("contact.form.sending") : t("contact.form.submit")}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Section>
  );
}
