import Image from "next/image";

export default function SkillCard({ image, icon, title, description, subtitle, items, className = "" }) {
  return (
    <div className={`text-center shadow-md p-8 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 ${className}`}>
      {image ? (
        <Image
          src={image}
          width={80}
          height={80}
          className="mx-auto mb-6"
          alt={`${title} Icon`}
        />
      ) : (
        <div className="w-16 h-16 mx-auto mb-6 bg-teal-50 dark:bg-teal-900/40 rounded-full flex items-center justify-center">
          <span className="text-2xl">{icon}</span>
        </div>
      )}
      <h3 className="text-lg font-semibold mb-1 text-gray-900 dark:text-white">{title}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 leading-relaxed">{description}</p>
      <p className="text-xs font-semibold uppercase tracking-widest text-teal-600 dark:text-teal-400 mb-4">{subtitle}</p>
      <div className="flex flex-wrap justify-center gap-2">
        {items?.map((item) => (
          <span
            key={item}
            className="inline-block bg-teal-50 dark:bg-gray-700 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-gray-600 rounded-full px-3 py-1 text-xs font-medium"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
