import React, { CSSProperties } from 'react';
import { Link } from '@tanstack/react-router';
import { FiArrowUpRight } from 'react-icons/fi';
import { Seo } from './Seo';
import './BakenCase.css';

// Interim captures: Android device capture and shared-shell UI audit renders (build 84002484)
// with fixture data. Replace with the PM's fresh mascot-visible renders when they land.
const screens = {
  android: 'Baken on Android: the pink diamond assistant greets you on Home',
  desktop: 'Desktop home with the agent rail and running work above everything else',
  files: 'Memory files grouped by how the assistant uses them',
  skills: 'Skills grouped by category, with this assistant’s assigned skills checked',
  schedule: 'Phone agenda with past and upcoming runs either side of a line marking now',
  tablet: 'Tablet agenda with view controls above the schedule',
};
type ScreenName = keyof typeof screens;

function Phone({ name, lazy = true }: { name: ScreenName; lazy?: boolean }) {
  return <img className="bkPhone" src={`/baken/ui-${name}.webp`} alt={screens[name]} loading={lazy ? 'lazy' : 'eager'} />;
}

// A 1-bit dithered engraving from baken.ca, inked in a single tone through a CSS mask.
const ratios: Record<string, string> = {
  'card-telegraph': '1400 / 432', 'card-background': '1400 / 1185', 'card-permissions': '1400 / 1803',
  'card-memory': '1400 / 1148', jobs: '2400 / 1833', 'houte-bake-1666': '2400 / 514',
};

function Plate({ art, label, tone = 'ink', className = '' }: { art: string; label: string; tone?: string; className?: string }) {
  return <figure className={`bkPlate ${className}`} data-tone={tone}>
    <div className="bkPlateArt" role="img" aria-label={label} style={{ '--art': `url(/baken/art/${art}.png)`, aspectRatio: ratios[art] } as CSSProperties} />
    <figcaption>{label}</figcaption>
  </figure>;
}

export default function BakenCase() {
  return <article className="bk">
    <Seo path="/projects/baken" title="Baken" type="article" image="https://www.emmanuelu.com/selected/baken.webp"
      description="Emmanuel Umukoro on designing Baken: what an AI assistant looks like when it answers entirely to you." />

    <header className="bkCover">
      <div className="bkChart" aria-hidden="true" />
      <div className="bkCoverInner">
        <div className="bkLockup"><img src="/baken/mark.svg" alt="" /><h1>baken</h1></div>
        <p className="bkLede">What would an AI assistant look like if it answered entirely to you?</p>
        <dl className="bkFacts">
          <div><dt>Role</dt><dd>Product design, identity, development</dd></div>
          <div><dt>Platforms</dt><dd>Android, Windows, Linux</dd></div>
          <div><dt>Year</dt><dd>2026, ongoing</dd></div>
        </dl>
      </div>
      <div className="bkHero"><Phone name="android" lazy={false} /></div>
    </header>

    <section className="bkSplit">
      <div className="bkText">
        <h2>Where the assistants I used were stored.</h2>
        <p>Each assistant’s memory, tools and model ran on the provider’s servers. I couldn’t inspect what it had saved, move it to another computer or keep a copy.</p>
        <p>I started building assistants that run on my own computer and that I can use from my phone.</p>
      </div>
      <Plate art="card-telegraph" tone="vermilion" label="Optical telegraph with an operator at the telescope, 1794" />
    </section>

    <section className="bkStatement">
      <p>The first version was a text box and a reply. Once the assistants ran on my computer, I also needed to see their background work, schedules and saved memory.</p>
    </section>

    <section className="bkChapter">
      <div className="bkText">
        <span className="bkIndex">1</span>
        <h2>Work that continues in the background</h2>
        <p>An assistant on my computer keeps working after I close the app. When I come back, Home shows the work that’s still running at the top of the screen.</p>
        <Plate art="card-background" tone="indigo" className="bkSmall" label="Dunes with a lighthouse, after Coenraet Decker, c.1685" />
      </div>
      <figure className="bkScreen bkDesktop"><img src="/baken/ui-desktop.webp" alt={screens.desktop} loading="lazy" /></figure>
    </section>

    <section className="bkChapter bkReverse">
      <div className="bkText">
        <span className="bkIndex">2</span>
        <h2>Scheduled tasks</h2>
        <p>The agenda shows past and upcoming runs of a recurring task on one timeline, with a line marking the current time. You can check whether last week’s report ran and when the next one is due. The controls change position between phone and tablet.</p>
        <Plate art="card-permissions" tone="verdigris" className="bkSmall" label="Compass, Isaac Weissenbruch, 1836" />
      </div>
      <div className="bkScreen bkAgenda"><img className="bkTablet" src="/baken/ui-tablet.webp" alt={screens.tablet} loading="lazy" /><Phone name="schedule" /></div>
    </section>

    <section className="bkChapter bkCast" id="mascots">
      <div className="bkText">
        <span className="bkIndex">3</span>
        <h2>Telling assistants apart</h2>
        <p>I had separate assistants for planning, code and the house, and I kept opening the wrong one from a list of names. Each assistant now has its own character with a distinct shape and colour. They all share a single eye, so they look like one set.</p>
        <p className="bkNote">Tap a character to see it react.</p>
      </div>
      <div className="bkStage">
        <iframe loading="lazy" title="Four Baken assistants rendered live in Rive. Tap one to see it react." src="/rive/cast.html" />
      </div>
    </section>

    <section className="bkChapter bkReverse">
      <div className="bkText">
        <span className="bkIndex">4</span>
        <h2>Memory and skills</h2>
        <p>Memory stores what each assistant saves as plain files on my computer, so I can read and correct them. Skills lists the abilities I’ve assigned to each assistant. Tool permissions are set separately.</p>
        <Plate art="card-memory" tone="indigo" className="bkSmall" label="Sea chart west of Ireland, 1658" />
      </div>
      <div className="bkScreen bkPair"><Phone name="files" /><Phone name="skills" /></div>
    </section>

    <section className="bkRoad">
      <Plate art="jobs" tone="ink" className="bkRoadArt" label="Strand met vissers, Carel Frederik Curtenius Bentinck, 1824" />
      <div className="bkText">
        <h2>Generated interfaces</h2>
        <p>For a while, the assistant generated forms and cards as needed. Because the screen changed each time, I couldn’t learn where things were.</p>
        <p>I replaced it with a small set of fixed screens.</p>
      </div>
    </section>

    <section className="bkIdentity">
      <div className="bkText">
        <h2>The mark</h2>
        <p>A baken is a navigation mark. The logo is two rounded stones that form a lowercase b. It stays still while the assistant characters move.</p>
      </div>
      <figure className="bkMark"><img src="/baken/mark.svg" alt="Baken’s mark: two rounded basalt forms" /></figure>
      <Plate art="houte-bake-1666" tone="mist" className="bkBeacon" label="Houte Bake, Joost van Geel, c.1666" />
    </section>

    <section className="bkEnd">
      <p className="bkEndLine">A workspace for assistants that run on your own computer.</p>
      <p>Each assistant has its own character, memory files and schedule. I’m now working on letting you choose which of your computers an assistant runs on.</p>
      <div className="bkLinks">
        <a href="https://baken.ca">Visit baken.ca <FiArrowUpRight /></a>
        <Link to="/portfolio">All projects <FiArrowUpRight /></Link>
      </div>
      <p className="bkCredits">Screens show example data from development builds. Characters rendered live with Rive. Engravings are public domain, Rijksmuseum Amsterdam: L. J. Waghenaer and J. van Doetechum, 1583; J. van Geel, c.1666; I. Weissenbruch, 1836; after C. Decker, c.1685; De Bewonderenswaardige Telegraaph, 1794; C. F. Curtenius Bentinck, 1824.</p>
    </section>
  </article>;
}
