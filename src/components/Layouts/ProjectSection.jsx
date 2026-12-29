import  { Swiper, SwiperSlide } from "swiper/react";
import { useState } from "react";
import { motion } from "framer-motion";
import { BsArrowUpRight, BsGithub, BsGlobe2 } from "react-icons/bs"
import { Tooltip } from "react-tooltip";
import { Link } from "react-router-dom";
import "swiper/css";
import ButtonSlider from "../Elements/ButtonSlider";

// colors: warna paling mencolok dari tampilan proyek, dipakai sebagai latar gambarnya
const projects = [
    // {
    //     num: "01",
    //     category: "Fullstack",
    //     title: "Project 1",
    //     description: "This Project I developed using the Laravel framework during my internship with the help of AI",
    //     stack: [
    //         {name: "Laravel 11"},
    //         {name: "Tailwind"},
    //     ],
    //     image: "../image/project2.png",
    //     live: "",
    //     github: "https://github.com/arifbudisuryono/rental_mobil",
    // },
    {
        num: "01",
        category: "Fullstack",
        title: "Point of Sale",
        description: "A point of sale and stock app for a business with more than one warehouse. It handles orders and quotations, and prints invoices, receipts and delivery notes",
        stack: [
            {name: "Laravel 12"},
            {name: "Tailwind"},
            {name: "Alpine.js"},
        ],
        image: "../image/pos-dashboard.webp",
        colors: ["#ff8a3d", "#d9480f"],
        live: "",
        github: "",
    },
    {
        num: "02",
        category: "Website & SEO",
        title: "Website Guide",
        description: "An Indonesian-language site that helps small businesses choose a domain, hosting and website tools. I run it as a side project",
        stack: [
            {name: "Content"},
            {name: "SEO"},
        ],
        image: "",
        live: "",
        github: "",
    },
    {
        num: "03",
        category: "Fullstack",
        title: "Sales System",
        description: "A sales system with a QR code for every unit. Sales staff scan it to record a deal with the buyer, time and GPS location. I developed it using Next.js with the help of AI",
        stack: [
            {name: "Next.js"},
            {name: "Prisma"},
            {name: "PostgreSQL"},
        ],
        image: "../image/sales-system.webp",
        colors: ["#14b8ae", "#005c5a"],
        live: "",
        github: "",
    },
    {
        num: "04",
        category: "Work project",
        title: "Courier Integration",
        description: "J&T Express integration inside a manufacturing company's ERP. It creates and cancels orders, checks rates, tracks parcels and shows delivery status on a dashboard. Built with the help of AI",
        stack: [
            {name: "PHP"},
            {name: "MySQL"},
            {name: "J&T API"},
        ],
        image: "../image/courier-dashboard.jpg",
        colors: ["#8b7cff", "#4434b8"],
        live: "",
        github: "",
    },
    {
        num: "05",
        category: "Work project",
        title: "Receivables Dashboard",
        description: "A dashboard for accounts receivable in the same ERP. It shows invoice aging, DSO, collection effectiveness and follow-up per person in charge, with drill-down and Excel export. Built with the help of AI",
        stack: [
            {name: "PHP"},
            {name: "MySQL"},
            {name: "DataTables"},
        ],
        image: "../image/receivables-dashboard.jpg",
        colors: ["#3f6fb5", "#1e3a5f"],
        live: "",
        github: "",
    },
    {
        num: "06",
        category: "Work project",
        title: "Fleet Monitoring",
        description: "Vehicle tracking from GPS devices, plus a warehouse TV dashboard with conveyor status and CCTV video. Built with the help of AI",
        stack: [
            {name: "PHP"},
            {name: "FMC920 GPS"},
            {name: "go2rtc"},
        ],
        image: "../image/fleet-monitoring.jpg",
        colors: ["#34c27b", "#0f6b43"],
        live: "",
        github: "",
    },
    {
        num: "07",
        category: "Fullstack",
        title: "Car Rental",
        description: "A car rental website with online booking, payment confirmation and an admin panel. I built it with CodeIgniter during college",
        stack: [
            {name: "CodeIgniter 3"},
            {name: "Bootstrap"},
        ],
        image: "../image/rental-store.webp",
        colors: ["#e8453c", "#8a1212"],
        live: "",
        github: "https://github.com/arifbudisuryono/rental_mobil",
    },
    {
        num: "08",
        category: "Frontend",
        title: "Portfolio",
        description: "My personal portfolio website, which I developed using ReactJS and TailwindCSS with the help of AI",
        stack: [
            {name: "ReactJS"},
            {name: "TailwindCSS"},
        ],
        image: "../image/porto-home.webp",
        colors: ["#00e4fc", "#0062c8"],
        live: "https://www.arifbudisuryono.my.id/",
        github: "https://github.com/arifbudisuryono/portofolio",
    },
];

const ProjectSection = () => {
    const [ project, setProject ] = useState(projects[0]);

    const handletoSlideChange = (swiper) => {
        // get curret slide index
        const curretSlideIndex = swiper.activeIndex;
        // update project state base on curret index
        setProject(projects[curretSlideIndex]);
    }
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ 
                opacity: 1, 
                transition: { delay: 2.4, duration: 0.4, ease: "easeIn"} }}
            exit={{ opacity: 0 }}
            className="min-h-[80vh] flex flex-col lg:flex-row lg:gap-[30px] lg:items-center justify-center py-12 lg:py-0"
            >
            <div className="w-full order-2 lg:order-none">
                <div className="flex flex-col gap-[20px] h-[50%]">
                    {/* project num */}
                    <div className="text-8xl leading-none font-extrabold">
                        {project.num}
                    </div>
                    {/* project title */}
                    <div className="flex flex-col gap-2">
                        <span className="text-sm uppercase tracking-widest text-primary">{project.category}</span>
                        <h2 className="text-4xl font-bold leading-tight">{project.title}</h2>
                    </div>
                    {/* project desc */}
                    <p className="text-slate-300">{project.description}</p>
                    {/* project stack */}
                    <ul className="flex flex-wrap gap-x-4">
                        {project.stack.map((item, index) => {
                            return (
                                <li key={index} className="text-xl text-primary">
                                    {item.name}
                                    {/* remove the last comma */}
                                    {index !== project.stack.length -1 && ", "}
                                </li>
                            )
                        })}
                    </ul>
                    {/* border */}
                    <div className="border border-slate-300"></div>
                    {/* button */}
                    <div className="flex gap-4 items-center">
                        {project.live && (
                            <Link to={project.live} target="_blank" rel="noopener noreferrer">
                            <div className="bg-[#272748] w-[50px] h-[50px] flex items-center justify-center rounded-full hover:text-primary delay-100" data-tooltip-id="live-tooltip">
                                < BsArrowUpRight size={25}/>
                            </div>
                            <Tooltip id="live-tooltip" place="top" delayShow={100} delayHide={100} style={{backgroundColor: "#ffff", color: "black",}}>
                                Live Project
                            </Tooltip>
                        </Link>
                        )}
                        {project.github && (
                        <Link to={project.github} target="_blank" rel="noopener noreferrer">
                            <div className="bg-[#272748] w-[50px] h-[50px] flex items-center justify-center rounded-full hover:text-primary delay-100" data-tooltip-id="github-tooltip">
                                < BsGithub size={25}/>
                            </div>
                            <Tooltip id="github-tooltip" place="top" delayShow={100} delayHide={100} style={{backgroundColor: "#ffff", color: "black"}}>
                                GitHub
                            </Tooltip>
                        </Link>
                        )}
                    </div>
                </div>
            </div>
            <div className="w-full lg:w-[50%] mb-12 lg:mb-0">
                <Swiper 
                    spaceBetween={30}
                    slidesPerView={1}
                    className="lg:h-[460px] "
                    onSlideChange={handletoSlideChange}
                    >
                    {projects.map((project, index) => {
                        return <SwiperSlide key={index}>
                            <div
                                className="h-[260px] md:h-[400px] relative flex justify-center items-center px-12 py-6 md:px-8 bg-pink-50/20"
                                style={project.colors && { background: `linear-gradient(135deg, ${project.colors[0]}, ${project.colors[1]})` }}
                            >
                            {/* image */}
                            {project.image
                                ? <img src={project.image} alt="" className="max-w-full max-h-full rounded-lg shadow-[0_18px_40px_rgba(0,0,0,0.45)]"/>
                                : <BsGlobe2 className="text-primary text-[120px]"/>}
                            </div>
                        </SwiperSlide>
                    })}
                    {/* Button SLider */}
                    <ButtonSlider contsainerStyles="flex gap-2 absolute right-0 bottom-[calc(50%_-_22px)]    lg:bottom-0 z-20 w-full justify-between lg:w-max lg:justify-none" btnStyles="bg-primary w-[40px] h-[40px] flex items-center justify-center text-hitam text-[18px] hover:bg-[#37AFE1] transition-all duration-300"/>
                </Swiper>
            </div>
        </motion.div>
    )
}

export default ProjectSection