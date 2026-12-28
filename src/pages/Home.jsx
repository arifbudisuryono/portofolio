import { Link } from "react-router-dom";
import { IoDocumentTextOutline } from "react-icons/io5";
import { FaGithub, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import Page from "../components/Layouts/Page";
import { profile } from "../site";

const socials = [
  { name: "GitHub", href: profile.github, Icon: FaGithub },
  { name: "LinkedIn", href: profile.linkedin, Icon: FaLinkedinIn },
  { name: "Instagram", href: profile.instagram, Icon: FaInstagram },
];

const Home = () => (
  <Page className="flex flex-col items-center gap-8 md:min-h-[80vh] lg:flex-row lg:justify-between">
    <div className="order-2 max-w-xl text-center lg:order-1 lg:text-left">
      <h1 className="font-semibold">
        <span className="block text-2xl md:text-4xl">Hello, I'm</span>{" "}
        <span className="block text-[2.1rem] leading-tight text-primary md:text-5xl lg:text-[52px]">
          {profile.name}
        </span>
      </h1>
      <p className="mt-2 text-xl font-semibold lg:text-2xl">{profile.role}</p>
      <p className="mt-5 leading-relaxed text-slate-300 lg:text-lg">{profile.intro}</p>

      <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
        <Link to="/project" className="btn btn-solid">
          See projects
        </Link>
        <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
          <IoDocumentTextOutline size={20} aria-hidden="true" />
          View CV
        </a>
      </div>

      <ul className="mt-8 flex justify-center gap-4 lg:justify-start">
        {socials.map(({ name, href, Icon }) => (
          <li key={name}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="flex size-11 items-center justify-center rounded-full bg-panel text-primary transition-colors duration-200 hover:bg-primary hover:text-hitam"
            >
              <Icon size={20} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>

    <div className="relative order-1 flex size-[250px] shrink-0 items-center justify-center md:size-[420px] lg:order-2">
      <img
        src="/image/hero.webp"
        alt="Portrait of Arif Budi Suryono"
        width="720"
        height="720"
        fetchPriority="high"
        className="w-[84%] [mask-image:linear-gradient(to_bottom,black_55%,transparent_96%)]"
      />
      <svg className="ring-spin absolute inset-0" viewBox="0 0 500 500" fill="none" aria-hidden="true">
        <circle
          cx="250"
          cy="250"
          r="246"
          stroke="#0ef"
          strokeWidth="4"
          strokeLinecap="round"
          pathLength="360"
          strokeDasharray="26 22 5 19"
        />
      </svg>
    </div>
  </Page>
);

export default Home;
