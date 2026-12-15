<div align="center">

<img src="https://cdn.hacksp.org/brand/logos/logo-banner-white.png" width="100%" alt="Hack SP">

<br>

### **Hackathons made by and for high school students.**

*Built by students. Made for students.*

[**hacksp.org**](https://hacksp.org)

</div>

---

# What is Hack SP?

Hack SP (hacksp.org) is a project developed by high school students dedicated to providing incredible hackathon experiences for teenagers in São Paulo.

> ### What is a hackathon?
> A hackathon is an intensive and collaborative event where participants from different areas work in teams to develop innovative solutions within a limited period of time. Its goal is to stimulate creativity, experimentation, and rapid prototyping, resulting in projects that respond to challenges proposed by the event's organizers.

Hack SP is fiscally sponsored by Hack Club, a 501(c)(3) non-profit organization that encourages over 100,000 teenagers around the world to code through a network of clubs and programming events. You can view our public finances at: [https://hcb.hackclub.com/hack-sp/transactions](https://hcb.hackclub.com/hack-sp/transactions).

Being a non-profit initiative clearly demonstrates our commitment to keeping Hack SP free and open-source for everyone. This paves the way for a sustainable development model that goes beyond personal participation. It also offers important legal protections and guarantees for those who adopt and use Hack SP.

---

![](https://github.com/hacksp-org/events/blob/main/assets/events/drx_hacksp/event1.jpeg)

# Our Mission

Our mission is to inspire the next generation of creators by introducing them to project development, such as apps, websites, and games, in a fun and collaborative environment.

Participants will work in teams to build projects and develop their skills in creativity, collaboration, and innovation. Hack SP aligns with Hack Club's vision: hacking means solving problems, innovating, and forming lasting friendships that extend beyond events. Hackathons allow more teenagers to discover the joy we have in coding. Our events give people the opportunity to learn to code for the first time in a safe environment.

The magic of hackathons is being able to be inspired by peers who are also innovating and building cool projects, even after the event. Furthermore, making friends and building a community are among the most important parts of hackathons like those of Hack SP.

Our goal is to run at least 10 hackathons for teenagers in 2026, with at least 3 outside of São Paulo in a project we call Hack BR. Hackathons have changed our lives, and we want to change others'.

By supporting us, you help us promote our mission. We cannot hold these events without you, and we would welcome any support.

---

# What we have done in the past

Hack SP has already organized:

![](https://github.com/hacksp-org/events/blob/main/assets/events/daydream-sp/event4.jpeg)
 - <b>Daydream São Paulo</b>, at the Institute of Mathematics, Statistics and Computer Science at the University of São Paulo (IME-USP).

![](https://github.com/hacksp-org/events/blob/main/assets/events/drx_hacksp/event2.jpeg)
 - DRX, a hackathon in partnership with Dr. Consulta.

---

# Working on the site

Vite + React + Tailwind, no animation or UI library. Most changes are a data edit, not a component edit:

| To change… | Edit |
|---|---|
| Texts shared by several sections (nav, FAQ, "how it works") | `src/content/site.ts` |
| **Any image or video** (hero, backgrounds, mascots, logo) — upload to cdn.hacksp.org, then set the path | `src/content/images.ts` (the folders are listed at the top) |
| Winning projects (the home gallery appears when this has entries; images under `site/projetos/` on the CDN) | `src/content/projects.ts` |
| Partner logos (files under `sponsors/` on the CDN) | `src/content/sponsors.ts` |
| Colours and short name of an event's cards | `src/content/eventThemes.ts` |
| Sign-up questions per profile | `src/content/registration.ts` |
| Code of conduct, terms, safeguarding | `src/content/legal/*.pt.md` |
| Events, including their photos and banner (dates, FAQ, links) | the `events` repository (`events.json`), no deploy needed |
| A link to another site | `src/lib/links.ts` |
| A page address | `src/lib/paths.ts` + `src/routes.tsx` |

Layout: `src/components/ui` (buttons, shapes, photo slots, typing, accordion), `src/components/layout` (header, footer), `src/components/home` (home sections), `src/pages` (one file per page). Every call to the API is in `src/lib/api.ts`.

```bash
npm install
VITE_SUBSCRIBE_ENDPOINT=http://localhost:8787 npm run dev   # never point local work at the production API
npm run build && npm run lint
```
