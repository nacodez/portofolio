import Image from "next/image";
import Link from "next/link";
import { t } from "../../i18n";
import ItemList from "./ItemList";

// The three short texts every project card tells, in order.
const STORY_FIELDS = ["problem", "built", "result"];

export default function ProjectCard({ href, image, title, tags, ...story }) {
  const card = (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-lg transition duration-200 hover:-translate-y-1 hover:shadow-xl dark:bg-gray-800">
      <div className="h-64 shrink-0">
        <Image className="h-full w-full object-cover object-top" src={image} alt={title} />
      </div>
      <div className="flex-1 px-6 py-5">
        <h3 className="mb-4 text-xl font-bold dark:text-white">{title}</h3>
        <dl className="space-y-3">
          {STORY_FIELDS.map((field) => (
            <div key={field}>
              <dt className="text-xs font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-400">
                {t(`portfolio.labels.${field}`)}
              </dt>
              <dd className="text-base text-gray-700 dark:text-gray-300">{story[field]}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="px-6 pb-4 pt-2">
        <ItemList
          items={tags}
          className="mb-2 mr-2 inline-block rounded-full bg-gray-200 px-3 py-1 text-sm font-semibold text-gray-700 dark:bg-gray-600 dark:text-gray-200"
        />
      </div>
    </article>
  );

  return href ? (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="block h-full rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-500"
    >
      {card}
    </Link>
  ) : (
    card
  );
}
