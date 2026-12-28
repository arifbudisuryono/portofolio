import { FaReact, FaHtml5, FaCss3, FaLaravel, FaPhp } from "react-icons/fa";
import { SiTailwindcss, SiJavascript, SiMysql } from "react-icons/si";
import { education, experience, profile } from "../../site";

const skills = [
  { name: "Laravel", Icon: FaLaravel },
  { name: "PHP", Icon: FaPhp },
  { name: "MySQL", Icon: SiMysql },
  { name: "React", Icon: FaReact },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "Tailwind CSS", Icon: SiTailwindcss },
  { name: "HTML", Icon: FaHtml5 },
  { name: "CSS", Icon: FaCss3 },
];

const History = ({ items }) => (
  <ul className="divide-y divide-slate-700">
    {items.map((item) => (
      <li key={item.company} className="grid gap-1 py-5 first:pt-0 last:pb-0 md:grid-cols-[210px_1fr]">
        <span className="text-primary">{item.period}</span>
        <div>
          <h3 className="text-xl font-semibold">{item.role}</h3>
          <p className="text-slate-300">{item.company}</p>
          {item.note && <p className="mt-1 text-slate-400">{item.note}</p>}
        </div>
      </li>
    ))}
  </ul>
);

const Block = ({ title, children }) => (
  <section className="grid gap-6 border-t border-slate-700 py-10 lg:grid-cols-[240px_1fr]">
    <h2 className="text-2xl font-semibold">{title}</h2>
    {children}
  </section>
);

const AboutSection = () => (
  <>
    <h1 className="pt-6 text-4xl font-semibold text-primary md:text-5xl">About me</h1>
    <p className="mt-5 mb-12 max-w-2xl text-lg leading-relaxed text-slate-300">{profile.about}</p>

    <Block title="Experience">
      <History items={experience} />
    </Block>

    <Block title="Skills">
      <div>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {skills.map(({ name, Icon }) => (
            <li key={name} className="flex items-center gap-3 rounded bg-panel px-4 py-4">
              <Icon className="shrink-0 text-2xl text-primary" aria-hidden="true" />
              <span className="text-sm md:text-base">{name}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-slate-300">I also have experience with SEO and UI/UX design.</p>
      </div>
    </Block>

    <Block title="Education">
      <History items={education} />
    </Block>
  </>
);

export default AboutSection;
