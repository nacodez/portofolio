import { AiFillGithub, AiFillLinkedin } from "react-icons/ai";
import { socialLinks } from "../../data/constants";

const icons = { linkedin: AiFillLinkedin, github: AiFillGithub };

/** Icon-only links to the profiles in constants. Size comes from the classes you pass. */
export default function SocialLinks({ className = "", linkClassName = "" }) {
  return (
    <div className={className}>
      {socialLinks.map(({ id, label, href }) => {
        const Icon = icons[id];
        return (
          <a
            key={id}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className={linkClassName}
          >
            <Icon />
          </a>
        );
      })}
    </div>
  );
}
