import { t } from "../../i18n";

export default function AvailabilityBadge({ className = "" }) {
  return (
    <p
      className={`items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800 dark:border-teal-800 dark:bg-teal-900/40 dark:text-teal-200 ${className}`}
    >
      <span className="h-2 w-2 rounded-full bg-teal-500" aria-hidden="true" />
      {t("availability")}
    </p>
  );
}

