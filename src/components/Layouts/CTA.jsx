import { FaWhatsapp, FaMapMarkerAlt } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { WHATSAPP } from "../../site";

const CTAList = [
    {
        icon: <FaWhatsapp size={20}/>,
        name: "WhatsApp",
        contact: "+62 856 4242 1457",
        href: `https://wa.me/${WHATSAPP}`
    },
    {
        icon: <MdOutlineEmail size={20}/>,
        name: "Email",
        contact: "arifmaldini22@gmail.com"
    },
    {
        icon: <FaMapMarkerAlt size={20}/>,
        name: "Location",
        contact: "Sragen, Indonesia"
    }
]

const CTA = () => (
  <ul className="mt-10 flex flex-col gap-5">
    {CTAList.map((item) => (
      <li key={item.name} className="flex items-center gap-4">
        <span className="bg-panel p-4 text-primary" aria-hidden="true">
          {item.icon}
        </span>
        <div className="min-w-0">
          <p className="text-slate-400">{item.name}</p>
          {item.href ? (
            <a href={item.href} className="font-semibold underline underline-offset-4 hover:text-primary">
              {item.contact}
            </a>
          ) : (
            <p className="font-semibold break-words">{item.contact}</p>
          )}
        </div>
      </li>
    ))}
  </ul>
);

export default CTA;
