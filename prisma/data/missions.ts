import type {
  Discipline,
  PowerSource,
  SpacecraftKind,
  Status,
} from "../../src/generated/prisma/enums";
import type { AgencyAbbreviation } from "./agencies";
import type { BuilderCode } from "./builders";
import type { DestinationSlug } from "./destinations";

// A spacecraft with a catalogueId takes its designator, masses, size and
// builders from catalogue.json. A value set here overrides the catalogue, and
// null blanks it.
//
// A mission's only spacecraft takes its status, lastContact and endDeclared
// from the mission unless it sets its own. When a mission has more than one
// spacecraft, each must set its own status and dates; nothing is borrowed.
//
// lastContact is when the craft was last heard from or commanded, as received
// on Earth: "2017-09-15T11:55:46Z" when the time is known, "2018-11-15" when
// only the day is. endDeclared is the day the operating agency announced the
// end, e.g. "2018-10-30".
//
// location is where the craft is now: where it is headed if it is still on
// its way, or where it ended up if its mission is over. It can differ from
// the mission's destinations (Gaia worked at L2 but was retired into an orbit
// around the Sun). horizonsId is the craft's own entry in JPL Horizons, matched
// by designator or by a name Horizons lists; a carried craft without its own
// entry has none.
export type SpacecraftSeed = {
  slug: string;
  name: string;
  catalogueId?: string;
  designator?: string | null;
  kind: SpacecraftKind;
  location: DestinationSlug;
  horizonsId?: string;
  description: string;
  status?: Status;
  lastContact?: string | null;
  endDeclared?: string | null;
  launchMassKg?: number | null;
  dryMassKg?: number | null;
  lengthM?: number | null;
  diameterM?: number | null;
  spanM?: number | null;
  powerSource?: PowerSource;
  builders?: BuilderCode[];
  imageUrl?: string;
  imageCredit?: string;
};

// An agency behind a mission: its abbreviation alone for the agency that flew
// the mission, or with a role for any other, shown in parentheses after its
// name, e.g. { agency: "ESA", role: "partner" }. They appear in the order
// listed, so the agency that flew the mission comes first.
export type MissionAgencySeed =
  | AgencyAbbreviation
  | { agency: AgencyAbbreviation; role: string };

// A picture from outside Wikimedia Commons, for a mission Commons has nothing
// usable for. Mission Atlas is non-commercial and educational, so a licence
// for that use, such as the ESA Standard Licence, is allowed here. Its
// credit and licence are entered by hand, and since such licences ask for the
// credit with every use, the site shows it on the picture wherever no credit
// line sits beside it.
export type ImageElsewhere = {
  // The file to download.
  url: string;
  // The page it is published on.
  page: string;
  credit: string;
  license: string;
  licenseUrl: string;
};

// launchDate defaults to the catalogue launch time of the first spacecraft.
//
// image is the name of a picture of the spacecraft on Wikimedia Commons, under
// a licence that lets anyone reuse it. `npm run import:images` downloads it
// and records its credit, taken from Commons unless imageCredit says who to
// credit instead (for when Commons gives no author, or not plainly). A
// mission with no usable picture on Commons can set imageElsewhere instead.
export type MissionSeed = {
  slug: string;
  name: string;
  image?: string;
  imageCredit?: string;
  imageElsewhere?: ImageElsewhere;
  discipline: Discipline;
  status: Status;
  launchDate?: string;
  lastContact?: string;
  endDeclared?: string;
  description: string;
  sourceUrl?: string;
  agencies: MissionAgencySeed[];
  destinations: DestinationSlug[];
  spacecraft: SpacecraftSeed[];
};

export const missions: MissionSeed[] = [
  {
    slug: "jwst",
    name: "James Webb Space Telescope",
    image: "JWST spacecraft model 3.png",
    discipline: "ASTROPHYSICS",
    status: "ACTIVE",
    description:
      "A joint NASA, European Space Agency (ESA), and Canadian Space Agency (CSA) infrared space telescope operating in orbit around the Sun–Earth L2 Lagrange point. Using its 6.5-meter primary mirror and four scientific instruments, Webb investigates the formation and evolution of the earliest galaxies in the universe, the formation of stars and planetary systems, and the atmospheric composition of exoplanets.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=2021-130A",
    agencies: ["NASA", { agency: "ESA", role: "partner" }, { agency: "CSA", role: "partner" }],
    destinations: ["sun-earth-l2"],
    spacecraft: [
      {
        slug: "jwst",
        name: "James Webb Space Telescope",
        catalogueId: "S50463",
        kind: "TELESCOPE",
        location: "sun-earth-l2",
        horizonsId: "-170",
        description:
          "An infrared observatory featuring a 6.5 m segmented primary mirror and a five-layer sunshield that keeps the telescope at low temperatures.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "voyager-1",
    name: "Voyager 1",
    image: "Voyager spacecraft model.png",
    discipline: "PLANETARY_SCIENCE",
    status: "ACTIVE",
    description:
      "A NASA spacecraft currently exploring interstellar space following flybys of Jupiter, Saturn, and Saturn's moon Titan.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1977-084A",
    agencies: ["NASA"],
    destinations: ["jupiter", "saturn", "interstellar-space"],
    spacecraft: [
      {
        slug: "voyager-1",
        name: "Voyager 1",
        catalogueId: "S10321",
        kind: "FLYBY",
        location: "interstellar-space",
        horizonsId: "-31",
        description:
          "A three-axis stabilized spacecraft featuring a 3.7 m high-gain antenna and three radioisotope thermoelectric generators.",
        powerSource: "RADIOISOTOPE",
      },
    ],
  },
  {
    slug: "voyager-2",
    name: "Voyager 2",
    image: "Voyager spacecraft.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "ACTIVE",
    description:
      "A NASA spacecraft currently exploring interstellar space following flybys of Jupiter, Saturn, Uranus, and Neptune.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1977-076A",
    agencies: ["NASA"],
    destinations: [
      "jupiter",
      "saturn",
      "uranus",
      "neptune",
      "interstellar-space",
    ],
    spacecraft: [
      {
        slug: "voyager-2",
        name: "Voyager 2",
        catalogueId: "S10271",
        kind: "FLYBY",
        location: "interstellar-space",
        horizonsId: "-32",
        description:
          "A three-axis stabilized spacecraft featuring a 3.7 m high-gain antenna and three radioisotope thermoelectric generators.",
        powerSource: "RADIOISOTOPE",
      },
    ],
  },
  {
    slug: "hubble",
    name: "Hubble Space Telescope",
    image: "Hubble 2009 close-up 2.jpg",
    discipline: "ASTROPHYSICS",
    status: "ACTIVE",
    description:
      "Space telescope capable of observing the universe in ultraviolet, visible, and infrared light.",
    sourceUrl:
      "https://science.nasa.gov/mission/hubble/overview/hubble-by-the-numbers/",
    agencies: ["NASA", { agency: "ESA", role: "partner" }],
    destinations: ["low-earth-orbit"],
    spacecraft: [
      {
        slug: "hubble",
        name: "Hubble Space Telescope",
        catalogueId: "S20580",
        kind: "TELESCOPE",
        location: "low-earth-orbit",
        horizonsId: "-48",
        description:
          "Reflecting telescope with a 2.4 m primary mirror, serviced in orbit by five Space Shuttle missions.",
        // GCAT gives 7,547 kg for the main body alone and counts attached
        // parts separately. This is its total at launch; Hubble carries no
        // propellant, so there is no separate dry mass.
        launchMassKg: 10843,
        dryMassKg: null,
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "cassini-huygens",
    name: "Cassini–Huygens",
    image: "Cassini Saturn Orbit Insertion.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "2017-09-15T11:55:46Z",
    endDeclared: "2017-09-15",
    description:
      "A joint NASA, ESA, and Italian Space Agency mission that studied Saturn and its moons from orbit for 13 years and delivered the Huygens probe to Titan. Cassini's mission ended with a controlled entry into Saturn's atmosphere.",
    sourceUrl: "https://science.nasa.gov/mission/cassini/",
    agencies: ["NASA", { agency: "ESA", role: "partner" }, { agency: "ASI", role: "partner" }],
    destinations: ["jupiter", "saturn", "titan"],
    spacecraft: [
      {
        slug: "cassini",
        name: "Cassini",
        catalogueId: "S25008",
        kind: "ORBITER",
        location: "saturn",
        horizonsId: "-82",
        description:
          "Saturn orbiter carrying twelve science instruments and a 4 m high-gain antenna, powered by three radioisotope thermoelectric generators.",
        status: "COMPLETED",
        lastContact: "2017-09-15T11:55:46Z",
        endDeclared: "2017-09-15",
        powerSource: "RADIOISOTOPE",
      },
      {
        slug: "huygens",
        name: "Huygens",
        catalogueId: "A06904",
        kind: "LANDER",
        location: "titan",
        horizonsId: "-150",
        description:
          "An ESA atmospheric probe that descended through Titan's atmosphere via parachute and transmitted data from the surface, marking the first landing in the outer solar system.",
        status: "COMPLETED",
        lastContact: "2005-01-14",
        // GCAT gives 211 kg for the descent module alone. This is its total
        // at launch, including the heat shield and back cover.
        launchMassKg: 320,
        dryMassKg: null,
        powerSource: "BATTERY",
        // GCAT lists Alcatel Space, the later name of the same Cannes works.
        builders: ["AESPC"],
      },
    ],
  },
  {
    slug: "mars-2020",
    name: "Mars 2020",
    image: "Mars 2020 selfie containing both perseverance rover and ingenuity.gif",
    discipline: "PLANETARY_SCIENCE",
    status: "ACTIVE",
    description:
      "A NASA mission exploring Jezero crater for signs of ancient microbial life and collecting rock samples for possible return to Earth.",
    sourceUrl: "https://science.nasa.gov/mission/mars-2020-perseverance/",
    agencies: ["NASA"],
    destinations: ["mars"],
    spacecraft: [
      {
        slug: "perseverance",
        name: "Perseverance",
        catalogueId: "S45983",
        kind: "ROVER",
        location: "mars",
        horizonsId: "-168",
        description:
          "Car-sized rover with a drill and sample-caching system, powered by a radioisotope thermoelectric generator.",
        status: "ACTIVE",
        powerSource: "RADIOISOTOPE",
        // GCAT lists Lockheed Martin, which built the aeroshell.
        builders: ["JPL"],
      },
      {
        slug: "ingenuity",
        name: "Ingenuity",
        catalogueId: "A09615",
        kind: "ROTORCRAFT",
        // Horizons lists Ingenuity under the Mars 2020 entry.
        location: "mars",
        horizonsId: "-168",
        description:
          "A small, solar-powered helicopter that performed the first powered, controlled flight on another planet. Ingenuity completed 72 flights on Mars.",
        status: "COMPLETED",
        lastContact: "2024-04-16",
        endDeclared: "2024-01-25",
        powerSource: "SOLAR",
        builders: ["JPL"],
      },
    ],
  },
  {
    slug: "rosetta",
    name: "Rosetta",
    image: "Rosetta spacecraft model.png",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "2016-09-30T11:19:36Z",
    endDeclared: "2016-09-30",
    description:
      "An ESA mission that became the first to orbit a comet, following 67P/Churyumov–Gerasimenko for two years and delivering the Philae lander to its surface.",
    sourceUrl: "https://www.esa.int/Science_Exploration/Space_Science/Rosetta",
    agencies: ["ESA"],
    destinations: ["67p-churyumov-gerasimenko", "steins", "lutetia"],
    spacecraft: [
      {
        slug: "rosetta",
        name: "Rosetta",
        catalogueId: "S28169",
        kind: "ORBITER",
        location: "67p-churyumov-gerasimenko",
        horizonsId: "-226",
        description:
          "Comet orbiter carrying eleven science instruments, with two 14 m solar wings for operating far from the Sun.",
        status: "COMPLETED",
        lastContact: "2016-09-30T11:19:36Z",
        endDeclared: "2016-09-30",
        powerSource: "SOLAR",
      },
      {
        slug: "philae",
        name: "Philae",
        catalogueId: "A06860",
        kind: "LANDER",
        location: "67p-churyumov-gerasimenko",
        description:
          "The first spacecraft to perform a soft landing on a comet. Following a series of bounces, Philae came to rest in a shaded area and operated for approximately two and a half days on its primary battery.",
        status: "COMPLETED",
        lastContact: "2015-07-09",
        endDeclared: "2016-07-27",
        powerSource: "SOLAR",
        // Built by a European consortium led by DLR.
        builders: ["DLR"],
      },
    ],
  },
  {
    slug: "change-4",
    name: "Chang'e 4",
    image: "ChangE-4 - PCAM.png",
    discipline: "PLANETARY_SCIENCE",
    status: "ACTIVE",
    description:
      "A CNSA mission that made the first soft landing on the far side of the Moon, in Von Kármán crater, relaying its data through the Queqiao satellite.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=2018-103A",
    agencies: ["CNSA"],
    destinations: ["moon"],
    spacecraft: [
      {
        slug: "change-4-lander",
        name: "Chang'e 4 lander",
        catalogueId: "S43845",
        kind: "LANDER",
        location: "moon",
        description:
          "Stationary lander carrying cameras, a low-frequency radio spectrometer and a small biology experiment.",
        status: "ACTIVE",
        powerSource: "SOLAR",
      },
      {
        slug: "yutu-2",
        name: "Yutu-2",
        catalogueId: "A09236",
        kind: "ROVER",
        location: "moon",
        description:
          "Six-wheeled rover, and the longest-lived rover on the Moon.",
        status: "ACTIVE",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "chandrayaan-3",
    name: "Chandrayaan-3",
    image: "Chandrayaan-3 lander in clean-room 05.webp",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "2023-09-04",
    description:
      "An ISRO mission that made India the fourth country to soft-land on the Moon and the first to land near its south pole. The lander and rover operated for one lunar day.",
    sourceUrl: "https://www.isro.gov.in/Chandrayaan3.html",
    agencies: ["ISRO"],
    destinations: ["moon"],
    spacecraft: [
      {
        slug: "vikram",
        name: "Vikram",
        catalogueId: "S57320",
        kind: "LANDER",
        location: "moon",
        horizonsId: "-158",
        description:
          "Lander that touched down at about 69° south, carrying instruments to measure surface temperature, seismic activity and plasma.",
        status: "COMPLETED",
        lastContact: "2023-09-04",
        powerSource: "SOLAR",
      },
      {
        slug: "pragyan",
        name: "Pragyan",
        catalogueId: "A10997",
        kind: "ROVER",
        location: "moon",
        description:
          "A six-wheeled, 26 kg rover that analyzed the composition of the lunar regolith near the landing site.",
        status: "COMPLETED",
        lastContact: "2023-09-04",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "venera-7",
    name: "Venera 7",
    image: "Venera-7 spuskaemiy apparat.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "1970-12-15",
    description:
      "A Soviet probe that became the first spacecraft to land on another planet and transmit data from its surface. It returned 23 minutes of signal from the surface of Venus.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1970-060A",
    agencies: ["USSR"],
    destinations: ["venus"],
    spacecraft: [
      {
        slug: "venera-7",
        name: "Venera 7",
        catalogueId: "S04489",
        kind: "LANDER",
        location: "venus",
        description:
          "Cruise stage carrying a descent capsule built to withstand the pressure and heat at the surface of Venus.",
        // GCAT gives 680 kg for the cruise stage alone. This is its total at
        // launch, including the 480 kg descent capsule.
        launchMassKg: 1180,
      },
    ],
  },
  {
    slug: "hayabusa2",
    name: "Hayabusa2",
    image: "Hayabusa2 Ion thruster.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "ACTIVE",
    description:
      "A JAXA mission that collected samples from the asteroid Ryugu and returned them to Earth in December 2020. The spacecraft is now on an extended mission to other asteroids.",
    sourceUrl: "https://www.hayabusa2.jaxa.jp/en/",
    agencies: ["JAXA", { agency: "DLR", role: "partner" }, { agency: "CNES", role: "partner" }],
    destinations: ["ryugu"],
    spacecraft: [
      {
        slug: "hayabusa2",
        name: "Hayabusa2",
        catalogueId: "S40319",
        kind: "ORBITER",
        // On its way to asteroid 1998 KY26, which is not a destination here.
        location: "heliocentric-orbit",
        horizonsId: "-37",
        description:
          "Ion-engine spacecraft that touched down on Ryugu twice to collect samples and deployed several small landers.",
        status: "ACTIVE",
        powerSource: "SOLAR",
        // GCAT lists ISAS/JAXA, the operator; NEC built the spacecraft.
        builders: ["NECT"],
      },
      {
        slug: "mascot",
        name: "MASCOT",
        catalogueId: "A08308",
        kind: "LANDER",
        location: "ryugu",
        description:
          "A shoebox-sized lander developed by the German and French space agencies that traversed Ryugu's surface by hopping and operated on battery power for approximately 17 hours.",
        status: "COMPLETED",
        lastContact: "2018-10-03",
        powerSource: "BATTERY",
      },
    ],
  },
  {
    slug: "mars-climate-orbiter",
    name: "Mars Climate Orbiter",
    image: "Mars Climate Orbiter 2.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "FAILED",
    lastContact: "1999-09-23T09:04:52Z",
    description:
      "A NASA orbiter designed to study the Martian climate and relay data from Mars Polar Lander. The spacecraft was lost during its arrival at Mars after a discrepancy between imperial and metric units in thruster data caused it to pass too close to the planet.",
    sourceUrl: "https://science.nasa.gov/mission/mars-climate-orbiter/",
    agencies: ["NASA"],
    destinations: ["mars"],
    spacecraft: [
      {
        slug: "mars-climate-orbiter",
        name: "Mars Climate Orbiter",
        catalogueId: "S25571",
        kind: "ORBITER",
        // Thought to have burned up in the Martian atmosphere; it may instead have
        // skipped out into an orbit around the Sun.
        location: "mars",
        description:
          "A three-axis stabilized orbiter equipped with a color imager and an atmospheric sounder.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "kepler",
    name: "Kepler",
    image: "Kepler Space Telescope spacecraft model 2.png",
    discipline: "ASTROPHYSICS",
    status: "COMPLETED",
    lastContact: "2018-11-15",
    endDeclared: "2018-10-30",
    description:
      "A NASA space telescope that used the transit method, measuring decreases in stellar brightness as planets passed in front of their host stars, to discover more than 2,600 exoplanets.",
    sourceUrl: "https://science.nasa.gov/mission/kepler/",
    agencies: ["NASA"],
    destinations: ["heliocentric-orbit"],
    spacecraft: [
      {
        slug: "kepler",
        name: "Kepler",
        catalogueId: "S34380",
        kind: "TELESCOPE",
        location: "heliocentric-orbit",
        horizonsId: "-227",
        description:
          "A photometer featuring a 0.95 m aperture and 95-megapixel camera. Kepler continuously observed a single field of stars for four years before beginning its K2 mission.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "gaia",
    name: "Gaia",
    image: "Gaia spacecraft.jpeg",
    discipline: "ASTROPHYSICS",
    status: "COMPLETED",
    lastContact: "2025-03-27",
    endDeclared: "2025-03-27",
    description:
      "An ESA mission that measured the positions, distances and motions of nearly two billion stars to build the most precise three-dimensional map of the Milky Way.",
    sourceUrl: "https://www.esa.int/Science_Exploration/Space_Science/Gaia",
    agencies: ["ESA"],
    destinations: ["sun-earth-l2"],
    spacecraft: [
      {
        slug: "gaia",
        name: "Gaia",
        catalogueId: "S39479",
        kind: "TELESCOPE",
        // Moved off L2 into an orbit around the Sun when it was retired in 2025.
        location: "heliocentric-orbit",
        horizonsId: "-139479",
        description:
          "Two telescopes feeding a billion-pixel camera. Gaia rotated slowly to survey the entire sky from the Sun–Earth L2 point.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "luna-2",
    name: "Luna 2",
    image: "Luna 1 - 2 Spacecraft.png",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "1959-09-13",
    description:
      "The first spacecraft to reach the surface of a celestial body other than Earth, impacting the Moon approximately one and a half days after launch.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1959-014A",
    agencies: ["USSR"],
    destinations: ["moon"],
    spacecraft: [
      {
        slug: "luna-2",
        name: "Luna 2",
        catalogueId: "S00114",
        // GCAT uses the original Greek-letter designation, 1959 XI 1.
        designator: "1959-014A",
        kind: "IMPACTOR",
        location: "moon",
        description:
          "Spherical probe carrying radiation detectors and a magnetometer, which found that the Moon has no significant magnetic field.",
        powerSource: "BATTERY",
      },
    ],
  },
  {
    slug: "luna-3",
    name: "Luna 3",
    image: "Луна-3 (14562265547).jpg",
    imageCredit: "Memorial Museum of Cosmonautics, Moscow",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "1959-10-22",
    description:
      "The first spacecraft to photograph the far side of the Moon, returning images that covered about 70% of it.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1959-008A",
    agencies: ["USSR"],
    destinations: ["moon"],
    spacecraft: [
      {
        slug: "luna-3",
        name: "Luna 3",
        catalogueId: "S00021",
        // GCAT uses the original Greek-letter designation, 1959 THE 1.
        designator: "1959-008A",
        kind: "FLYBY",
        // Left in a long, looping Earth orbit, which later decayed.
        location: "high-earth-orbit",
        description:
          "A probe that photographed the lunar surface using film, developed the film onboard, and scanned the images for transmission to Earth.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "luna-9",
    name: "Luna 9",
    image: "Luna 9 Musee du Bourget P1010505.JPG",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "1966-02-06",
    description:
      "The first spacecraft to perform a soft landing on the Moon and transmit images from the lunar surface.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1966-006A",
    agencies: ["USSR"],
    destinations: ["moon"],
    spacecraft: [
      {
        slug: "luna-9",
        name: "Luna 9",
        catalogueId: "S01954",
        kind: "LANDER",
        location: "moon",
        description:
          "Cruise stage that delivered a 99 kg landing capsule, cushioned by airbags, to Oceanus Procellarum.",
        // GCAT's total at launch, including the landing capsule.
        launchMassKg: 1583,
      },
    ],
  },
  {
    slug: "surveyor-1",
    name: "Surveyor 1",
    image: "Surveyor NASA lunar lander.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "1967-01-07",
    description:
      "The first American spacecraft to soft-land on the Moon, returning more than 11,000 images from Oceanus Procellarum.",
    sourceUrl: "https://science.nasa.gov/mission/surveyor-1/",
    agencies: ["NASA"],
    destinations: ["moon"],
    spacecraft: [
      {
        slug: "surveyor-1",
        name: "Surveyor 1",
        catalogueId: "S02185",
        kind: "LANDER",
        location: "moon",
        description:
          "Three-legged lander with a television camera, slowed for landing by a solid retro-rocket and three vernier engines.",
        // GCAT's total at launch, including the retro-rocket it dropped
        // before landing.
        launchMassKg: 986,
        powerSource: "SOLAR",
        // GCAT lists JPL, which managed the programme; Hughes built it.
        builders: ["HAC"],
      },
    ],
  },
  {
    slug: "luna-16",
    name: "Luna 16",
    image: "Luna 16.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "1970-09-24",
    description:
      "The first robotic mission to return samples from another celestial body, returning 101 g of lunar regolith from Mare Fecunditatis.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1970-072A",
    agencies: ["USSR"],
    destinations: ["moon"],
    spacecraft: [
      {
        slug: "luna-16",
        name: "Luna 16",
        catalogueId: "S04527",
        kind: "LANDER",
        location: "moon",
        description:
          "Descent stage with a drill arm, topped by an ascent stage that launched a sealed sample capsule back to Earth.",
        // GCAT's total at launch, including the ascent stage and capsule.
        launchMassKg: 5700,
      },
    ],
  },
  {
    slug: "luna-17",
    name: "Luna 17",
    image: "Soviet moonrover.JPG",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "1971-09-14",
    endDeclared: "1971-10-04",
    description:
      "A Soviet mission that landed Lunokhod 1, the first remote-controlled rover on another world, in Mare Imbrium.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1970-095A",
    agencies: ["USSR"],
    destinations: ["moon"],
    spacecraft: [
      {
        slug: "luna-17-lander",
        name: "Luna 17 lander",
        catalogueId: "S04691",
        kind: "LANDER",
        location: "moon",
        description:
          "A descent stage featuring two ramps, allowing the rover to egress in either direction.",
        status: "COMPLETED",
        // GCAT's 2,944 kg is far from the 5,600 kg other sources give for
        // the whole craft, so no mass is shown.
        launchMassKg: null,
      },
      {
        slug: "lunokhod-1",
        name: "Lunokhod 1",
        catalogueId: "A01885",
        kind: "ROVER",
        location: "moon",
        description:
          "An eight-wheeled rover controlled remotely from Earth that traversed approximately 10.5 km over ten months.",
        status: "COMPLETED",
        lastContact: "1971-09-14",
        endDeclared: "1971-10-04",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "lunar-prospector",
    name: "Lunar Prospector",
    image: "Lunar Prospector transparent.png",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "1999-07-31T09:52:02Z",
    description:
      "A NASA orbiter that mapped the Moon's surface composition and detected increased concentrations of hydrogen near both poles, suggesting the presence of water ice in permanently shadowed craters.",
    sourceUrl: "https://science.nasa.gov/mission/lunar-prospector/",
    agencies: ["NASA"],
    destinations: ["moon"],
    spacecraft: [
      {
        slug: "lunar-prospector",
        name: "Lunar Prospector",
        catalogueId: "S25131",
        kind: "ORBITER",
        location: "moon",
        horizonsId: "-25",
        description:
          "A spin-stabilized orbiter featuring three instrument booms and a neutron spectrometer sensitive to hydrogen beneath the lunar surface.",
        powerSource: "SOLAR",
      },
    ],
  },

  {
    slug: "smart-1",
    name: "SMART-1",
    image: "Artist's impression of the SMART-1 mission ESA199399.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "2006-09-03T05:42:22Z",
    endDeclared: "2006-09-03",
    description:
      "ESA's first lunar mission, designed to demonstrate solar-electric propulsion. SMART-1 gradually raised its Earth orbit over 13 months before entering lunar orbit and mapping the Moon's surface.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=2003-043C",
    agencies: ["ESA"],
    destinations: ["moon"],
    spacecraft: [
      {
        slug: "smart-1",
        name: "SMART-1",
        catalogueId: "S27949",
        kind: "ORBITER",
        location: "moon",
        description:
          "A small orbiter propelled by a xenon-fueled Hall-effect thruster.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "kaguya",
    name: "Kaguya (SELENE)",
    image: "月周回衛星「かぐや（SELENE)」の模型.JPG",
    imageCredit: "Hajitaro- at Japanese Wikipedia",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "2009-06-10T18:25:00Z",
    endDeclared: "2009-06-10",
    description:
      "A JAXA lunar orbiter that mapped the Moon's surface, gravity and magnetic field in detail, working with two small sub-satellites.",
    sourceUrl: "https://www.kaguya.jaxa.jp/index_e.htm",
    agencies: ["JAXA"],
    destinations: ["moon"],
    spacecraft: [
      {
        slug: "kaguya",
        name: "Kaguya",
        catalogueId: "S32054",
        kind: "ORBITER",
        location: "moon",
        description:
          "Main orbiter carrying the science instruments and a high-definition television camera.",
        status: "COMPLETED",
        lastContact: "2009-06-10T18:25:00Z",
        endDeclared: "2009-06-10",
        powerSource: "SOLAR",
      },
      {
        slug: "okina",
        name: "Okina",
        catalogueId: "S32055",
        kind: "ORBITER",
        location: "moon",
        description:
          "A communications relay satellite that relayed signals from the main orbiter while it was behind the Moon, enabling measurements of the lunar far side's gravity field.",
        status: "COMPLETED",
        lastContact: "2009-02-12T10:46:00Z",
        powerSource: "SOLAR",
      },
      {
        slug: "ouna",
        name: "Ouna",
        catalogueId: "S32056",
        kind: "ORBITER",
        location: "moon",
        horizonsId: "-39",
        description:
          "Sub-satellite carrying a radio source for precise measurements of the Moon's gravity field.",
        status: "COMPLETED",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "chandrayaan-1",
    name: "Chandrayaan-1",
    image: "Chandrayaan-1-01.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "2009-08-28",
    description:
      "India's first mission to the Moon. Its instruments, including NASA's Moon Mineralogy Mapper, found water molecules across the lunar surface.",
    sourceUrl: "https://www.isro.gov.in/Chandrayaan_1.html",
    agencies: ["ISRO"],
    destinations: ["moon"],
    spacecraft: [
      {
        slug: "chandrayaan-1",
        name: "Chandrayaan-1",
        catalogueId: "S33405",
        kind: "ORBITER",
        location: "moon",
        horizonsId: "-86",
        description:
          "Cube-shaped orbiter carrying eleven science instruments, five from India and six from abroad.",
        status: "COMPLETED",
        lastContact: "2009-08-28",
        powerSource: "SOLAR",
      },
      {
        slug: "moon-impact-probe",
        name: "Moon Impact Probe",
        catalogueId: "A07423",
        kind: "IMPACTOR",
        location: "moon",
        description:
          "A small probe released from the orbiter to impact near the lunar south pole, collecting measurements of the Moon's tenuous atmosphere during its descent.",
        status: "COMPLETED",
        lastContact: "2008-11-14T15:01:00Z",
        powerSource: "BATTERY",
      },
    ],
  },
  {
    slug: "lunar-reconnaissance-orbiter",
    name: "Lunar Reconnaissance Orbiter",
    image: "Lunar Reconnaissance Orbiter 001.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "ACTIVE",
    description:
      "A NASA orbiter that has mapped the Moon in detail since 2009, imaging the Apollo landing sites and measuring temperatures in permanently shadowed craters.",
    sourceUrl: "https://science.nasa.gov/mission/lro/",
    agencies: ["NASA"],
    destinations: ["moon"],
    spacecraft: [
      {
        slug: "lunar-reconnaissance-orbiter",
        name: "Lunar Reconnaissance Orbiter",
        catalogueId: "S35315",
        kind: "ORBITER",
        location: "moon",
        horizonsId: "-85",
        description:
          "An orbiter featuring seven instruments, including a camera capable of resolving surface features approximately 0.5 m across.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "change-3",
    name: "Chang'e 3",
    image: "Yutu rover.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "ACTIVE",
    description:
      "A CNSA mission that made the first soft landing on the Moon since 1976, setting down in Mare Imbrium with the Yutu rover.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=2013-070A",
    agencies: ["CNSA"],
    destinations: ["moon"],
    spacecraft: [
      {
        slug: "change-3-lander",
        name: "Chang'e 3 lander",
        catalogueId: "S39458",
        kind: "LANDER",
        location: "moon",
        description:
          "Stationary lander carrying a near-ultraviolet telescope that observed from the lunar surface for years.",
        status: "ACTIVE",
        powerSource: "SOLAR",
      },
      {
        slug: "yutu",
        name: "Yutu",
        catalogueId: "A08071",
        kind: "ROVER",
        location: "moon",
        description:
          "A six-wheeled rover equipped with ground-penetrating radar. Although Yutu ceased traversing the surface after its second lunar day, it continued to return data for more than two years.",
        status: "COMPLETED",
        lastContact: "2016-07-31",
        endDeclared: "2016-08-03",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "change-5",
    name: "Chang'e 5",
    image: "Chang-e-5-assembly-CG-1-Cropped.jpg",
    imageCredit: "China News Service",
    discipline: "PLANETARY_SCIENCE",
    status: "ACTIVE",
    description:
      "A CNSA mission that returned 1,731 grams of lunar samples from Oceanus Procellarum in December 2020, the first brought back since 1976.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=2020-087A",
    agencies: ["CNSA"],
    destinations: ["moon"],
    spacecraft: [
      {
        slug: "change-5-orbiter",
        name: "Chang'e 5 orbiter",
        catalogueId: "S47097",
        kind: "ORBITER",
        // Went to the Sun–Earth L1 point after the sample return, then back to an
        // orbit around the Moon.
        location: "moon",
        description:
          "Orbiter that carried the return capsule back to Earth, then went on to an extended mission at the Sun–Earth L1 point and in a distant lunar orbit.",
        status: "ACTIVE",
        powerSource: "SOLAR",
      },
      {
        slug: "change-5-lander",
        name: "Chang'e 5 lander",
        catalogueId: "A09653",
        kind: "LANDER",
        location: "moon",
        description:
          "A lander that collected samples using a drill and scoop and served as the launch platform for the ascent vehicle, which transported the samples to lunar orbit.",
        status: "COMPLETED",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "slim",
    name: "SLIM",
    image: "SLIM half scale model (close cropped).png",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "2024-04-29",
    endDeclared: "2024-08-23",
    description:
      "Japan's first lunar lander, which demonstrated precision landing technology by touching down within approximately 55 m of its target near Shioli crater. Despite landing in an unintended orientation, SLIM survived three lunar nights.",
    sourceUrl: "https://global.jaxa.jp/projects/sas/slim/",
    agencies: ["JAXA"],
    destinations: ["moon"],
    spacecraft: [
      {
        slug: "slim",
        name: "SLIM",
        catalogueId: "S57803",
        kind: "LANDER",
        location: "moon",
        horizonsId: "-240",
        description:
          "A lightweight lander that used images of lunar craters and onboard maps for navigation. SLIM deployed two small rovers shortly before landing.",
        powerSource: "SOLAR",
        // GCAT lists JAXA, the operator; Mitsubishi Electric built it.
        builders: ["MELCO"],
      },
    ],
  },
  {
    slug: "beresheet",
    name: "Beresheet",
    image: "Beresheet model on Habima Square 20190222 01.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "FAILED",
    lastContact: "2019-04-11T19:23:00Z",
    endDeclared: "2019-04-11",
    description:
      "The first privately funded mission to attempt a Moon landing, built by the Israeli non-profit SpaceIL with Israel Aerospace Industries. A main-engine failure during descent caused it to crash.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=2019-009B",
    agencies: ["SpaceIL"],
    destinations: ["moon"],
    spacecraft: [
      {
        slug: "beresheet",
        name: "Beresheet",
        catalogueId: "S44049",
        kind: "LANDER",
        location: "moon",
        description:
          "Compact four-legged lander that carried a magnetometer and a NASA laser retroreflector.",
        powerSource: "SOLAR",
      },
    ],
  },

  {
    slug: "im-1",
    name: "IM-1",
    image: "Intuitive Machines’ Nova-C lunar lander (IM 00309).jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "2024-02-29",
    description:
      "The first commercial mission to soft-land on the Moon and the first American lunar landing since Apollo 17 in 1972. Odysseus tipped over during touchdown but transmitted data for nearly a week.",
    agencies: [
      "Intuitive Machines",
      { agency: "NASA", role: "CLPS customer" },
    ],
    destinations: ["moon"],
    spacecraft: [
      {
        slug: "odysseus",
        name: "Odysseus",
        catalogueId: "S58963",
        kind: "LANDER",
        location: "moon",
        description:
          "Intuitive Machines' first Nova-C lander, featuring a main engine that used liquid methane and liquid oxygen as propellants.",
        powerSource: "SOLAR",
      },
    ],
  },

  {
    slug: "change-6",
    name: "Chang'e 6",
    discipline: "PLANETARY_SCIENCE",
    status: "ACTIVE",
    description:
      "A CNSA mission that returned the first samples from the far side of the Moon, collecting approximately 1,935 g of material from the South Pole–Aitken basin in June 2024.",
    agencies: ["CNSA"],
    destinations: ["moon"],
    spacecraft: [
      {
        slug: "change-6-orbiter",
        name: "Chang'e 6 orbiter",
        catalogueId: "S59627",
        kind: "ORBITER",
        // Went on to the Sun–Earth L2 point after releasing the return
        // capsule. CNSA hasn't said what it has done since.
        location: "sun-earth-l2",
        description:
          "Orbiter that docked with the ascent vehicle in lunar orbit and carried the sample return capsule back to Earth.",
        status: "ACTIVE",
        powerSource: "SOLAR",
      },
      {
        slug: "change-6-lander",
        name: "Chang'e 6 lander",
        catalogueId: "A11201",
        kind: "LANDER",
        location: "moon",
        description:
          "A lander that used a scoop and drill to collect samples in the Apollo basin before launching them into lunar orbit.",
        status: "COMPLETED",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "mariner-10",
    name: "Mariner 10",
    image: "NASM-A19830006000-NASM2019-01579.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "1975-03-24T12:21:00Z",
    endDeclared: "1975-03-24",
    description:
      "The first spacecraft to visit Mercury and the first to use a planetary gravity assist to reach another planet, performing a flyby of Venus en route. Mariner 10 performed three Mercury flybys and imaged nearly half of the planet's surface.",
    sourceUrl: "https://science.nasa.gov/mission/mariner-10/",
    agencies: ["NASA"],
    destinations: ["venus", "mercury"],
    spacecraft: [
      {
        slug: "mariner-10",
        name: "Mariner 10",
        catalogueId: "S06919",
        kind: "FLYBY",
        location: "heliocentric-orbit",
        description:
          "A three-axis stabilized spacecraft equipped with two television cameras and a sunshade to protect against solar heating near Mercury.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "messenger",
    name: "MESSENGER",
    image: "MESSENGER - spacecraft at mercury - atmercury lg.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "2015-04-30",
    endDeclared: "2015-04-30",
    description:
      "The first spacecraft to orbit Mercury. Over four years it mapped the whole planet and found water ice in permanently shadowed craters near the poles.",
    sourceUrl: "https://science.nasa.gov/mission/messenger/",
    agencies: ["NASA"],
    destinations: ["mercury"],
    spacecraft: [
      {
        slug: "messenger",
        name: "MESSENGER",
        catalogueId: "S28391",
        kind: "ORBITER",
        location: "mercury",
        horizonsId: "-236",
        description:
          "Orbiter that worked behind a ceramic-cloth sunshade, carrying seven instruments and a radio science experiment.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "bepicolombo",
    name: "BepiColombo",
    image: "BepiColombo stack cropped.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "ACTIVE",
    description:
      "A joint ESA and JAXA mission carrying two orbiters to Mercury via an eight-year cruise that includes flybys of Earth, Venus, and Mercury.",
    sourceUrl:
      "https://www.esa.int/Science_Exploration/Space_Science/BepiColombo",
    agencies: ["ESA", { agency: "JAXA", role: "partner" }],
    destinations: ["mercury"],
    spacecraft: [
      {
        slug: "bepicolombo-mpo",
        name: "Mercury Planetary Orbiter",
        catalogueId: "S43653",
        kind: "ORBITER",
        location: "mercury",
        horizonsId: "-121",
        description:
          "ESA's orbiter, built to study Mercury's surface and interior from a low orbit.",
        status: "ACTIVE",
        powerSource: "SOLAR",
      },
      {
        slug: "mio",
        name: "Mio",
        catalogueId: "A09204",
        kind: "ORBITER",
        // Rides on the BepiColombo stack until arrival; Horizons lists it under the
        // same entry.
        location: "mercury",
        horizonsId: "-121",
        description:
          "JAXA's spin-stabilized orbiter, designed to study Mercury's magnetic field and its interaction with the solar wind.",
        status: "ACTIVE",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "mariner-2",
    name: "Mariner 2",
    image: "Mariner 2 Engineering Model.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "1963-01-03",
    description:
      "The first spacecraft to perform a successful planetary flyby and return data. Measurements from its Venus flyby revealed extremely high surface temperatures beneath the planet's clouds.",
    sourceUrl: "https://science.nasa.gov/mission/mariner-2/",
    agencies: ["NASA"],
    destinations: ["venus"],
    spacecraft: [
      {
        slug: "mariner-2",
        name: "Mariner 2",
        catalogueId: "S00374",
        // GCAT uses the original Greek-letter designation, 1962 A RHO 1.
        designator: "1962-041A",
        kind: "FLYBY",
        location: "heliocentric-orbit",
        horizonsId: "-2",
        description:
          "Probe based on the Ranger lunar design, with microwave and infrared radiometers to scan Venus during the flyby.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "venera-9",
    name: "Venera 9",
    image: "Venera 9 Space Probe 01.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "1976-03-22",
    description:
      "A Soviet mission whose lander returned the first images from the surface of another planet, while its carrier became the first spacecraft to orbit Venus.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1975-050A",
    agencies: ["USSR"],
    destinations: ["venus"],
    spacecraft: [
      {
        slug: "venera-9-orbiter",
        name: "Venera 9 orbiter",
        catalogueId: "S07915",
        kind: "ORBITER",
        location: "venus",
        description:
          "Orbiter that relayed the lander's signals and then studied Venus's clouds and upper atmosphere.",
        status: "COMPLETED",
        lastContact: "1976-03-22",
        powerSource: "SOLAR",
      },
      {
        slug: "venera-9-lander",
        name: "Venera 9 lander",
        catalogueId: "S08411",
        kind: "LANDER",
        location: "venus",
        description:
          "A lander that operated for 53 minutes on Venus' surface and transmitted a black-and-white panorama of the surrounding terrain.",
        status: "COMPLETED",
        lastContact: "1975-10-22",
        // GCAT's total at launch, including the entry shell.
        launchMassKg: 1560,
        powerSource: "BATTERY",
      },
    ],
  },

  {
    slug: "venera-13",
    name: "Venera 13",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    description:
      "A Soviet mission whose lander returned the first color panoramas and sound recordings from the surface of Venus and analyzed the composition of a rock sample.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1981-106D",
    agencies: ["USSR"],
    destinations: ["venus"],
    spacecraft: [
      {
        slug: "venera-13-bus",
        name: "Venera 13 flyby bus",
        catalogueId: "S12927",
        kind: "FLYBY",
        location: "heliocentric-orbit",
        description:
          "Flyby spacecraft that relayed the lander's images and science data to Earth before continuing on in orbit around the Sun.",
        status: "COMPLETED",
        // Its last data came in April 1983; sources disagree on the day.
        powerSource: "SOLAR",
      },
      {
        slug: "venera-13-lander",
        name: "Venera 13 lander",
        catalogueId: "S15599",
        kind: "LANDER",
        location: "venus",
        description:
          "A lander equipped with two panoramic cameras, a microphone, and a drill. Designed to operate for 32 minutes, Venera 13 transmitted data for 127 minutes.",
        status: "COMPLETED",
        lastContact: "1982-03-01",
        // GCAT's total at launch, including the entry shell.
        launchMassKg: 1645,
        powerSource: "BATTERY",
      },
    ],
  },
  {
    slug: "vega-1",
    name: "Vega 1",
    image: "Vega model - Udvar-Hazy Center.JPG",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "1987-01-30",
    description:
      "A Soviet-led international mission that deployed a lander and an atmospheric balloon at Venus before performing a flyby of Halley's Comet at a distance of approximately 9,000 km.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1984-125A",
    agencies: ["USSR"],
    destinations: ["venus", "halley"],
    spacecraft: [
      {
        slug: "vega-1",
        name: "Vega 1",
        catalogueId: "S15432",
        kind: "FLYBY",
        location: "heliocentric-orbit",
        description:
          "A three-axis stabilized spacecraft that delivered the Venus lander and balloon before imaging the nucleus of Halley's Comet.",
        status: "COMPLETED",
        lastContact: "1987-01-30",
        powerSource: "SOLAR",
      },
      {
        slug: "vega-1-lander",
        name: "Vega 1 lander",
        catalogueId: "S15858",
        kind: "LANDER",
        location: "venus",
        description:
          "A lander that measured Venus' atmosphere during descent. Premature activation of its surface experiments resulted in limited data from the surface.",
        status: "COMPLETED",
        lastContact: "1985-06-11",
        powerSource: "BATTERY",
      },
      {
        slug: "vega-1-balloon",
        name: "Vega 1 balloon",
        catalogueId: "S15859",
        kind: "ATMOSPHERIC_PROBE",
        location: "venus",
        description:
          "A helium-filled balloon that operated at an altitude of approximately 54 km within Venus' atmosphere for nearly two days and was tracked by radio telescopes on Earth.",
        status: "COMPLETED",
        lastContact: "1985-06-13",
        powerSource: "BATTERY",
      },
    ],
  },
  {
    slug: "magellan",
    name: "Magellan",
    image: "Magellan at Kennedy Space Center.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "1994-10-13T10:05:00Z",
    endDeclared: "1994-10-13",
    description:
      "A NASA orbiter that used radar to map 98% of Venus' surface in detail through the planet's dense cloud cover.",
    sourceUrl: "https://science.nasa.gov/mission/magellan/",
    agencies: ["NASA"],
    destinations: ["venus"],
    spacecraft: [
      {
        slug: "magellan",
        name: "Magellan",
        catalogueId: "S19969",
        kind: "ORBITER",
        location: "venus",
        description:
          "Orbiter built largely from spare Voyager and Galileo parts, using its 3.7 m dish for both radar mapping and communications.",
        // GCAT's total at launch, including the solid motor that put it
        // into orbit around Venus.
        launchMassKg: 3348,
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "venus-express",
    name: "Venus Express",
    image: "Venus Express in orbit (crop).jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "2015-01-18",
    endDeclared: "2014-12-16",
    description:
      "ESA's first mission to Venus, which studied the planet's atmosphere and clouds from orbit for eight years, far beyond its planned 500 days.",
    sourceUrl:
      "https://www.esa.int/Science_Exploration/Space_Science/Venus_Express",
    agencies: ["ESA"],
    destinations: ["venus"],
    spacecraft: [
      {
        slug: "venus-express",
        name: "Venus Express",
        catalogueId: "S28901",
        kind: "ORBITER",
        location: "venus",
        horizonsId: "-248",
        description:
          "Orbiter built on the Mars Express design, reusing spare instruments from Mars Express and Rosetta.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "akatsuki",
    name: "Akatsuki",
    image: "Akatsuki-1.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    endDeclared: "2025-09-18",
    description:
      "A JAXA orbiter that studied Venus' weather and atmospheric circulation. Following an unsuccessful orbital insertion attempt in 2010, Akatsuki successfully entered orbit around Venus five years later.",
    sourceUrl: "https://global.jaxa.jp/projects/sas/planet_c/",
    agencies: ["JAXA"],
    destinations: ["venus"],
    spacecraft: [
      {
        slug: "akatsuki",
        name: "Akatsuki",
        catalogueId: "S36576",
        kind: "ORBITER",
        location: "venus",
        horizonsId: "-5",
        description:
          "Orbiter with five cameras observing at wavelengths from ultraviolet to infrared, each sensitive to a different layer of cloud.",
        powerSource: "SOLAR",
        // GCAT lists ISAS/JAXA, the operator; NEC built the spacecraft.
        builders: ["NECT"],
      },
    ],
  },
  {
    slug: "pioneer-10",
    name: "Pioneer 10",
    image: "Pioneer 10 (18427352949).jpg",
    imageCredit: "NASA",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "2003-01-23",
    endDeclared: "1997-03-31",
    description:
      "The first spacecraft to cross the asteroid belt and fly past Jupiter, and the first sent on a path out of the Solar System.",
    sourceUrl: "https://science.nasa.gov/mission/pioneer-10/",
    agencies: ["NASA"],
    destinations: ["jupiter"],
    spacecraft: [
      {
        slug: "pioneer-10",
        name: "Pioneer 10",
        catalogueId: "S05860",
        kind: "FLYBY",
        // Leaving the solar system.
        location: "heliocentric-orbit",
        horizonsId: "-23",
        description:
          "A spin-stabilized spacecraft featuring a 2.7 m dish antenna, four radioisotope generators, and a plaque intended for potential discoverers of the spacecraft.",
        powerSource: "RADIOISOTOPE",
      },
    ],
  },
  {
    slug: "pioneer-11",
    name: "Pioneer 11",
    image: "An artist's impression of a Pioneer spacecraft on its way to interstellar space.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "1995-11-24",
    endDeclared: "1995-09-30",
    description:
      "The second spacecraft to fly past Jupiter and the first to reach Saturn, passing within 21,000 km of its cloud tops in 1979.",
    sourceUrl: "https://science.nasa.gov/mission/pioneer-11/",
    agencies: ["NASA"],
    destinations: ["jupiter", "saturn"],
    spacecraft: [
      {
        slug: "pioneer-11",
        name: "Pioneer 11",
        catalogueId: "S06421",
        kind: "FLYBY",
        // Leaving the solar system.
        location: "heliocentric-orbit",
        horizonsId: "-24",
        description:
          "Twin of Pioneer 10, with an added magnetometer for measuring strong magnetic fields.",
        powerSource: "RADIOISOTOPE",
      },
    ],
  },
  {
    slug: "galileo",
    name: "Galileo",
    image: "Artwork Galileo-Io-Jupiter.JPG",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "2003-09-21",
    endDeclared: "2003-09-21",
    description:
      "The first spacecraft to orbit Jupiter, studying the planet and its moons for eight years and finding evidence of an ocean beneath Europa's ice. On the way it made the first flyby of an asteroid.",
    sourceUrl: "https://science.nasa.gov/mission/galileo/",
    agencies: ["NASA"],
    destinations: ["jupiter", "gaspra", "ida"],
    spacecraft: [
      {
        slug: "galileo-orbiter",
        name: "Galileo orbiter",
        catalogueId: "S20298",
        kind: "ORBITER",
        location: "jupiter",
        horizonsId: "-77",
        description:
          "A spin-stabilized orbiter with a despun platform for its cameras. Following a failure to deploy its high-gain antenna, Galileo transmitted data to Earth via its low-gain antenna.",
        status: "COMPLETED",
        lastContact: "2003-09-21",
        endDeclared: "2003-09-21",
        powerSource: "RADIOISOTOPE",
      },
      {
        slug: "galileo-probe",
        name: "Galileo probe",
        catalogueId: "A04746",
        kind: "ATMOSPHERIC_PROBE",
        location: "jupiter",
        description:
          "An atmospheric entry probe that entered Jupiter's atmosphere at 47 km/s and transmitted data for 58 minutes during descent.",
        status: "COMPLETED",
        lastContact: "1995-12-07",
        // GCAT's total at launch, including the heat shield.
        launchMassKg: 339,
        dryMassKg: null,
        powerSource: "BATTERY",
      },
    ],
  },
  {
    slug: "new-horizons",
    name: "New Horizons",
    image: "New Horizons spacecraft model 1.png",
    discipline: "PLANETARY_SCIENCE",
    status: "ACTIVE",
    description:
      "The first spacecraft to explore Pluto, performing a flyby of the dwarf planet and its moon Charon in July 2015 before flying past the Kuiper Belt object Arrokoth, the most distant world ever visited by a spacecraft.",
    sourceUrl: "https://science.nasa.gov/mission/new-horizons/",
    agencies: ["NASA"],
    destinations: ["jupiter", "pluto", "arrokoth"],
    spacecraft: [
      {
        slug: "new-horizons",
        name: "New Horizons",
        catalogueId: "S28928",
        kind: "FLYBY",
        // Leaving the solar system through the Kuiper belt.
        location: "heliocentric-orbit",
        horizonsId: "-98",
        description:
          "Piano-sized probe with seven instruments and a radioisotope generator, launched on the fastest trajectory of any spacecraft leaving Earth.",
        powerSource: "RADIOISOTOPE",
      },
    ],
  },
  {
    slug: "juno",
    name: "Juno",
    image: "Juno spacecraft model 1.png",
    discipline: "PLANETARY_SCIENCE",
    status: "ACTIVE",
    description:
      "A NASA orbiter studying Jupiter's interior, magnetic field, and polar regions from a highly elliptical polar orbit. Juno is the first solar-powered spacecraft to operate at Jupiter.",
    sourceUrl: "https://science.nasa.gov/mission/juno/",
    agencies: ["NASA"],
    destinations: ["jupiter"],
    spacecraft: [
      {
        slug: "juno",
        name: "Juno",
        catalogueId: "S37773",
        kind: "ORBITER",
        location: "jupiter",
        horizonsId: "-61",
        description:
          "A spin-stabilized orbiter featuring three 9 m solar arrays and a titanium vault to shield its electronics from Jupiter's radiation environment.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "juice",
    name: "JUICE",
    image: "Juice launch kit cover close-up.png",
    discipline: "PLANETARY_SCIENCE",
    status: "ACTIVE",
    description:
      "An ESA mission en route to Jupiter to study three of its icy moons — Ganymede, Callisto, and Europa. JUICE is expected to become the first spacecraft to orbit a moon other than Earth's.",
    sourceUrl: "https://www.esa.int/Science_Exploration/Space_Science/Juice",
    agencies: ["ESA"],
    destinations: ["jupiter", "ganymede"],
    spacecraft: [
      {
        slug: "juice",
        name: "JUICE",
        catalogueId: "S56176",
        kind: "ORBITER",
        // Orbits Jupiter first and moves to Ganymede later.
        location: "jupiter",
        horizonsId: "-28",
        description:
          "An orbiter equipped with ten instruments and 85 square meters of solar arrays to generate sufficient power at Jupiter.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "europa-clipper",
    name: "Europa Clipper",
    image: "Europa Clipper spacecraft model.png",
    discipline: "PLANETARY_SCIENCE",
    status: "ACTIVE",
    description:
      "A NASA mission en route to Jupiter that will perform dozens of flybys of Europa to investigate whether the moon's subsurface ocean could support life.",
    sourceUrl: "https://science.nasa.gov/mission/europa-clipper/",
    agencies: ["NASA"],
    destinations: ["europa"],
    spacecraft: [
      {
        slug: "europa-clipper",
        name: "Europa Clipper",
        catalogueId: "S61507",
        kind: "ORBITER",
        // Orbits Jupiter and studies Europa on repeated flybys.
        location: "jupiter",
        horizonsId: "-159",
        description:
          "NASA's largest spacecraft built for a planetary science mission, spanning more than 30 m with its solar arrays deployed.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "mariner-4",
    name: "Mariner 4",
    image: "Mariner 4 1304 1964novembemariner4.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "1967-12-21",
    description:
      "The first spacecraft to return close-up images of another planet, transmitting 21 images of Mars' cratered surface following its July 1965 flyby.",
    sourceUrl: "https://science.nasa.gov/mission/mariner-4/",
    agencies: ["NASA"],
    destinations: ["mars"],
    spacecraft: [
      {
        slug: "mariner-4",
        name: "Mariner 4",
        catalogueId: "S00938",
        kind: "FLYBY",
        location: "heliocentric-orbit",
        description:
          "A spacecraft featuring a television camera mounted on a scan platform and a tape recorder that stored images for transmission over several days.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "mariner-9",
    name: "Mariner 9",
    image: "Mariner09.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "1972-10-27",
    description:
      "The first spacecraft to orbit another planet. Following a global dust storm on Mars, Mariner 9 mapped the planet's surface, revealing its volcanoes, canyons, and dry riverbeds.",
    sourceUrl: "https://science.nasa.gov/mission/mariner-9/",
    agencies: ["NASA"],
    destinations: ["mars"],
    spacecraft: [
      {
        slug: "mariner-9",
        name: "Mariner 9",
        catalogueId: "S05261",
        kind: "ORBITER",
        location: "mars",
        description:
          "Orbiter that returned 7,329 images, covering the whole planet and its two moons.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "mars-3",
    name: "Mars 3",
    image: "Mars 3 Space Probe 2.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    endDeclared: "1972-08-22",
    description:
      "A Soviet mission consisting of an orbiter and lander. The lander performed the first soft landing on Mars but ceased transmitting after approximately 20 seconds, while the orbiter returned data for eight months.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1971-049A",
    agencies: ["USSR"],
    destinations: ["mars"],
    spacecraft: [
      {
        slug: "mars-3-orbiter",
        name: "Mars 3 orbiter",
        catalogueId: "S05252",
        kind: "ORBITER",
        location: "mars",
        description:
          "An orbiter that studied the Martian surface and atmosphere, although a global dust storm at the time of arrival obscured much of the surface.",
        status: "COMPLETED",
        endDeclared: "1972-08-22",
        powerSource: "SOLAR",
      },
      {
        slug: "mars-3-lander",
        name: "Mars 3 lander",
        catalogueId: "S05667",
        kind: "LANDER",
        location: "mars",
        description:
          "Lander that reached the surface by aerobraking, parachute and retro-rockets. It carried a small tethered rover that was never deployed.",
        status: "FAILED",
        lastContact: "1971-12-02",
        // GCAT's total at launch, including the entry shell.
        launchMassKg: 1210,
        dryMassKg: null,
        powerSource: "BATTERY",
      },
    ],
  },
  {
    slug: "viking-1",
    name: "Viking 1",
    image: "Viking spacecraft.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "1982-11-11",
    description:
      "The first American mission to successfully land on Mars and the first to operate there for several years. The orbiter mapped the Martian surface, while the lander investigated the soil for evidence of life.",
    sourceUrl: "https://science.nasa.gov/mission/viking-1/",
    agencies: ["NASA"],
    destinations: ["mars"],
    spacecraft: [
      {
        slug: "viking-1-orbiter",
        name: "Viking 1 orbiter",
        catalogueId: "S08108",
        kind: "ORBITER",
        location: "mars",
        description:
          "Orbiter that carried the lander to Mars, surveyed landing sites and relayed the lander's data to Earth.",
        status: "COMPLETED",
        lastContact: "1980-08-17",
        powerSource: "SOLAR",
      },
      {
        slug: "viking-1-lander",
        name: "Viking 1 lander",
        catalogueId: "S09024",
        kind: "LANDER",
        location: "mars",
        description:
          "Lander with a robotic arm, a weather station and three biology experiments, which worked on Chryse Planitia for more than six years.",
        status: "COMPLETED",
        lastContact: "1982-11-11",
        powerSource: "RADIOISOTOPE",
      },
    ],
  },

  {
    slug: "viking-2",
    name: "Viking 2",
    image: "KSC-75p-110 (101-KSC-75P-110).jpg",
    imageCredit: "NASA",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "1980-04-11",
    description:
      "The second of NASA's two Viking missions, which landed in Utopia Planitia approximately 6,500 km from Viking 1. Both landers conducted identical experiments to search for evidence of life in the Martian soil.",
    sourceUrl: "https://science.nasa.gov/mission/viking-2/",
    agencies: ["NASA"],
    destinations: ["mars"],
    spacecraft: [
      {
        slug: "viking-2-orbiter",
        name: "Viking 2 orbiter",
        catalogueId: "S08199",
        kind: "ORBITER",
        location: "mars",
        description:
          "Orbiter that surveyed potential landing sites, relayed data from the lander, and returned close-up images of Mars' smaller moon, Deimos.",
        status: "COMPLETED",
        lastContact: "1978-07-25",
        powerSource: "SOLAR",
      },
      {
        slug: "viking-2-lander",
        name: "Viking 2 lander",
        catalogueId: "S09408",
        kind: "LANDER",
        location: "mars",
        description:
          "A nuclear-powered lander equipped with two cameras and a robotic arm. Viking 2 photographed seasonal frost at its landing site.",
        status: "COMPLETED",
        lastContact: "1980-04-11",
        powerSource: "RADIOISOTOPE",
      },
    ],
  },
  {
    slug: "mars-pathfinder",
    name: "Mars Pathfinder",
    image: "Mars Pathfinder Lander preparations.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "1997-09-27T10:23:00Z",
    endDeclared: "1998-03-10",
    description:
      "A NASA technology demonstration that landed on Mars cushioned by airbags and delivered Sojourner, the first rover to operate on another planet.",
    sourceUrl: "https://science.nasa.gov/mission/mars-pathfinder/",
    agencies: ["NASA"],
    destinations: ["mars"],
    spacecraft: [
      {
        slug: "mars-pathfinder-lander",
        name: "Pathfinder lander",
        catalogueId: "S24667",
        kind: "LANDER",
        location: "mars",
        horizonsId: "-530",
        description:
          "A lander that deployed its petal-like platforms following an airbag-assisted landing, equipped with a stereo camera and meteorological instruments.",
        status: "COMPLETED",
        lastContact: "1997-09-27T10:23:00Z",
        endDeclared: "1998-03-10",
        powerSource: "SOLAR",
      },
      {
        slug: "sojourner",
        name: "Sojourner",
        catalogueId: "A05947",
        kind: "ROVER",
        location: "mars",
        description:
          "A microwave-oven-sized, six-wheeled rover that analyzed rocks near the lander for 83 Martian days, well beyond its planned seven-day mission.",
        status: "COMPLETED",
        lastContact: "1997-09-27T10:23:00Z",
        endDeclared: "1998-03-10",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "mars-global-surveyor",
    name: "Mars Global Surveyor",
    image: "Mars global surveyor.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "2006-11-05",
    description:
      "A NASA orbiter that mapped Mars for nine years, charting its topography and magnetic field and finding gullies that suggested recent liquid water.",
    sourceUrl: "https://science.nasa.gov/mission/mars-global-surveyor/",
    agencies: ["NASA"],
    destinations: ["mars"],
    spacecraft: [
      {
        slug: "mars-global-surveyor",
        name: "Mars Global Surveyor",
        catalogueId: "S24648",
        kind: "ORBITER",
        location: "mars",
        description:
          "Orbiter carrying a camera, a laser altimeter, a thermal spectrometer and a magnetometer, built largely from spares of the lost Mars Observer.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "mars-odyssey",
    name: "2001 Mars Odyssey",
    image: "Mars Odyssey spacecraft model.png",
    discipline: "PLANETARY_SCIENCE",
    status: "ACTIVE",
    description:
      "NASA's longest-serving Mars orbiter, which mapped the planet's surface chemistry, found vast deposits of buried water ice and has relayed data for every rover since Spirit.",
    sourceUrl: "https://science.nasa.gov/mission/odyssey/",
    agencies: ["NASA"],
    destinations: ["mars"],
    spacecraft: [
      {
        slug: "mars-odyssey",
        name: "2001 Mars Odyssey",
        catalogueId: "S26734",
        kind: "ORBITER",
        location: "mars",
        horizonsId: "-53",
        description:
          "Orbiter carrying a thermal imaging camera and a gamma-ray spectrometer on a 6 m boom.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "mars-express",
    name: "Mars Express",
    image: "Mars-express-volcanoes-sm.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "ACTIVE",
    description:
      "ESA's first mission to another planet. Its orbiter has studied Mars since 2003, finding water ice at the south pole and signs of liquid water beneath it.",
    sourceUrl:
      "https://www.esa.int/Science_Exploration/Space_Science/Mars_Express",
    agencies: ["ESA"],
    destinations: ["mars"],
    spacecraft: [
      {
        slug: "mars-express",
        name: "Mars Express",
        catalogueId: "S27816",
        kind: "ORBITER",
        location: "mars",
        horizonsId: "-41",
        description:
          "An orbiter equipped with a stereo camera and ground-penetrating radar capable of probing several kilometers beneath Mars' surface.",
        status: "ACTIVE",
        powerSource: "SOLAR",
      },
      {
        slug: "beagle-2",
        name: "Beagle 2",
        catalogueId: "A06833",
        kind: "LANDER",
        location: "mars",
        description:
          "A British-built lander that reached the Martian surface but failed to establish communications. Images acquired 11 years later showed that its solar panels had only partially deployed.",
        status: "FAILED",
        lastContact: "2003-12-19",
        endDeclared: "2004-02-06",
        powerSource: "SOLAR",
        // GCAT also lists Martin-Baker, which supplied the landing system.
        builders: ["ASTT"],
      },
    ],
  },
  {
    slug: "spirit",
    name: "Spirit",
    image: "KSC-03PD-0786.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "2010-03-22",
    endDeclared: "2011-05-25",
    description:
      "One of NASA's twin Mars Exploration Rovers, which explored Gusev crater for more than six years and found evidence that hot water once flowed there.",
    sourceUrl: "https://science.nasa.gov/mission/mer-spirit/",
    agencies: ["NASA"],
    destinations: ["mars"],
    spacecraft: [
      {
        slug: "spirit",
        name: "Spirit",
        catalogueId: "S27827",
        kind: "ROVER",
        location: "mars",
        horizonsId: "-254",
        description:
          "Golf-cart-sized, six-wheeled rover with a panoramic camera and a robotic arm for studying rocks up close.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "opportunity",
    name: "Opportunity",
    image: "NASA Mars Rover.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "2018-06-10",
    endDeclared: "2019-02-13",
    description:
      "One of NASA's twin Mars Exploration Rovers, designed for a 90-day mission. Opportunity traversed more than 45 km across Meridiani Planum over 14 years and discovered minerals that form in the presence of water.",
    sourceUrl: "https://science.nasa.gov/mission/mer-opportunity/",
    agencies: ["NASA"],
    destinations: ["mars"],
    spacecraft: [
      {
        slug: "opportunity",
        name: "Opportunity",
        catalogueId: "S27849",
        kind: "ROVER",
        location: "mars",
        horizonsId: "-253",
        description:
          "The twin of Spirit, Opportunity operated until a global dust storm prevented its solar arrays from receiving sufficient sunlight.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "mars-reconnaissance-orbiter",
    name: "Mars Reconnaissance Orbiter",
    image: "Mars Reconnaissance Orbiter, front view, artist's concept (PIA07245).jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "ACTIVE",
    description:
      "A NASA orbiter that has studied Mars since 2006 with the most powerful camera ever sent to another planet, and relays most of the data from the rovers on the surface.",
    sourceUrl: "https://science.nasa.gov/mission/mars-reconnaissance-orbiter/",
    agencies: ["NASA"],
    destinations: ["mars"],
    spacecraft: [
      {
        slug: "mars-reconnaissance-orbiter",
        name: "Mars Reconnaissance Orbiter",
        catalogueId: "S28788",
        kind: "ORBITER",
        location: "mars",
        horizonsId: "-74",
        description:
          "An orbiter featuring a 3 m dish antenna and a high-resolution telescopic camera capable of resolving surface features comparable in size to a kitchen table.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "phoenix",
    name: "Phoenix",
    image: "Phoenix landing.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "2008-11-02",
    endDeclared: "2008-11-10",
    description:
      "A NASA lander that touched down in the northern polar region of Mars, excavated Martian soil, and confirmed the presence of water ice just beneath the surface.",
    sourceUrl: "https://science.nasa.gov/mission/mars-phoenix/",
    agencies: ["NASA"],
    destinations: ["mars"],
    spacecraft: [
      {
        slug: "phoenix",
        name: "Phoenix",
        catalogueId: "S32003",
        kind: "LANDER",
        location: "mars",
        horizonsId: "-84",
        description:
          "A stationary lander featuring a 2.4 m robotic arm, ovens, and a wet chemistry laboratory for analyzing soil samples.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "mars-science-laboratory",
    name: "Mars Science Laboratory",
    image: "MSL cruise stage configuration (PIA14831).png",
    discipline: "PLANETARY_SCIENCE",
    status: "ACTIVE",
    description:
      "A NASA mission that landed the Curiosity rover in Gale crater in 2012, where it found that Mars once had lakes and streams able to support microbial life.",
    sourceUrl: "https://science.nasa.gov/mission/msl-curiosity/",
    agencies: ["NASA"],
    destinations: ["mars"],
    spacecraft: [
      {
        slug: "curiosity",
        name: "Curiosity",
        catalogueId: "S37936",
        kind: "ROVER",
        location: "mars",
        horizonsId: "-76",
        description:
          "A car-sized rover featuring a laser that vaporizes rock material and an onboard chemistry laboratory. Curiosity was lowered to the surface using a rocket-powered sky crane.",
        powerSource: "RADIOISOTOPE",
        // GCAT lists Lockheed Martin, which built the aeroshell.
        builders: ["JPL"],
      },
    ],
  },
  {
    slug: "mars-orbiter-mission",
    name: "Mars Orbiter Mission",
    image: "Mars Orbiter Mission Over Mars (15237158879).jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    endDeclared: "2022-10-03",
    description:
      "India's first interplanetary mission, which made ISRO the first agency to reach Mars orbit on its first attempt. Planned for six months, it operated for nearly eight years.",
    sourceUrl: "https://www.isro.gov.in/MarsOrbiterMissionSpacecraft.html",
    agencies: ["ISRO"],
    destinations: ["mars"],
    spacecraft: [
      {
        slug: "mars-orbiter-mission",
        name: "Mars Orbiter Mission",
        catalogueId: "S39370",
        kind: "ORBITER",
        location: "mars",
        horizonsId: "-3",
        description:
          "A compact orbiter carrying five instruments, including a color camera and a methane sensor.",
        powerSource: "SOLAR",
      },
    ],
  },

  {
    slug: "maven",
    name: "MAVEN",
    image: "MAVEN spacecraft model.png",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "2025-12-06",
    endDeclared: "2026-06-03",
    description:
      "NASA's Mars Atmosphere and Volatile Evolution (MAVEN) mission studied how Mars lost much of its atmosphere, finding that solar storms significantly increased the rate at which gases escaped to space.",
    sourceUrl: "https://science.nasa.gov/mission/maven/",
    agencies: ["NASA"],
    destinations: ["mars"],
    spacecraft: [
      {
        slug: "maven",
        name: "MAVEN",
        catalogueId: "S39378",
        kind: "ORBITER",
        location: "mars",
        horizonsId: "-202",
        description:
          "An orbiter carrying eight science instruments and a relay radio for spacecraft on Mars. Contact was lost after more than eleven years in Martian orbit.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "exomars-trace-gas-orbiter",
    name: "ExoMars Trace Gas Orbiter",
    image: "Maquette Exomars Orbiter Salon du Bourget 2015 DSC 0045.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "ACTIVE",
    description:
      "A joint ESA and Roscosmos mission to map trace gases such as methane in the Martian atmosphere. It also carried the Schiaparelli landing demonstrator, which crashed on arrival.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=2016-017A",
    agencies: ["ESA", { agency: "Roscosmos", role: "partner" }],
    destinations: ["mars"],
    spacecraft: [
      {
        slug: "trace-gas-orbiter",
        name: "Trace Gas Orbiter",
        catalogueId: "S41388",
        kind: "ORBITER",
        location: "mars",
        horizonsId: "-143",
        description:
          "Orbiter that measures gases making up less than 1% of the atmosphere and relays data from rovers on the surface.",
        status: "ACTIVE",
        powerSource: "SOLAR",
      },
      {
        slug: "schiaparelli",
        name: "Schiaparelli",
        catalogueId: "A08532",
        kind: "LANDER",
        location: "mars",
        description:
          "A landing demonstrator that successfully entered the atmosphere and deployed its parachute. A sensor fault caused its thrusters to shut down prematurely, resulting in an impact at approximately 540 km/h.",
        status: "FAILED",
        lastContact: "2016-10-19",
        // GCAT's total at launch, including the heat shield and back shell.
        launchMassKg: 600,
        dryMassKg: null,
        powerSource: "BATTERY",
      },
    ],
  },
  {
    slug: "insight",
    name: "InSight",
    image: "InSight lander (PIA17358).jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "2022-12-15",
    endDeclared: "2022-12-21",
    description:
      "A NASA lander that studied the interior of Mars, detecting more than 1,300 marsquakes and measuring the size of the planet's core.",
    sourceUrl: "https://science.nasa.gov/mission/insight/",
    agencies: ["NASA", { agency: "CNES", role: "partner" }, { agency: "DLR", role: "partner" }],
    destinations: ["mars"],
    spacecraft: [
      {
        slug: "insight",
        name: "InSight",
        catalogueId: "S43457",
        kind: "LANDER",
        location: "mars",
        horizonsId: "-189",
        description:
          "A stationary lander that deployed a French-built seismometer using its robotic arm. Its German-built heat probe, designed to penetrate 5 m beneath the surface, was unable to penetrate beyond the surface soil.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "hope",
    name: "Hope",
    image: "Emirates Mars Mission mockup at IAC 2021 01 (cropped).jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "ACTIVE",
    description:
      "The first interplanetary mission by an Arab nation. From a high orbit it tracks Martian weather through the whole day and across the seasons.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=2020-047A",
    agencies: ["MBRSC"],
    destinations: ["mars"],
    spacecraft: [
      {
        slug: "hope",
        name: "Hope",
        catalogueId: "S45918",
        kind: "ORBITER",
        location: "mars",
        horizonsId: "-62",
        description:
          "Orbiter with a camera and two spectrometers, built by the Mohammed bin Rashid Space Centre with the University of Colorado.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "tianwen-1",
    name: "Tianwen-1",
    image: "Tianwen-1 in Mars orbit.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "ACTIVE",
    description:
      "China's first independent mission to Mars, which succeeded in orbiting, landing and deploying a rover in a single attempt.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=2020-049A",
    agencies: ["CNSA"],
    destinations: ["mars"],
    spacecraft: [
      {
        slug: "tianwen-1-orbiter",
        name: "Tianwen-1 orbiter",
        catalogueId: "S45935",
        kind: "ORBITER",
        location: "mars",
        horizonsId: "-9901491",
        description:
          "Orbiter that mapped the whole planet and relayed the rover's data.",
        status: "ACTIVE",
        powerSource: "SOLAR",
      },
      {
        slug: "zhurong",
        name: "Zhurong",
        catalogueId: "A09604",
        kind: "ROVER",
        location: "mars",
        description:
          "A six-wheeled rover that explored Utopia Planitia using ground-penetrating radar for a year. Zhurong ceased operations after entering hibernation for the Martian winter and did not resume communications.",
        status: "COMPLETED",
        lastContact: "2022-05-18",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "giotto",
    name: "Giotto",
    image: "Giotto Whipple shield ESA239195.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "1992-07-23",
    description:
      "ESA's first deep-space mission, which passed within 600 km of the nucleus of Halley's Comet in 1986 and returned the first close-up images of a comet's core. It later flew past a second comet, Grigg–Skjellerup.",
    sourceUrl:
      "https://www.esa.int/Science_Exploration/Space_Science/Giotto_overview",
    agencies: ["ESA"],
    destinations: ["halley", "grigg-skjellerup"],
    spacecraft: [
      {
        slug: "giotto",
        name: "Giotto",
        catalogueId: "S15875",
        kind: "FLYBY",
        location: "heliocentric-orbit",
        description:
          "A spin-stabilized spacecraft equipped with a two-layer dust shield that sustained damage but survived its cometary encounter.",
        // GCAT's total at launch, including the solid motor that sent it
        // out of Earth orbit.
        launchMassKg: 958,
        powerSource: "SOLAR",
      },
    ],
  },

  {
    slug: "suisei",
    name: "Suisei",
    image: "Suisei.gif",
    imageCredit: "NASA",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "1991-02-22",
    description:
      "The second of two Japanese spacecraft launched to Halley's Comet, imaging the cloud of hydrogen surrounding the nucleus at ultraviolet wavelengths to study the comet's rotation.",
    sourceUrl: "https://www.isas.jaxa.jp/en/missions/spacecraft/past/suisei.html",
    agencies: ["ISAS"],
    destinations: ["halley"],
    spacecraft: [
      {
        slug: "suisei",
        name: "Suisei",
        catalogueId: "S15967",
        kind: "FLYBY",
        location: "heliocentric-orbit",
        description:
          "Probe equipped with an ultraviolet camera and a solar wind instrument, which passed approximately 151,000 km from Halley's nucleus.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "near-shoemaker",
    name: "NEAR Shoemaker",
    image: "NEAR at launch preparations.jpg",
    imageCredit: "NASA",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "2001-02-28",
    description:
      "The first spacecraft to orbit and land on an asteroid, landing on Eros in 2001 after a year in orbit. NEAR Shoemaker also performed a flyby of asteroid Mathilde en route.",
    sourceUrl: "https://science.nasa.gov/mission/near-shoemaker/",
    agencies: ["NASA"],
    destinations: ["mathilde", "eros"],
    spacecraft: [
      {
        slug: "near-shoemaker",
        name: "NEAR Shoemaker",
        catalogueId: "S23784",
        kind: "ORBITER",
        location: "eros",
        horizonsId: "-93",
        description:
          "A solar-powered orbiter featuring six instruments. Although not designed to land, the spacecraft continued to operate on Eros' surface for two weeks.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "stardust",
    name: "Stardust",
    image: "Stardust - Concepcao artistica.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "2011-03-24T23:33:00Z",
    endDeclared: "2011-03-24",
    description:
      "The first mission to return samples from a comet, collecting dust from comet Wild 2 in aerogel and returning it to Earth in 2006. Stardust later performed a flyby of comet Tempel 1.",
    sourceUrl: "https://science.nasa.gov/mission/stardust/",
    agencies: ["NASA"],
    destinations: ["wild-2", "tempel-1"],
    spacecraft: [
      {
        slug: "stardust",
        name: "Stardust",
        catalogueId: "S25618",
        kind: "FLYBY",
        location: "heliocentric-orbit",
        horizonsId: "-29",
        description:
          "Probe with a tennis-racket-shaped aerogel collector and shields to protect it from comet dust.",
        // Includes the 46 kg sample return capsule, which GCAT lists
        // separately.
        launchMassKg: 385,
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "hayabusa",
    name: "Hayabusa",
    image: "Hayabusa hover.jpg",
    imageCredit: "J. R. C. Garry",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "2010-06-13",
    endDeclared: "2010-06-13",
    description:
      "The first mission to return samples from an asteroid, returning material from Itokawa in 2010 following a seven-year mission during which the spacecraft experienced reaction wheel failures, propellant leaks, and a loss of communications.",
    sourceUrl:
      "https://www.isas.jaxa.jp/en/missions/spacecraft/past/hayabusa.html",
    agencies: ["ISAS"],
    destinations: ["itokawa"],
    spacecraft: [
      {
        slug: "hayabusa",
        name: "Hayabusa",
        catalogueId: "S27809",
        kind: "ORBITER",
        // Burned up on re-entry in 2010 after releasing its sample capsule.
        location: "low-earth-orbit",
        horizonsId: "-130",
        description:
          "An ion-propelled spacecraft that briefly touched down on Itokawa. Its MINERVA hopping rover failed to reach the asteroid's surface following deployment.",
        // GCAT's total at launch, including the return capsule and rover.
        launchMassKg: 509,
        powerSource: "SOLAR",
        // GCAT lists ISAS, the operator; NEC built the spacecraft.
        builders: ["NECT"],
      },
    ],
  },
  {
    slug: "deep-impact",
    name: "Deep Impact",
    image: "Deep Impact.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "2013-08-08",
    endDeclared: "2013-09-20",
    description:
      "A NASA mission that used a 372 kg impactor to expose subsurface material on comet Tempel 1. During the extended EPOXI mission, the flyby spacecraft visited a second comet, Hartley 2.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=2005-001A",
    agencies: ["NASA"],
    destinations: ["tempel-1", "hartley-2"],
    spacecraft: [
      {
        slug: "deep-impact-flyby",
        name: "Deep Impact flyby spacecraft",
        catalogueId: "S28517",
        kind: "FLYBY",
        location: "heliocentric-orbit",
        horizonsId: "-140",
        description:
          "A spacecraft that deployed the impactor and observed the resulting collision using two telescopes at a distance of 500 km.",
        status: "COMPLETED",
        lastContact: "2013-08-08",
        endDeclared: "2013-09-20",
        powerSource: "SOLAR",
      },
      {
        slug: "deep-impact-impactor",
        name: "Deep Impact impactor",
        catalogueId: "A06946",
        kind: "IMPACTOR",
        location: "tempel-1",
        horizonsId: "-70",
        description:
          "A copper-fronted probe that autonomously targeted the comet, impacting at 10 km/s while acquiring images until the collision.",
        status: "COMPLETED",
        lastContact: "2005-07-04T05:52:00Z",
        powerSource: "BATTERY",
      },
    ],
  },
  {
    slug: "dawn",
    name: "Dawn",
    image: "Dawn Flight Configuration 2.jpg",
    imageCredit: "NASA/JPL",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "2018-10-30",
    endDeclared: "2018-11-01",
    description:
      "The first spacecraft to orbit two celestial bodies beyond Earth — the asteroid Vesta and dwarf planet Ceres — using ion propulsion.",
    sourceUrl: "https://science.nasa.gov/mission/dawn/",
    agencies: ["NASA"],
    destinations: ["vesta", "ceres"],
    spacecraft: [
      {
        slug: "dawn",
        name: "Dawn",
        catalogueId: "S32249",
        kind: "ORBITER",
        location: "ceres",
        horizonsId: "-203",
        description:
          "Ion-engine orbiter with solar arrays nearly 20 m across, carrying a camera and two spectrometers.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "osiris-rex",
    name: "OSIRIS-REx",
    image: "OSIRIS-REx spacecraft model.png",
    discipline: "PLANETARY_SCIENCE",
    status: "ACTIVE",
    description:
      "A NASA mission that collected 121 grams of material from the asteroid Bennu and delivered it to Earth in September 2023. The spacecraft, renamed OSIRIS-APEX, is now on its way to the asteroid Apophis.",
    sourceUrl: "https://science.nasa.gov/mission/osiris-rex/",
    agencies: ["NASA"],
    destinations: ["bennu"],
    spacecraft: [
      {
        slug: "osiris-rex",
        name: "OSIRIS-REx",
        catalogueId: "S41757",
        kind: "ORBITER",
        // Renamed OSIRIS-APEX and on its way to Apophis, which is not a destination
        // here.
        location: "heliocentric-orbit",
        horizonsId: "-64",
        description:
          "An orbiter featuring a 3.4 m sample collection arm that made contact with Bennu's surface for several seconds to collect loose material.",
        // GCAT's total at launch, including the sample return capsule.
        launchMassKg: 2110,
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "dart",
    name: "DART",
    image: "Artist's illustration of NASA's Double Asteroid Redirection Test Mission.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "COMPLETED",
    lastContact: "2022-09-26T23:14:00Z",
    description:
      "NASA's first planetary defense test, in which the spacecraft deliberately impacted Dimorphos, a moon of asteroid Didymos, shortening its orbital period by 32 minutes.",
    sourceUrl: "https://science.nasa.gov/mission/dart/",
    agencies: ["NASA", { agency: "ASI", role: "partner" }],
    destinations: ["didymos", "dimorphos"],
    spacecraft: [
      {
        slug: "dart",
        name: "DART",
        catalogueId: "S49497",
        kind: "IMPACTOR",
        location: "dimorphos",
        horizonsId: "-135",
        description:
          "A box-shaped spacecraft that used onboard camera imagery to autonomously target Dimorphos, impacting it at approximately 6 km/s.",
        status: "COMPLETED",
        lastContact: "2022-09-26T23:14:00Z",
        powerSource: "SOLAR",
      },
      {
        slug: "liciacube",
        name: "LICIACube",
        catalogueId: "A10780",
        kind: "FLYBY",
        location: "heliocentric-orbit",
        horizonsId: "-210",
        description:
          "An Italian CubeSat that separated from DART two weeks prior to impact and imaged the collision and resulting debris plume.",
        status: "COMPLETED",
        lastContact: "2022-10-24",
        endDeclared: "2022-12-23",
        powerSource: "SOLAR",
      },
    ],
  },

  {
    slug: "hera",
    name: "Hera",
    // Commons has only a labeled diagram and a render with Hera as a speck.
    // This render shows an earlier version of the design.
    imageElsewhere: {
      url: "https://media.esa.int/legacy/web/images/esa_multimedia/images/2019/08/hera_scans_dart_s_impact_crater/19660351-7-eng-GB/Hera_scans_DART_s_impact_crater.png?dl",
      page: "https://www.esa.int/ESA_Multimedia/Images/2019/08/Hera_scans_DART_s_impact_crater",
      credit: "ESA – Science Office",
      license: "ESA Standard Licence",
      licenseUrl:
        "https://www.esa.int/terms-and-conditions/terms-and-conditions-for-images-and-videos",
    },
    discipline: "PLANETARY_SCIENCE",
    status: "ACTIVE",
    description:
      "An ESA mission studying the binary asteroid system Didymos following NASA's DART impact in 2022. Hera is measuring the mass and structure of Dimorphos to determine how efficiently the impact changed its orbit.",
    sourceUrl: "https://www.esa.int/Space_Safety/Hera/Hera",
    agencies: ["ESA"],
    destinations: ["didymos", "dimorphos"],
    spacecraft: [
      {
        slug: "hera",
        name: "Hera",
        catalogueId: "S61449",
        kind: "ORBITER",
        location: "didymos",
        horizonsId: "-91",
        description:
          "An orbiter carrying two asteroid framing cameras, a thermal infrared imager, a laser altimeter, and two CubeSats.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "lucy",
    name: "Lucy",
    image: "Lucy-PatroclusMenoetius-art.png",
    discipline: "PLANETARY_SCIENCE",
    status: "ACTIVE",
    description:
      "A NASA mission designed to spend 12 years studying the Trojan asteroids that share Jupiter's orbit. During flybys of two main-belt asteroids en route, Lucy discovered a small moon around the first, Dinkinesh.",
    sourceUrl: "https://science.nasa.gov/mission/lucy/",
    agencies: ["NASA"],
    destinations: ["dinkinesh", "donaldjohanson"],
    spacecraft: [
      {
        slug: "lucy",
        name: "Lucy",
        catalogueId: "S49328",
        kind: "FLYBY",
        location: "heliocentric-orbit",
        horizonsId: "-49",
        description:
          "Probe with two round solar arrays more than 7 m across, built to operate farther from the Sun than any solar-powered spacecraft before it.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "psyche",
    name: "Psyche",
    image: "PIA21499 - Artist's Concept of Psyche Spacecraft with Five-Panel Array.jpg",
    discipline: "PLANETARY_SCIENCE",
    status: "ACTIVE",
    description:
      "A NASA mission en route to Psyche, a metal-rich asteroid that may represent the exposed core of an early planet. The spacecraft is scheduled to arrive in 2029.",
    sourceUrl: "https://science.nasa.gov/mission/psyche/",
    agencies: ["NASA"],
    destinations: ["psyche"],
    spacecraft: [
      {
        slug: "psyche",
        name: "Psyche",
        catalogueId: "S58049",
        kind: "ORBITER",
        location: "psyche",
        horizonsId: "-255",
        description:
          "Orbiter driven by Hall-effect thrusters, with five-panel solar arrays spanning nearly 25 m.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "uhuru",
    name: "Uhuru",
    image: "X-Ray Explorer Satellite.jpg",
    discipline: "ASTROPHYSICS",
    status: "COMPLETED",
    description:
      "The first satellite designed specifically for X-ray astronomy. Launched from an offshore platform near Kenya, Uhuru produced the first all-sky catalog of X-ray sources.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1970-107A",
    agencies: ["NASA"],
    destinations: ["low-earth-orbit"],
    spacecraft: [
      {
        slug: "uhuru",
        name: "Uhuru",
        catalogueId: "S04797",
        kind: "TELESCOPE",
        location: "low-earth-orbit",
        description:
          "Small spinning satellite with two sets of X-ray detectors that swept the sky as it turned.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "iue",
    name: "IUE",
    image: "NASA's International Ultraviolet Explorer (1993-04-93).jpg",
    imageCredit: "NASA",
    discipline: "ASTROPHYSICS",
    status: "COMPLETED",
    lastContact: "1996-09-30T18:44:00Z",
    endDeclared: "1996-09-30",
    description:
      "The International Ultraviolet Explorer (IUE), a joint mission operated by NASA, ESA, and the United Kingdom. Designed for a three-year mission, IUE operated for nearly 19 years and was the first space telescope that astronomers could operate in real time.",
    sourceUrl: "https://science.nasa.gov/mission/iue/",
    agencies: ["NASA", { agency: "ESA", role: "partner" }, { agency: "SERC", role: "partner" }],
    destinations: ["high-earth-orbit"],
    spacecraft: [
      {
        slug: "iue",
        name: "IUE",
        catalogueId: "S10637",
        kind: "TELESCOPE",
        location: "high-earth-orbit",
        horizonsId: "-110637",
        description:
          "Telescope with a 45 cm mirror in a geosynchronous orbit, always in view of a ground station.",
        // GCAT's total at launch, including the motor that raised it to
        // geosynchronous orbit.
        launchMassKg: 671,
        powerSource: "SOLAR",
      },
    ],
  },

  {
    slug: "einstein-observatory",
    name: "Einstein Observatory",
    image: "HEAO-2 High Energy Astronomy Observatory 0102090.jpg",
    discipline: "ASTROPHYSICS",
    status: "COMPLETED",
    lastContact: "1981-04-26",
    description:
      "The first space observatory equipped with a fully imaging X-ray telescope, resolving individual X-ray sources in nearby galaxies and revealing the structure of supernova remnants.",
    sourceUrl: "https://heasarc.gsfc.nasa.gov/docs/einstein/heao2_about.html",
    agencies: ["NASA"],
    destinations: ["low-earth-orbit"],
    spacecraft: [
      {
        slug: "einstein-observatory",
        name: "Einstein Observatory",
        catalogueId: "S11101",
        kind: "TELESCOPE",
        location: "low-earth-orbit",
        description:
          "Launched as HEAO-2, Einstein featured four nested pairs of mirrors that focused X-rays onto one of four interchangeable instruments.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "iras",
    name: "IRAS",
    image: "IRAS testing.jpg",
    discipline: "ASTROPHYSICS",
    status: "COMPLETED",
    lastContact: "1983-11-21",
    description:
      "The Infrared Astronomical Satellite (IRAS), a joint mission of the United States, the Netherlands, and the United Kingdom, was the first telescope to perform an all-sky infrared survey, cataloging approximately 350,000 sources in ten months.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1983-004A",
    agencies: ["NASA", { agency: "NIVR", role: "partner" }, { agency: "SERC", role: "partner" }],
    destinations: ["low-earth-orbit"],
    spacecraft: [
      {
        slug: "iras",
        name: "IRAS",
        catalogueId: "S13777",
        kind: "TELESCOPE",
        location: "low-earth-orbit",
        description:
          "Telescope with a 57 cm mirror cooled by liquid helium to about 2 kelvin.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "hipparcos",
    name: "Hipparcos",
    image: "Hipparcos-testing-estec.jpg",
    discipline: "ASTROPHYSICS",
    status: "COMPLETED",
    description:
      "The first space mission dedicated to measuring stellar positions, distances, and proper motions. Despite a propulsion failure that prevented Hipparcos from reaching its planned orbit, it measured approximately 118,000 stars with high precision.",
    sourceUrl:
      "https://www.esa.int/Science_Exploration/Space_Science/Hipparcos_overview",
    agencies: ["ESA"],
    destinations: ["high-earth-orbit"],
    spacecraft: [
      {
        slug: "hipparcos",
        name: "Hipparcos",
        catalogueId: "S20169",
        kind: "TELESCOPE",
        location: "high-earth-orbit",
        description:
          "Spinning satellite with a 29 cm telescope that viewed two patches of sky at once to measure the angles between stars.",
        // GCAT's total at launch, including the apogee motor that failed.
        launchMassKg: 1130,
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "cobe",
    name: "COBE",
    image: "Cosmic Background Explorer spacecraft model.png",
    discipline: "ASTROPHYSICS",
    status: "COMPLETED",
    lastContact: "1993-12-23",
    description:
      "The Cosmic Background Explorer (COBE) measured the cosmic microwave background, revealing its nearly perfect blackbody spectrum and small temperature fluctuations. This work earned the 2006 Nobel Prize in Physics.",
    sourceUrl: "https://science.nasa.gov/mission/cobe/",
    agencies: ["NASA"],
    destinations: ["low-earth-orbit"],
    spacecraft: [
      {
        slug: "cobe",
        name: "COBE",
        catalogueId: "S20322",
        kind: "TELESCOPE",
        location: "low-earth-orbit",
        description:
          "Satellite with three instruments behind a conical sunshade, two of them cooled by liquid helium.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "rosat",
    name: "ROSAT",
    discipline: "ASTROPHYSICS",
    status: "COMPLETED",
    lastContact: "1999-02-12",
    description:
      "A German-led X-ray observatory developed with the United States and the United Kingdom that conducted the first all-sky X-ray imaging survey and cataloged more than 150,000 sources.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1990-049A",
    agencies: ["DLR", { agency: "NASA", role: "partner" }, { agency: "SERC", role: "partner" }],
    destinations: ["low-earth-orbit"],
    spacecraft: [
      {
        slug: "rosat",
        name: "ROSAT",
        catalogueId: "S20638",
        kind: "TELESCOPE",
        location: "low-earth-orbit",
        description:
          "Satellite carrying an X-ray telescope with an 84 cm mirror assembly and a smaller extreme-ultraviolet telescope.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "compton-gamma-ray-observatory",
    name: "Compton Gamma Ray Observatory",
    image: "CGRO s37-96-010.jpg",
    discipline: "ASTROPHYSICS",
    status: "COMPLETED",
    lastContact: "2000-06-04",
    endDeclared: "2000-06-04",
    description:
      "The second of NASA's Great Observatories, which studied the Universe in gamma rays and showed that gamma-ray bursts come from all directions in the sky. At 17 metric tons it was the heaviest astrophysics payload flown at the time.",
    sourceUrl: "https://science.nasa.gov/mission/cgro/",
    agencies: ["NASA"],
    destinations: ["low-earth-orbit"],
    spacecraft: [
      {
        slug: "compton-gamma-ray-observatory",
        name: "Compton Gamma Ray Observatory",
        catalogueId: "S21225",
        kind: "TELESCOPE",
        location: "low-earth-orbit",
        description:
          "An observatory featuring four gamma-ray instruments, deployed from Space Shuttle Atlantis and later intentionally deorbited following a gyroscope failure.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "iso",
    name: "ISO",
    discipline: "ASTROPHYSICS",
    status: "COMPLETED",
    lastContact: "1998-05-16T12:00:00Z",
    endDeclared: "1998-05-16",
    description:
      "ESA's Infrared Space Observatory (ISO) conducted more than 26,000 observations, detecting water vapor in star-forming clouds, around evolved stars, and in the atmospheres of the giant planets.",
    sourceUrl:
      "https://www.esa.int/Science_Exploration/Space_Science/ISO_overview",
    agencies: ["ESA"],
    destinations: ["high-earth-orbit"],
    spacecraft: [
      {
        slug: "iso",
        name: "ISO",
        catalogueId: "S23715",
        kind: "TELESCOPE",
        location: "high-earth-orbit",
        horizonsId: "-640",
        description:
          "Telescope with a 60 cm mirror inside a tank of superfluid helium, which lasted eight months longer than planned.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "chandra",
    name: "Chandra",
    image: "Chandra artist illustration.jpg",
    discipline: "ASTROPHYSICS",
    status: "ACTIVE",
    description:
      "The third of NASA's Great Observatories, Chandra is an X-ray telescope with exceptionally high angular resolution used to study black holes, supernova remnants, and hot gas in galaxy clusters.",
    sourceUrl: "https://science.nasa.gov/mission/chandra/",
    agencies: ["NASA"],
    destinations: ["high-earth-orbit"],
    spacecraft: [
      {
        slug: "chandra",
        name: "Chandra X-ray Observatory",
        catalogueId: "S25867",
        kind: "TELESCOPE",
        location: "high-earth-orbit",
        horizonsId: "-151",
        description:
          "An observatory featuring four pairs of nested, exceptionally smooth mirrors in a highly elliptical orbit that extends approximately one-third of the distance to the Moon.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "xmm-newton",
    name: "XMM-Newton",
    image: "XMM-Newton spacecraft model 1.png",
    discipline: "ASTROPHYSICS",
    status: "ACTIVE",
    description:
      "ESA's X-ray observatory, whose three telescopes give it an unusually large collecting area for studying faint sources, from comets to distant galaxy clusters.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1999-066A",
    agencies: ["ESA"],
    destinations: ["high-earth-orbit"],
    spacecraft: [
      {
        slug: "xmm-newton",
        name: "XMM-Newton",
        catalogueId: "S25989",
        kind: "TELESCOPE",
        location: "high-earth-orbit",
        horizonsId: "-125989",
        description:
          "A 10 m-long spacecraft featuring three X-ray telescopes, each consisting of 58 nested mirror shells, and an optical monitor.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "wmap",
    name: "WMAP",
    image: "WMAP spacecraft.jpg",
    discipline: "ASTROPHYSICS",
    status: "COMPLETED",
    lastContact: "2010-10-20",
    description:
      "The Wilkinson Microwave Anisotropy Probe (WMAP) mapped the cosmic microwave background from the Sun–Earth L2 point, constraining the age of the universe to approximately 13.8 billion years and measuring the relative abundances of ordinary matter, dark matter, and dark energy.",
    sourceUrl: "https://science.nasa.gov/mission/wmap/",
    agencies: ["NASA"],
    destinations: ["sun-earth-l2"],
    spacecraft: [
      {
        slug: "wmap",
        name: "WMAP",
        catalogueId: "S26859",
        kind: "TELESCOPE",
        // Moved off L2 into an orbit around the Sun when it was retired in 2010.
        location: "heliocentric-orbit",
        horizonsId: "-165",
        description:
          "A rotating satellite featuring two oppositely oriented telescopes that measured temperature differences between two regions of the sky.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "integral",
    name: "INTEGRAL",
    image: "INTEGRAL spacecraft model.png",
    discipline: "ASTROPHYSICS",
    status: "COMPLETED",
    endDeclared: "2025-02-28",
    description:
      "ESA's gamma-ray observatory operated for more than 22 years, studying black holes, neutron stars, and gamma-ray emission from the Milky Way. INTEGRAL helped localize the neutron star merger detected via gravitational waves in 2017.",
    sourceUrl:
      "https://www.esa.int/Science_Exploration/Space_Science/Integral_overview",
    agencies: ["ESA"],
    destinations: ["high-earth-orbit"],
    spacecraft: [
      {
        slug: "integral",
        name: "INTEGRAL",
        catalogueId: "S27540",
        kind: "TELESCOPE",
        location: "high-earth-orbit",
        horizonsId: "-198",
        description:
          "Observatory with a gamma-ray imager and spectrometer, supported by X-ray and optical monitors.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "spitzer",
    name: "Spitzer",
    image: "Spitzer space telescope.jpg",
    discipline: "ASTROPHYSICS",
    status: "COMPLETED",
    lastContact: "2020-01-30",
    endDeclared: "2020-01-30",
    description:
      "The last of NASA's Great Observatories, Spitzer was an infrared telescope that operated in an Earth-trailing heliocentric orbit for 16 years, studying young stars, distant galaxies, and exoplanets, including the seven Earth-sized planets of TRAPPIST-1.",
    sourceUrl: "https://science.nasa.gov/mission/spitzer/",
    agencies: ["NASA"],
    destinations: ["heliocentric-orbit"],
    spacecraft: [
      {
        slug: "spitzer",
        name: "Spitzer Space Telescope",
        catalogueId: "S27871",
        kind: "TELESCOPE",
        location: "heliocentric-orbit",
        horizonsId: "-79",
        description:
          "A telescope featuring an 85 cm beryllium mirror, initially cooled using liquid helium and later passively cooled through shielding from sunlight.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "swift",
    name: "Swift",
    image: "Swift Observatory spacecraft model.png",
    discipline: "ASTROPHYSICS",
    status: "COMPLETED",
    // NASA ended the science mission on 23 October 2026, after the final
    // observation on 20 October: atmospheric drag below 275 km stopped the
    // telescopes pointing steadily. Last contact is left out until a date is
    // published; Swift is expected to re-enter within weeks.
    // https://science.nasa.gov/missions/swift/nasas-swift-mission-ends/
    endDeclared: "2026-10-23",
    description:
      "A NASA observatory designed to detect gamma-ray bursts and rapidly slew to observe their afterglows in X-ray, ultraviolet, and visible wavelengths. Designed for a two-year mission, Swift observed more than 2,000 bursts over nearly 22 years before atmospheric drag prevented stable pointing.",
    sourceUrl: "https://science.nasa.gov/mission/swift/",
    agencies: ["NASA"],
    destinations: ["low-earth-orbit"],
    spacecraft: [
      {
        slug: "swift",
        name: "Neil Gehrels Swift Observatory",
        catalogueId: "S28485",
        kind: "TELESCOPE",
        location: "low-earth-orbit",
        horizonsId: "-128485",
        description:
          "Fast-slewing satellite with a wide-field burst detector and two narrow-field telescopes.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "corot",
    name: "CoRoT",
    image: "COROT integration.jpg",
    discipline: "ASTROPHYSICS",
    status: "COMPLETED",
    lastContact: "2014-06-17T10:27:00Z",
    endDeclared: "2013-06-24",
    description:
      "A French-led mission that was the first designed to detect exoplanets via the transit method. CoRoT also studied stellar interiors using asteroseismology.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=2006-063A",
    agencies: ["CNES", { agency: "ESA", role: "partner" }],
    destinations: ["low-earth-orbit"],
    spacecraft: [
      {
        slug: "corot",
        name: "CoRoT",
        catalogueId: "S29678",
        kind: "TELESCOPE",
        location: "low-earth-orbit",
        description:
          "A satellite equipped with a 27 cm telescope that continuously observed a single field of stars for up to five months at a time.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "fermi",
    name: "Fermi",
    image: "Fermi Gamma-ray Space Telescope spacecraft model.png",
    discipline: "ASTROPHYSICS",
    status: "ACTIVE",
    description:
      "A NASA observatory that surveys the whole sky in gamma rays every three hours, studying pulsars, black-hole jets and gamma-ray bursts.",
    sourceUrl: "https://science.nasa.gov/mission/fermi/",
    agencies: ["NASA"],
    destinations: ["low-earth-orbit"],
    spacecraft: [
      {
        slug: "fermi",
        name: "Fermi Gamma-ray Space Telescope",
        catalogueId: "S33053",
        kind: "TELESCOPE",
        location: "low-earth-orbit",
        description:
          "Satellite carrying the Large Area Telescope and a burst monitor that watches the entire unblocked sky.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "herschel",
    name: "Herschel",
    image: "Herschel Space Observatory at ESTEC.JPG",
    discipline: "ASTROPHYSICS",
    status: "COMPLETED",
    lastContact: "2013-06-17T12:25:00Z",
    endDeclared: "2013-04-29",
    description:
      "ESA's far-infrared observatory, which carried the largest mirror flown in space at the time. It studied how stars and galaxies form from cold gas and dust.",
    sourceUrl:
      "https://www.esa.int/Science_Exploration/Space_Science/Herschel_overview",
    agencies: ["ESA"],
    destinations: ["sun-earth-l2"],
    spacecraft: [
      {
        slug: "herschel",
        name: "Herschel Space Observatory",
        catalogueId: "S34937",
        kind: "TELESCOPE",
        // Moved off L2 into an orbit around the Sun when it was retired in 2013.
        location: "heliocentric-orbit",
        horizonsId: "-486",
        description:
          "A telescope featuring a 3.5 m primary mirror and instruments cooled using more than 2,300 liters of liquid helium.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "planck",
    name: "Planck",
    image: "Model of the Planck Satellite.jpg",
    imageCredit: "Mike Peel",
    discipline: "ASTROPHYSICS",
    status: "COMPLETED",
    lastContact: "2013-10-23T12:10:27Z",
    endDeclared: "2013-10-23",
    description:
      "An ESA mission that mapped the cosmic microwave background at unprecedented precision, providing constraints on the age and composition of the universe.",
    sourceUrl:
      "https://www.esa.int/Science_Exploration/Space_Science/Planck_overview",
    agencies: ["ESA"],
    destinations: ["sun-earth-l2"],
    spacecraft: [
      {
        slug: "planck",
        name: "Planck",
        catalogueId: "S34938",
        kind: "TELESCOPE",
        // Moved off L2 into an orbit around the Sun when it was retired in 2013.
        location: "heliocentric-orbit",
        horizonsId: "-489",
        description:
          "Spinning satellite with a 1.5 m telescope and detectors cooled to a tenth of a degree above absolute zero.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "wise",
    name: "WISE",
    image: "WISE artist concept (PIA17254, crop).jpg",
    discipline: "ASTROPHYSICS",
    status: "COMPLETED",
    lastContact: "2024-08-08",
    endDeclared: "2024-08-08",
    description:
      "The Wide-field Infrared Survey Explorer (WISE) conducted an all-sky infrared survey. Following depletion of its coolant, the spacecraft was reactivated as NEOWISE to detect and track near-Earth asteroids and comets.",
    sourceUrl: "https://science.nasa.gov/mission/neowise/",
    agencies: ["NASA"],
    destinations: ["low-earth-orbit"],
    spacecraft: [
      {
        slug: "wise",
        name: "WISE",
        catalogueId: "S36119",
        kind: "TELESCOPE",
        location: "low-earth-orbit",
        horizonsId: "-163",
        description:
          "Satellite with a 40 cm telescope and four infrared detectors, originally cooled by solid hydrogen.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "nustar",
    name: "NuSTAR",
    image: "NuSTAR spacecraft model.png",
    discipline: "ASTROPHYSICS",
    status: "ACTIVE",
    description:
      "The first space telescope capable of focusing high-energy X-rays, enabling observations of black holes, stellar explosions, and high-temperature regions around them.",
    sourceUrl: "https://science.nasa.gov/mission/nustar/",
    agencies: ["NASA"],
    destinations: ["low-earth-orbit"],
    spacecraft: [
      {
        slug: "nustar",
        name: "NuSTAR",
        catalogueId: "S38358",
        kind: "TELESCOPE",
        location: "low-earth-orbit",
        horizonsId: "-138358",
        description:
          "A small satellite featuring two telescopes that focus X-rays onto detectors located at the end of a 10 m deployable mast.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "astrosat",
    name: "Astrosat",
    image: "Astrosat-1 in deployed configuration 001.png",
    discipline: "ASTROPHYSICS",
    status: "ACTIVE",
    description:
      "India's first dedicated astronomy satellite, which observes the same target in ultraviolet, visible and X-ray light at the same time.",
    sourceUrl: "https://www.isro.gov.in/AstroSat.html",
    agencies: ["ISRO"],
    destinations: ["low-earth-orbit"],
    spacecraft: [
      {
        slug: "astrosat",
        name: "Astrosat",
        catalogueId: "S40930",
        kind: "TELESCOPE",
        location: "low-earth-orbit",
        description:
          "Satellite with twin ultraviolet telescopes and three X-ray instruments pointing in the same direction.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "hitomi",
    name: "Hitomi",
    image: "Hitomi.png",
    discipline: "ASTROPHYSICS",
    status: "FAILED",
    lastContact: "2016-03-26",
    endDeclared: "2016-04-28",
    description:
      "A JAXA X-ray observatory developed with NASA. Hitomi broke apart five weeks after launch following a software error that caused an uncontrolled rotation, but had already measured the motion of hot gas in the Perseus galaxy cluster.",
    sourceUrl: "https://global.jaxa.jp/projects/sas/astro_h/",
    agencies: ["JAXA", { agency: "NASA", role: "partner" }],
    destinations: ["low-earth-orbit"],
    spacecraft: [
      {
        slug: "hitomi",
        name: "Hitomi",
        catalogueId: "S41337",
        kind: "TELESCOPE",
        location: "low-earth-orbit",
        description:
          "Observatory carrying an X-ray microcalorimeter cooled to a twentieth of a degree above absolute zero.",
        powerSource: "SOLAR",
        // GCAT also lists JAXA's Tsukuba Space Center.
        builders: ["NECT"],
      },
    ],
  },
  {
    slug: "tess",
    name: "TESS",
    image: "TESS alone high res.jpg",
    discipline: "ASTROPHYSICS",
    status: "ACTIVE",
    description:
      "The Transiting Exoplanet Survey Satellite (TESS) observes bright, nearby stars to detect exoplanets via the transit method, identifying thousands of candidate planets across nearly the entire sky.",
    sourceUrl: "https://science.nasa.gov/mission/tess/",
    agencies: ["NASA"],
    destinations: ["high-earth-orbit"],
    spacecraft: [
      {
        slug: "tess",
        name: "TESS",
        catalogueId: "S43435",
        kind: "TELESCOPE",
        location: "high-earth-orbit",
        horizonsId: "-95",
        description:
          "A small satellite featuring four wide-field cameras in a highly elliptical orbit with a 2:1 resonance with the Moon's orbital period.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "spektr-rg",
    name: "Spektr-RG",
    image: "SPEKTR RG.png",
    discipline: "ASTROPHYSICS",
    status: "ACTIVE",
    description:
      "A Russian-German X-ray observatory at the Sun–Earth L2 point, built to survey the whole sky. The German eROSITA telescope was switched to safe mode in February 2022; the Russian ART-XC telescope continues to observe.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=2019-040A",
    agencies: ["Roscosmos", { agency: "DLR", role: "partner" }],
    destinations: ["sun-earth-l2"],
    spacecraft: [
      {
        slug: "spektr-rg",
        name: "Spektr-RG",
        catalogueId: "S44432",
        kind: "TELESCOPE",
        location: "sun-earth-l2",
        description:
          "Satellite carrying two X-ray telescopes, eROSITA and ART-XC, each with seven mirror modules.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "euclid",
    name: "Euclid",
    image: "Euclid looking into the Universe ESA24697255.jpeg",
    discipline: "ASTROPHYSICS",
    status: "ACTIVE",
    description:
      "An ESA mission mapping the shapes and distances of billions of galaxies across a third of the sky, to study dark matter and dark energy.",
    sourceUrl:
      "https://www.esa.int/Science_Exploration/Space_Science/Euclid_overview",
    agencies: ["ESA"],
    destinations: ["sun-earth-l2"],
    spacecraft: [
      {
        slug: "euclid",
        name: "Euclid",
        catalogueId: "S57209",
        kind: "TELESCOPE",
        location: "sun-earth-l2",
        horizonsId: "-680",
        description:
          "Telescope with a 1.2 m mirror feeding a visible-light camera and a near-infrared instrument.",
        powerSource: "SOLAR",
      },
    ],
  },
  {
    slug: "xrism",
    name: "XRISM",
    image: "XRISM in a nutshell (cropped).png",
    discipline: "ASTROPHYSICS",
    status: "ACTIVE",
    description:
      "A JAXA and NASA X-ray observatory that measures the energy of X-rays with great precision, revealing the temperature, composition and motion of hot gas around black holes and in galaxy clusters.",
    sourceUrl: "https://global.jaxa.jp/projects/sas/xrism/",
    agencies: ["JAXA", { agency: "NASA", role: "partner" }],
    destinations: ["low-earth-orbit"],
    spacecraft: [
      {
        slug: "xrism",
        name: "XRISM",
        catalogueId: "S57800",
        kind: "TELESCOPE",
        location: "low-earth-orbit",
        description:
          "Successor to the lost Hitomi, carrying a microcalorimeter spectrometer and a wide-field X-ray imager.",
        powerSource: "SOLAR",
        // GCAT also lists JAXA's Tsukuba Space Center.
        builders: ["NECT"],
      },
    ],
  },
  {
    slug: "einstein-probe",
    name: "Einstein Probe",
    image: "Einstein Probe illustration.png",
    imageCredit: "China News Service",
    discipline: "ASTROPHYSICS",
    status: "ACTIVE",
    description:
      "A Chinese Academy of Sciences mission developed with ESA and German partners to monitor large regions of the sky for transient X-ray emission from events such as tidal disruptions of stars by black holes.",
    sourceUrl:
      "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=2024-007A",
    agencies: ["CAS"],
    destinations: ["low-earth-orbit"],
    spacecraft: [
      {
        slug: "einstein-probe",
        name: "Einstein Probe",
        catalogueId: "S58753",
        kind: "TELESCOPE",
        location: "low-earth-orbit",
        description:
          "Satellite with a wide-field telescope of twelve lobster-eye modules and a follow-up X-ray telescope.",
        powerSource: "SOLAR",
        // GCAT lists CAST; the academy's own microsatellite institute built
        // it.
        builders: ["IMICAS"],
      },
    ],
  },
  {
    slug: "spherex",
    name: "SPHEREx",
    image: "SPHEREx Spacecraft on Work Stand in Astrotech (KSC-20250116-PH-BMF01 0002).jpg",
    discipline: "ASTROPHYSICS",
    status: "ACTIVE",
    description:
      "A NASA mission conducting an all-sky survey at 102 near-infrared wavelengths to study the origin of the universe, the evolution of galaxies, and ices in star-forming clouds.",
    sourceUrl: "https://science.nasa.gov/mission/spherex/",
    agencies: ["NASA"],
    destinations: ["low-earth-orbit"],
    spacecraft: [
      {
        slug: "spherex",
        name: "SPHEREx",
        catalogueId: "S63182",
        kind: "TELESCOPE",
        location: "low-earth-orbit",
        horizonsId: "-163182",
        description:
          "A small telescope featuring three nested, conical shields that enable passive cooling without a cryogenic coolant.",
        powerSource: "SOLAR",
      },
    ],
  },

  {
    slug: "roman",
    name: "Nancy Grace Roman Space Telescope",
    image: "2026 Roman Space Telescope 360 Animation (SVS14971).jpg",
    imageCredit: "NASA's Scientific Visualization Studio",
    discipline: "ASTROPHYSICS",
    status: "ACTIVE",
    // Not yet in GCAT, so its launch time, designator and builder are set
    // here. Horizons gives the designator.
    launchDate: "2026-08-30T11:25:49Z",
    description:
      "A NASA infrared observatory operating in orbit around the Sun–Earth L2 Lagrange point. Roman will conduct wide-field surveys to study dark energy, map the distribution of dark matter, and detect exoplanets via gravitational microlensing.",
    sourceUrl: "https://science.nasa.gov/mission/roman-space-telescope/",
    agencies: ["NASA"],
    destinations: ["sun-earth-l2"],
    spacecraft: [
      {
        slug: "roman",
        name: "Nancy Grace Roman Space Telescope",
        designator: "2026-199A",
        kind: "TELESCOPE",
        location: "sun-earth-l2",
        horizonsId: "-211",
        description:
          "A telescope featuring a 2.4 m primary mirror, a 288-megapixel Wide Field Instrument, and a coronagraph for directly imaging exoplanets.",
        powerSource: "SOLAR",
        builders: ["GSFC"],
      },
    ],
  },
];
