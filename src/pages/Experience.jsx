import { useLayoutEffect, useRef } from "react";
import uosImg from "../../assets-images/uoss.jpg";

const experiences = [
  {
    company: "Aberdeenshire Council",
    role: "IT Application Development Analyst",
    subtitle: "Customer & Digital Services",
    date: "November 2026 – Present",
    image: "/logos/AberdeenshireCouncil.png",
    imageAlt: "Aberdeenshire Council",
    imageClass: "object-cover",
    description:
      "I work as an IT Application Development Analyst within Customer & Digital Services at Aberdeenshire Council, supporting enterprise application development, robotic process automation (RPA), and digital transformation. My responsibilities include analysing business processes, understanding existing automation workflows, and working with UiPath Studio, Orchestrator, REFramework, and enterprise system integrations to support reliable and efficient public services.",
  },

  {
    company: "NASA Open Science Data Repository (OSDR)",
    role: "Research Working Group Volunteer",
    subtitle: "Brief Neurobehavioral & Sleep Surveillance",
    date: "November 2026 – Present",
    image: "/logos/nasa-osdr.png",
    imageAlt: "OSDR artwork — Credit: NASA",
    imageClass: "object-cover",
    description:
      "I volunteer with NASA's Open Science Data Repository (OSDR) Analysis Working Groups, supporting collaborative research on neurobehavioral performance and sleep surveillance. My involvement focuses on literature review, scientific evidence evaluation, and interdisciplinary collaboration in spaceflight-related research.",
  },
  {
    company: "MNE-Python",
    role: "Open Source Contributor",
    subtitle: "Scientific Computing & Neurophysiology",
    date: "November 2026 – Present",
    image: "/logos/mne-python.svg",
    imageAlt: "MNE-Python logo",
    imageClass: "object-cover",
    imageCredit: "MNE-Python Contributors — CC BY 4.0",
    description:
      "I contribute to MNE-Python, an open-source scientific computing library for neurophysiological data analysis. My merged contributions improve signal filtering, annotation precision, event timing, data retrieval performance, and metadata preservation. I develop regression tests, investigate software defects, and collaborate with maintainers through GitHub code reviews.",
  },
  {
    mobileItalic: true,
    company: "The University of Sheffield",
    role: "Student Ambassador",
    subtitle: "Faculty of Engineering",
    date: "September 2025 – Present",
    image: uosImg,
    imageAlt: "University of Sheffield Student Ambassador",
    imageClass: "object-cover",
    description:
      "I work as a Student Ambassador at the University of Sheffield, supporting recruitment and engagement activities across Engineering and Computer Science. I represent the university at postgraduate events, deliver presentations, support prospective students exploring technical programmes, and collaborate with academic and recruitment teams. The role has strengthened my communication, public speaking, teamwork, and ability to explain technical and academic information to diverse audiences.",
  },
  {
    shortTitle: true,
    desktopItalic: true,
    company: "TiiQu",
    role: "Volunteer API Engineer",
    subtitle: "AI-powered Truth Library for Environmental Research",
    date: "April 2026 – September 2026",
    image: "/logos/TIIQU.jpg",
    imageAlt: "TiiQu",
    imageClass: "object-cover",
    description:
      "I work as a Volunteer API Engineer at TiiQu, contributing to an AI-powered Truth Library for Environmental Research by building reliable backend data engineering solutions. My work focuses on designing automated data ingestion pipelines that collect and process thousands of scientific records from multiple external APIs, while ensuring data quality through validation, transformation, deduplication, and monitoring.",
  },
  {
    shortTitle: true,
    company: "Apache Airflow",
    role: "Open Source Contributor",
    subtitle: null,
    date: "January 2026 – March 2026",
    image: "/logos/app.jpg",
    imageAlt: "Apache Airflow",
    imageClass: "object-cover",
    description:
      "I contributed to the Apache Airflow open-source project by investigating workflow orchestration issues, understanding backfill DAG versioning behaviour, and proposing improvements through GitHub discussions. This experience helped me strengthen my understanding of large-scale Python codebases, testing, debugging, and collaborative open-source engineering practices.",
  },
  {
    longTitle: true,
    company: "National Institute of Technology Calicut",
    role: "Software Engineering Intern & Team Lead",
    subtitle: "UAS Technologies",
    date: "May 2024 – July 2024",
    image: "/logos/NITCC.jpeg",
    imageAlt: "National Institute of Technology Calicut",
    imageClass: "object-cover",
    description:
      "During my internship at UAS Technologies, I worked as both a Software Engineering Intern and Team Lead, contributing to the development and maintenance of backend software systems. I collaborated with a team of developers to analyze complex technical issues, resolve integration defects across multiple services, and improve the reliability of distributed applications.",
  },
];

export default function Experience() {
  const sectionRef = useRef(null);
  const dotRef = useRef(null);
  const firstCardRef = useRef(null);
  const lastCardRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const dot = dotRef.current;
    let frame = null;
    let start;
    let end;

    const updateDot = () => {
      frame = null;
      const { top, height } = section.getBoundingClientRect();
      const distance = Math.max(height - window.innerHeight, 1);
      const progress = Math.min(Math.max(-top / distance, 0), 1);
      const y = start + progress * (end - start);
      dot.style.transform = `translate3d(-50%, ${y}px, 0)`;
    };

    const measure = () => {
      const origin = section.getBoundingClientRect().top + dot.offsetHeight / 2;
      const center = (card) => {
        const { top, height } = card.getBoundingClientRect();
        return top + height / 2 - origin;
      };
      start = center(firstCardRef.current);
      end = center(lastCardRef.current);
      if (frame === null) updateDot();
    };

    const handleScroll = () => {
      if (frame === null) frame = requestAnimationFrame(updateDot);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    observer.observe(firstCardRef.current);
    observer.observe(lastCardRef.current);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", measure);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative overflow-hidden bg-white px-4 sm:px-6 md:px-8 lg:px-6 xl:px-[45px]
        pt-[95px] sm:pt-[110px] md:pt-[125px] lg:pt-[170px]
        pb-16 sm:pb-20 md:pb-24 lg:pb-[100px]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-[26px] sm:left-[34px] md:left-[42px] lg:left-1/2
          w-[3px] md:w-1 lg:w-[5px] -translate-x-1/2 bg-black"
      >
        <div
          ref={dotRef}
          className="absolute top-0 left-1/2 size-[18px] sm:size-5 md:size-[22px] lg:size-8
            rounded-full bg-black will-change-transform"
        />
      </div>

      <div className="mx-auto max-w-[1400px] space-y-12 sm:space-y-14 md:space-y-16 lg:space-y-20">
        {experiences.map((experience, index) => {
          const cardOnRight = index % 2 === 0;
          const desktopTitle = experience.shortTitle
            ? "lg:text-[32px] xl:text-4xl lg:leading-normal"
            : experience.longTitle
              ? "lg:text-[27px] xl:text-[34px] lg:leading-tight"
              : "lg:text-[29px] xl:text-[34px] lg:leading-tight";

          return (
            <article
              key={experience.company}
              className="pl-[52px] sm:pl-[64px] md:pl-[80px] lg:pl-0
                lg:grid lg:grid-cols-2 lg:items-center lg:gap-16"
            >
              <p
                className={`mb-3 sm:mb-4 lg:mb-0 text-[12px] sm:text-[13px] md:text-[14px]
                  font-medium tracking-[-0.01em] text-gray-500 lg:text-lg xl:text-xl
                  lg:font-normal lg:tracking-normal
                  ${cardOnRight ? "lg:text-right lg:pr-16" : "lg:order-last lg:pl-16"}`}
              >
                {experience.date}
              </p>
              <div
                ref={index === 0 ? firstCardRef : index === experiences.length - 1 ? lastCardRef : null}
                className={`w-full min-w-0 lg:max-w-[515px] xl:max-w-[590px]
                  rounded-[18px] sm:rounded-[22px] md:rounded-[26px] lg:rounded-[30px]
                  border border-gray-200 bg-white p-4 sm:p-6 md:p-8 lg:p-9 xl:p-10 shadow-md lg:shadow-lg
                  ${cardOnRight ? "lg:justify-self-end" : ""}`}
              >
                <div className="flex flex-col items-start gap-4 sm:flex-row sm:gap-5 md:gap-6 lg:gap-7">
                  <div className="size-16 sm:size-[76px] md:size-[88px] lg:size-24 shrink-0 overflow-hidden
                    rounded-[16px] sm:rounded-[19px] md:rounded-[22px] lg:rounded-3xl bg-gray-100">
                    {experience.image ? (
                      <img
                        src={experience.image}
                        alt={experience.imageAlt}
                      title={experience.imageCredit || experience.imageAlt}
                        className={`size-full ${experience.imageClass}`}
                      />
                    ) : (
                      <span aria-hidden="true" className="grid size-full place-items-center font-bold tracking-tight text-black md:text-xl">
                        {experience.mark}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0 max-w-full [overflow-wrap:anywhere]">
                    <h2 className={`text-[21px] sm:text-[25px] md:text-[30px] font-bold leading-[1.12]
                      tracking-[-0.025em] lg:tracking-normal text-black ${desktopTitle}`}>
                      {experience.company}
                    </h2>
                    <p className="mt-2 text-[14px] sm:text-[15px] md:text-[17px] lg:text-lg font-semibold leading-[1.4] lg:leading-7 text-gray-700">
                      {experience.role}
                    </p>
                    {experience.subtitle && (
                      <p className={`mt-1 text-[12px] sm:text-[13px] md:text-[15px] lg:text-base leading-[1.45] lg:leading-6 text-gray-500
                        ${experience.mobileItalic ? "italic lg:not-italic" : ""}
                        ${experience.desktopItalic ? "lg:italic" : ""}`}>
                        {experience.subtitle}
                      </p>
                    )}
                  </div>
                </div>
                <p className={`mt-5 sm:mt-6 md:mt-7 text-[14px] sm:text-[15px] md:text-[16px]
                  lg:text-[15px] xl:text-[17px] leading-[1.7] md:leading-[1.75] text-gray-700 lg:text-justify
                  ${experience.shortTitle || experience.longTitle ? "lg:mt-8 lg:leading-[1.7] xl:leading-8" : ""}`}>
                  {experience.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
