import { navSections, personalInfo } from "../../data/constants";
import { t } from "../../i18n";
import SocialLinks from "../common/SocialLinks";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-10 md:px-20 lg:px-40">
        <div className="grid md:grid-cols-2 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-xl font-semibold mb-4">{t("footer.quickLinks")}</h3>
            <ul className="space-y-2">
              {navSections.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-gray-400 hover:text-teal-400 transition-colors">
                    {t(`nav.${id}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4">{t("footer.getInTouch")}</h3>
            <p className="text-gray-400 mb-4">{t("footer.tagline")}</p>
            <SocialLinks
              className="flex justify-center md:justify-start space-x-4"
              linkClassName="text-2xl text-gray-400 hover:text-teal-400 transition-colors"
            />
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            {t("footer.copyright", { year: new Date().getFullYear(), name: personalInfo.name })}
          </p>
        </div>
      </div>
    </footer>
  );
}
