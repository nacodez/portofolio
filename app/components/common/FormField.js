const controlClass =
  "w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors";
const okBorder = "border-gray-300 dark:border-gray-600";
const errorBorder = "border-red-500 dark:border-red-400";

/** A labelled input or textarea with its validation message underneath. `registration` is register(name). */
export default function FormField({ name, type, label, placeholder, error, registration, className = "" }) {
  const Control = type === "textarea" ? "textarea" : "input";
  return (
    <div className={className}>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        {label}
      </label>
      <Control
        id={name}
        type={type === "textarea" ? undefined : type}
        rows={type === "textarea" ? 6 : undefined}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`${controlClass} ${error ? errorBorder : okBorder}`}
        {...registration}
      />
      {error && (
        <p id={`${name}-error`} role="alert" className="mt-2 text-sm text-red-600 dark:text-red-400">
          {error.message}
        </p>
      )}
    </div>
  );
}
