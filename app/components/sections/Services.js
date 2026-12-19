import { PRICE_CURRENCY, servicesData } from "../../data/constants";
import { t } from "../../i18n";
import Section from "../common/Section";
import SectionHeader from "../common/SectionHeader";

const priceFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: PRICE_CURRENCY,
  maximumFractionDigits: 0,
});

export default function Services() {
  return (
    <Section id="services" className="py-12">
      <SectionHeader title={t("services.title")} subtitle={t("services.subtitle")} />
      <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {servicesData.map(({ id, priceFrom }) => {
          const title = t(`services.items.${id}.title`);
          return (
            <li
              key={id}
              className="flex flex-col rounded-3xl border border-gray-100 bg-white p-6 shadow-md dark:border-gray-700 dark:bg-gray-800"
            >
              <h3 className="text-xl font-bold dark:text-white">{title}</h3>
              <p className="mt-3 text-2xl font-semibold text-teal-700 dark:text-teal-400">
                {priceFrom ? t("services.from", { price: priceFormat.format(priceFrom) }) : t("services.custom")}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{t(`services.items.${id}.time`)}</p>
              <p className="mt-4 flex-1 text-gray-700 dark:text-gray-300">{t(`services.items.${id}.description`)}</p>
              <a
                href="#contact"
                aria-label={t("services.ctaFor", { service: title })}
                className="mt-6 rounded-full border border-teal-500 px-5 py-2 text-center font-medium text-teal-700 hover:bg-teal-50 dark:text-teal-400 dark:hover:bg-teal-900/30"
              >
                {t("services.cta")}
              </a>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">{t("services.note")}</p>
    </Section>
  );
}
