export default function SectionHeader({ title, subtitle, className = "mb-12" }) {
  return (
    <div className={`text-center ${className}`}>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{title}</h2>
      {subtitle && (
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">{subtitle}</p>
      )}
    </div>
  );
}
