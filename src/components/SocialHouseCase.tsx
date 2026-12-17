import React from 'react';
import { Link } from '@tanstack/react-router';
import { FiArrowUpRight } from 'react-icons/fi';
import { Seo } from './Seo';
import './SocialHouseCase.css';

// Brand system, illustrations and Instagram thumbnails come from the Social House
// design system (social-hause-frontend/design-system). Facts are from the existing case study
// and the project's commit history. Figures: as of the original case study (Mar 2026 launch).
const ig = ['DWby0C0ERF1', 'DVcJOSGjwD-', 'DU4usG0Dbhf', 'DWjzsdrjwPy', 'DVowkZjj-Wm', 'DSU1ZbLkb6Z', 'DWUhTpFD7MM', 'DVl-6Uyj3XE'];

function Doodle({ name, className = '' }: { name: string; className?: string }) {
  return <img className={`shDoodle ${className}`} src={`/socialhouse/ill/${name}.svg`} alt="" aria-hidden="true" loading="lazy" />;
}

function Shot({ name, alt, className = '' }: { name: string; alt: string; className?: string }) {
  return <img className={`shShot ${className}`} src={`/socialhouse/${name}.webp`} alt={alt} loading="lazy" />;
}

export default function SocialHouseCase() {
  return <article className="sh">
    <Seo path="/projects/social-house" title="Social House" type="article" image="https://www.emmanuelu.com/socialhouse/home-desktop.webp"
      description="Emmanuel Umukoro on the brand and website for Social House, which runs creative events at cafés and breweries in Waterloo Region and Guelph." />

    <header className="shCover">
      <img className="shCoverImg" src="/socialhouse/hero.webp" alt="" />
      <div className="shCoverInner">
        <img className="shLogo" src="/socialhouse/logo-paper.svg" alt="Social House" />
        <h1>Paint. Sip. <em>Connect.</em></h1>
        <p>Brand identity and website for a creative events business in Waterloo Region and Guelph.</p>
      </div>
      <dl className="shFacts">
        <div><dt>Client</dt><dd>Social House, Waterloo Region and Guelph</dd></div>
        <div><dt>Role</dt><dd>Brand identity, web design and development</dd></div>
        <div><dt>Since</dt><dd>March 2026</dd></div>
      </dl>
    </header>

    <section className="shIntro">
      <Doodle name="pear" className="shWater shWaterRight" />
      <div className="shIntroText">
        <h2>Justine runs creative events at <em>local cafés</em> and breweries.</h2>
        <p>Social House runs hands-on paint, floral, candle and pottery events at partner cafés and breweries across Waterloo Region and Guelph. Before this, events lived on a slow WordPress site and had to be typed into the site and Eventbrite separately. I designed the brand identity and designed and built the website, so each event is entered once and visitors can buy tickets without leaving the page.</p>
      </div>
    </section>

    <section className="shPhotos" aria-label="Social House events on Instagram">
      {ig.map((id, i) => <img key={id} className={`shPhoto shPhoto${i}`} src={`/socialhouse/ig/${id}.webp`} alt="A Social House event" loading="lazy" />)}
    </section>

    <section className="shChapter">
      <div className="shCopy">
        <span className="shNum">01</span>
        <h2>From earthy brown to <em>dusty rose</em>.</h2>
        <p>The first palette was earthy brown. Nine days into the build, I changed it to dusty rose and terracotta on blush paper, because the brown read as heavy rather than playful. Most of the pink comes from the paper tones.</p>
        <p>Headlines use Cormorant Garamond, small text uses DM Sans and sign-offs use Caveat handwriting.</p>
      </div>
      <div className="shSwatches" aria-label="Social House palette">
        {[['#2a2228', 'Mauve charcoal'], ['#faf7f8', 'Blush paper'], ['#f5ede8', 'Warm blush'], ['#e8dee3', 'Pink-grey'], ['#b34d62', 'Rose'], ['#7a8b6f', 'Sage']].map(([hex, name]) =>
          <div key={hex} className="shSwatch" style={{ background: hex, color: ['#2a2228', '#b34d62', '#7a8b6f'].includes(hex) ? '#faf7f8' : '#2a2228' }}><span>{name}</span><code>{hex}</code></div>)}
        <p className="shType"><span className="shSerif">Aa</span><span className="shSans">Aa</span><span className="shHand">Aa</span></p>
      </div>
    </section>

    <section className="shChapter shWarm">
      <Doodle name="duck" className="shWater shWaterLeft" />
      <div className="shDoodles" aria-hidden="true">
        {['candle', 'heart', 'sapling', 'bowl', 'amphora', 'candles'].map(n => <Doodle key={n} name={n} />)}
      </div>
      <div className="shCopy">
        <span className="shNum">02</span>
        <h2>Hand-drawn <em>illustrations</em>.</h2>
        <p>The site uses a set of thirteen ink drawings, including pears, candles, ducks and a ball of wool. They appear behind sections as faint watermarks, run off the edges and move slightly as you scroll.</p>
      </div>
    </section>

    <section className="shChapter shReverse">
      <div className="shCopy">
        <span className="shNum">03</span>
        <h2>An editorial <em>layout</em>.</h2>
        <p>The layout borrows from Do Lectures: big serif type, asymmetric sections and fine hairline grids. Event cards anchor the title top-left and cluster the date, price and “Buy Tickets” bottom-right.</p>
        <p>On phones there’s no header bar. A top navigation bar was tried and dropped because it was hard to reach with a thumb. The logo sits over the hero image, and a round menu button in the bottom-right corner opens an accessible bottom sheet.</p>
      </div>
      <div className="shDevices">
        <Shot name="home-desktop" alt="The Social House homepage on desktop" className="shDesk" />
        <Shot name="home-mobile" alt="The Social House homepage on a phone, with the logo over the hero" className="shPhone" />
      </div>
    </section>

    <section className="shChapter shDark">
      <Doodle name="candles" className="shWater shWaterRight shWaterLight" />
      <div className="shCopy">
        <span className="shNum">04</span>
        <h2>Enter each event <em>once</em>.</h2>
        <p>Events are managed in Eventbrite. The site pulls the listings, a month calendar, ticket tiers and remaining spots from it, and embeds checkout on each event page.</p>
        <p>Other content is edited in Automad, a lightweight CMS that replaced WordPress in April 2026. Instagram blocks requests from servers, so the site shows saved copies of recent posts.</p>
      </div>
      <div className="shStack">
        <Shot name="events-desktop" alt="The events page with a calendar and upcoming event cards" />
        <Shot name="event-detail-desktop" alt="An event page with date, venue, ticket price and a Buy Tickets button" />
      </div>
    </section>

    <section className="shChapter shWarm">
      <Doodle name="amphora" className="shWater shWaterLeft" />
      <div className="shCopy">
        <span className="shNum">05</span>
        <h2>Somewhere to <em>start</em> the night.</h2>
        <p>In December, the site gained a Discover page for people planning a night out. It collects around 150 local listings each day from Explore Waterloo, Visit Guelph Wellington, Guelph Arts and the University of Waterloo, each with one of 24 original illustrations.</p>
        <p>Social House events sit alongside them, and related suggestions often lead back to one.</p>
      </div>
      <div className="shDiscover">
        <div className="shDevices">
          <Shot name="discover-desktop" alt="The Discover page listing local events with illustrations" className="shDesk" />
          <Shot name="discover-mobile" alt="The Discover page on a phone in the After Dark theme" className="shPhone" />
        </div>
        <ul className="shCast" aria-label="Some of the 24 Discover illustrations">
          {[['bingo','Musical bingo'],['pottery','Pottery'],['skating','Skating'],['concert','Concert'],['tea','Tea'],['trivia','Trivia'],['crochet','Crochet'],['dance','Dance'],['theatre','Theatre'],['cake','Baking']].map(([n, label]) =>
            <li key={n}><img src={`/socialhouse/discover/${n}.svg`} alt={label} loading="lazy" /></li>)}
        </ul>
      </div>
    </section>

    <section className="shChapter">
      <div className="shCopy">
        <span className="shNum">06</span>
        <h2>Taking things <em>out</em>.</h2>
        <p>By December, novelty effects had piled up: floating art, scrolling tickers, magnetic buttons and alternating colour bands. Together they felt gimmicky.</p>
        <p>I removed them and cut the site to three typefaces, keeping the details that feel personal: the admission-ticket invitation, one handwritten word in each heading and the printed illustrations.</p>
      </div>
      <Shot name="invitation" alt="The admission-ticket invitation card: Make a night of it." className="shTicket" />
    </section>

    <section className="shOutcome">
      <Doodle name="heart" className="shWater shWaterCenter" />
      <p className="shOutcomeLead">Since launch in March 2026</p>
      <dl className="shStats">
        <div><dt>16</dt><dd>public events, March to December 2026</dd></div>
        <div><dt>8</dt><dd>partner venues in Waterloo Region and Guelph</dd></div>
        <div><dt>~150</dt><dd>regional listings on Discover, refreshed daily</dd></div>
      </dl>
      <p className="shOutcomeNote">Listings, ticket tiers and sold-out notices update on the site automatically. Justine edits the rest of the content herself.</p>
      <p className="shSign">See you at the event</p>
      <div className="shLinks">
        <a href="https://social-house.ca">Visit social-house.ca <FiArrowUpRight /></a>
        <Link to="/portfolio">All projects <FiArrowUpRight /></Link>
      </div>
    </section>
  </article>;
}
