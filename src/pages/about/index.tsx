import React, { useEffect, useState } from "react";
import { Seo, personSchema } from "../../components/Seo";
import {
  dataabout as fallbackAbout,
  worktimeline as fallbackTimeline,
  skills as fallbackSkills,
  services as fallbackServices,
} from "../../content_option";
import { getAboutPage } from "../../utils/payloadApi";
import type { TimelineEntry, Skill, Service } from "../../types";

export const About = () => {
  const [dataabout, setDataAbout] = useState<{
    title: string;
    aboutme: string;
  }>(fallbackAbout);
  const [worktimeline, setWorkTimeline] = useState<TimelineEntry[]>(fallbackTimeline);
  const [skills, setSkills] = useState<Skill[]>(fallbackSkills);
  const [services, setServices] = useState<Service[]>(fallbackServices);

  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        const aboutData = await getAboutPage();

        setDataAbout({
          title: aboutData.title,
          aboutme: aboutData.aboutme,
        });
        setWorkTimeline(aboutData.timeline || []);
        setSkills(aboutData.skills || []);
        setServices(aboutData.services || []);
      } catch { /* fallback data pre-populated */ }
    };

    fetchAboutData();
  }, []);

  return (
    <>
      <div className="min-h-screen bg-base-100">
        <div className="page-shell page-about">
          <Seo title="About" path="/about" type="profile" description="About Emmanuel Umukoro, a designer and creative technologist in Georgetown, Ontario, and founder of Oculair Media." schema={[personSchema]} />

          <div className="animate-[fadeIn_0.3s_ease_forwards]">
            <div className="about-hero">
              <div className="about-hero-text">
                <h1>About</h1>
                <p className="about-lede">{dataabout.aboutme}</p>
                <p className="about-sub">I run Oculair Media from Georgetown, Ontario.</p>
              </div>
              <figure className="about-portrait">
                <img src="https://oculair.b-cdn.net/pages%252Fabout-us%252Fclean-2.jpg" alt="Emmanuel Umukoro" />
              </figure>
            </div>

            <dl className="about-stats">
              <div><dt>10+</dt><dd>Years in creative technology</dd></div>
              <div><dt>50+</dt><dd>Projects completed</dd></div>
              <div><dt>30+</dt><dd>Clients</dd></div>
            </dl>

            {services && services.length > 0 && (
              <section className="about-block">
                <h2>What I do</h2>
                <ol className="about-services">
                  {services.map((data, i) => (
                    <li key={i}>
                      <span className="about-num">{String(i + 1).padStart(2, "0")}</span>
                      <h3>{data.title}</h3>
                      <p>{data.description}</p>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {skills && skills.length > 0 && (
              <section className="about-block">
                <h2>Tools and craft</h2>
                <ul className="about-skills">
                  {skills.map((data, i) => <li key={i}>{data.name}</li>)}
                </ul>
              </section>
            )}

            {worktimeline && worktimeline.length > 0 && (
              <section className="about-block">
                <h2>Experience</h2>
                <ol className="about-timeline">
                  {worktimeline.map((data, i) => (
                    <li key={i}>
                      <span className="about-date">{data.date}</span>
                      <span className="about-role">{data.jobtitle}</span>
                      <span className="about-where">{data.where}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
