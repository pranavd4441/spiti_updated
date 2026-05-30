import { useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Building2,
  CalendarDays,
  CircleDot,
  Compass,
  ExternalLink,
  Flag,
  Hotel,
  Landmark,
  MapPinned,
  Mountain,
  Route,
  Sparkles,
  Tent,
  Waves,
} from 'lucide-react';

import terrainPackage from '../../assets/spiti-odyssey-terrain-package.png';
import scene01 from '../../assets/scenes/scene-01.png';
import scene02 from '../../assets/scenes/scene-02.png';
import scene03 from '../../assets/scenes/scene-03.png';
import scene04 from '../../assets/scenes/scene-04.png';
import scene05 from '../../assets/scenes/scene-05.png';
import scene06 from '../../assets/scenes/scene-06.png';
import scene07 from '../../assets/scenes/scene-07.png';
import scene08 from '../../assets/scenes/scene-08.png';
import scene09 from '../../assets/scenes/scene-09.png';
import scene10 from '../../assets/scenes/scene-10.png';
import scene11 from '../../assets/scenes/scene-11.png';
import scene12 from '../../assets/scenes/scene-12.png';
import scene13 from '../../assets/scenes/scene-13.png';
import scene14 from '../../assets/scenes/scene-14.png';
import baspaRiverCutout from '../../assets/expedition/baspa-river-cutout.jpg';
import chichamBridgeCutout from '../../assets/expedition/chicham-bridge-cutout.jpg';
import atmosphereOverlays from '../../assets/expedition/atmosphere-overlays.png';

gsap.registerPlugin(ScrollTrigger);

type Stay = {
  title: string;
  hotel: string;
  location: string;
  nights: string;
  note: string;
  mapUrl: string;
};

type SceneTone = 'plains' | 'forest' | 'river' | 'snow' | 'desert' | 'spiritual' | 'village' | 'bridge' | 'lake' | 'return';
type CardSide = 'left' | 'right';
type Motif = 'road' | 'forest' | 'river' | 'village' | 'peak' | 'lake' | 'monastery' | 'market' | 'post' | 'bridge' | 'camp';

type Checkpoint = {
  name: string;
  day: string;
  date: string;
  leg: string;
  elevation: string;
  distance: string;
  drive?: string;
  x: number;
  y: number;
  scene: string;
  chapter: string;
  visual: string;
  story: string;
  mood: string;
  tone: SceneTone;
  motif: Motif;
  cardSide: CardSide;
  focus: { x: number; scale: number };
  pois: string[];
  stay?: Stay;
  cluster?: Array<{ name: string; detail: string }>;
};

const routeViewBox = {
  width: 390,
  height: 1800,
};

const mapSearch = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

const stays = {
  narkanda: {
    title: 'Narkanda Stay',
    hotel: 'Hotel Shyam Regency / Similar',
    location: 'Narkanda, Himachal Pradesh',
    nights: '1N',
    note: 'Mountain-entry overnight stay after the first long drive from Ludhiana.',
    mapUrl: mapSearch('Hotel Shyam Regency Narkanda Himachal Pradesh'),
  },
  sangla: {
    title: 'Sangla Valley Stay',
    hotel: 'Hotel DTH Mekak Resort / Similar',
    location: 'Sangla, Himachal Pradesh',
    nights: '1N',
    note: 'Valley stay near Baspa River after the Kinnaur and Sutlej-side approach.',
    mapUrl: mapSearch('Hotel DTH Mekak Resort Sangla Himachal Pradesh'),
  },
  kalpa: {
    title: 'Kalpa Stay',
    hotel: 'Wonderers Home Kalpa / Similar',
    location: 'Kalpa, Himachal Pradesh',
    nights: '1N',
    note: 'A Himalayan village night framed by Kinnaur Kailash views.',
    mapUrl: mapSearch('Wonderers Home Kalpa Himachal Pradesh'),
  },
  tabo: {
    title: 'Tabo Stay',
    hotel: 'Hotel Tenzin Brothers / Similar',
    location: 'Tabo, Himachal Pradesh',
    nights: '1N',
    note: 'Cold desert monastery stay after entering Spiti through Nako and Tabo.',
    mapUrl: mapSearch('Hotel Tenzin Brothers Tabo Himachal Pradesh'),
  },
  kaza: {
    title: 'Kaza Basecamp Stay',
    hotel: 'Hotel Khandoling Parasol / Similar',
    location: 'Kaza, Himachal Pradesh',
    nights: '2N',
    note: 'Two-night Spiti basecamp for Pin Valley, local market, Hikkim, Komic, and Langza.',
    mapUrl: mapSearch('Hotel Khandoling Parasol Kaza Himachal Pradesh'),
  },
  chandratal: {
    title: 'Chandratal Camp',
    hotel: 'DTH Camps / Similar',
    location: 'Chandratal, Himachal Pradesh',
    nights: '1N',
    note: 'High-altitude camp stay for Moon Lake, stargazing, and the expedition night.',
    mapUrl: mapSearch('DTH Camps Chandratal Himachal Pradesh'),
  },
  manali: {
    title: 'Manali Return Stay',
    hotel: 'Hotel Hive Cottages / Similar',
    location: 'Manali, Himachal Pradesh',
    nights: '1N',
    note: 'Green-valley return stay after exiting Spiti through the Atal Tunnel corridor.',
    mapUrl: mapSearch('Hotel Hive Cottages Manali Himachal Pradesh'),
  },
} satisfies Record<string, Stay>;

const checkpoints: Checkpoint[] = [
  {
    name: 'Ludhiana',
    day: 'Day 01',
    date: 'Date TBA',
    leg: 'Ludhiana -> Narkanda',
    elevation: '247 m',
    distance: 'Expedition start',
    drive: 'Early departure',
    x: 168,
    y: 88,
    scene: scene01,
    chapter: 'Departure From The Plains',
    visual: 'Warm plains, open highway, first light on the route spine.',
    story: 'The expedition begins quietly from Ludhiana, with the Himalayas still beyond the horizon and the road pulling north.',
    mood: 'Beginning, anticipation',
    tone: 'plains',
    motif: 'road',
    cardSide: 'right',
    focus: { x: -3, scale: 1.06 },
    pois: ['Punjab plains', 'Sutlej approach', 'Departure briefing'],
  },
  {
    name: 'Narkanda',
    day: 'Day 01',
    date: 'Date TBA',
    leg: 'Ludhiana -> Narkanda',
    elevation: '2,708 m',
    distance: 'Approx. 330 km',
    drive: '8-9 hr drive',
    x: 118,
    y: 190,
    scene: scene02,
    chapter: 'Narkanda Ascent',
    visual: 'Pine forest parallax, cool mountain fog, the first Himalayan climb.',
    story: 'The road narrows into pine country, air cools, and the expedition leaves the plains behind.',
    mood: 'Fresh, mountain entry',
    tone: 'forest',
    motif: 'forest',
    cardSide: 'right',
    focus: { x: 1, scale: 1.1 },
    pois: ['Pine forests', 'Shimla route', 'Mountain acclimatization'],
    stay: stays.narkanda,
  },
  {
    name: 'Sangla',
    day: 'Day 02',
    date: 'Date TBA',
    leg: 'Narkanda -> Sangla',
    elevation: '2,621 m',
    distance: 'Approx. 160 km',
    drive: '7-8 hr drive',
    x: 218,
    y: 296,
    scene: scene03,
    chapter: 'Sangla Valley',
    visual: 'Baspa River cuts through the valley with prayer flags and cliff roads.',
    story: 'The Baspa Valley opens in layers: river light, dark ridges, village roofs, and a slower mountain rhythm.',
    mood: 'Majestic, alive',
    tone: 'river',
    motif: 'river',
    cardSide: 'left',
    focus: { x: -6, scale: 1.12 },
    pois: ['Baspa River', 'Sangla Valley', 'Kinnaur region'],
    stay: stays.sangla,
  },
  {
    name: 'Chitkul',
    day: 'Day 03',
    date: 'Date TBA',
    leg: 'Sangla -> Chitkul -> Kalpa',
    elevation: '3,450 m',
    distance: 'Last village detour',
    drive: 'Local high-valley leg',
    x: 148,
    y: 398,
    scene: scene04,
    chapter: 'Chitkul And Kalpa',
    visual: 'Wooden houses, last-village silence, and snow peaks closing in.',
    story: 'Chitkul feels like the road is running out of sentences: wooden homes, prayer flags, and a sharp edge of snow.',
    mood: 'Remote, peaceful',
    tone: 'snow',
    motif: 'village',
    cardSide: 'right',
    focus: { x: 2, scale: 1.16 },
    pois: ['Last inhabited village', 'Baspa River', 'Wooden Kinnauri homes'],
  },
  {
    name: 'Kalpa',
    day: 'Day 03',
    date: 'Date TBA',
    leg: 'Sangla -> Chitkul -> Kalpa',
    elevation: '2,960 m',
    distance: 'Approx. 95 km',
    drive: '5-6 hr with Chitkul stop',
    x: 240,
    y: 506,
    scene: scene05,
    chapter: 'Kinnaur Kailash Focus',
    visual: 'Kinnaur Kailash becomes the visual anchor, huge and sacred.',
    story: 'At Kalpa, the mountains stop being scenery and become presence: still, close, and impossible to ignore.',
    mood: 'Sacred, majestic',
    tone: 'snow',
    motif: 'peak',
    cardSide: 'left',
    focus: { x: -5, scale: 1.18 },
    pois: ['Kinnaur Kailash Range', 'Kalpa village', 'Snow peak views'],
    stay: stays.kalpa,
  },
  {
    name: 'Nako',
    day: 'Day 04',
    date: 'Date TBA',
    leg: 'Kalpa -> Nako -> Tabo',
    elevation: '3,662 m',
    distance: 'Cold desert entry',
    drive: 'High-altitude approach',
    x: 162,
    y: 614,
    scene: scene06,
    chapter: 'Nako Cold Desert Entry',
    visual: 'Lake, wind-carved hills, and the palette shifting toward desert ochre.',
    story: 'The landscape changes language at Nako: water appears briefly, then the cold desert takes over.',
    mood: 'Raw, wild',
    tone: 'desert',
    motif: 'lake',
    cardSide: 'right',
    focus: { x: 1, scale: 1.12 },
    pois: ['Nako Lake', 'Cold desert village', 'High-altitude basin'],
  },
  {
    name: 'Tabo',
    day: 'Day 04',
    date: 'Date TBA',
    leg: 'Kalpa -> Nako -> Tabo',
    elevation: '3,280 m',
    distance: 'Approx. 170 km',
    drive: '7-8 hr drive',
    x: 250,
    y: 722,
    scene: scene07,
    chapter: 'Tabo Monastery Stillness',
    visual: 'Ancient walls, prayer flags, dust, and quiet spiritual gravity.',
    story: 'Tabo arrives like a held breath: old monastery walls, muted earth, and a sense of time slowing down.',
    mood: 'Spiritual, timeless',
    tone: 'spiritual',
    motif: 'monastery',
    cardSide: 'left',
    focus: { x: -4, scale: 1.14 },
    pois: ['Tabo Monastery', 'Prayer flags', 'Cold desert village'],
    stay: stays.tabo,
  },
  {
    name: 'Pin Valley',
    day: 'Day 05',
    date: 'Date TBA',
    leg: 'Tabo -> Pin Valley -> Kaza',
    elevation: '3,500 m',
    distance: 'National park loop',
    drive: 'Valley detour',
    x: 134,
    y: 828,
    scene: scene08,
    chapter: 'Pin Valley And Kaza',
    visual: 'Barren valley landforms drift through a colder, drier atmosphere.',
    story: 'Pin Valley opens as a spare wilderness: broad slopes, long shadows, and the silence of high desert.',
    mood: 'Vast, austere',
    tone: 'desert',
    motif: 'peak',
    cardSide: 'right',
    focus: { x: 4, scale: 1.1 },
    pois: ['Pin Valley National Park', 'Mud village approach', 'Barren valley'],
  },
  {
    name: 'Kaza',
    day: 'Day 05',
    date: 'Date TBA',
    leg: 'Tabo -> Pin Valley -> Kaza',
    elevation: '3,800 m',
    distance: 'Approx. 90 km',
    drive: '4-5 hr with Pin Valley',
    x: 226,
    y: 932,
    scene: scene08,
    chapter: 'Kaza Basecamp',
    visual: 'Market lights, cafes, village geometry, and the first dense information cluster.',
    story: 'Kaza becomes the expedition hub: practical, warm, and alive after days of cliff roads and monastery quiet.',
    mood: 'Basecamp, vibrant',
    tone: 'village',
    motif: 'market',
    cardSide: 'left',
    focus: { x: -2, scale: 1.16 },
    pois: ['Kaza market', 'Spiti cafes', 'Basecamp reset'],
    stay: stays.kaza,
    cluster: [
      { name: 'Market', detail: 'Local supplies, cafes, and warm evening windows.' },
      { name: 'Basecamp', detail: 'Two-night stay before the high-village circuit.' },
    ],
  },
  {
    name: 'Hikkim',
    day: 'Day 06',
    date: 'Date TBA',
    leg: 'Kaza local: Hikkim, Komic, Langza',
    elevation: '4,440 m',
    distance: 'High village circuit',
    drive: 'Local loop',
    x: 150,
    y: 1038,
    scene: scene09,
    chapter: 'High Village Loop',
    visual: 'Post office, thin air, and an intimate high-altitude pause.',
    story: 'The route folds into a local loop, moving from Kaza toward villages where everyday life sits above 4,000 meters.',
    mood: 'Curious, rare',
    tone: 'village',
    motif: 'post',
    cardSide: 'right',
    focus: { x: 3, scale: 1.16 },
    pois: ['Hikkim Post Office', 'High-altitude hamlet', 'Village trail'],
    stay: stays.kaza,
    cluster: [
      { name: 'Hikkim', detail: 'Postcards from one of the highest post offices.' },
      { name: 'Komic', detail: 'Remote monastery village and high viewpoints.' },
      { name: 'Langza', detail: 'Buddha statue, fossils, and wide-open sky.' },
    ],
  },
  {
    name: 'Komic',
    day: 'Day 06',
    date: 'Date TBA',
    leg: 'Kaza local: Hikkim, Komic, Langza',
    elevation: '4,587 m',
    distance: 'High village stop',
    drive: 'Local loop',
    x: 244,
    y: 1146,
    scene: scene09,
    chapter: 'Komic High Village',
    visual: 'A remote village hangs above a lunar valley.',
    story: 'Komic feels almost suspended: quiet homes, monastery edges, and horizons that stretch past the road.',
    mood: 'Thin-air, remote',
    tone: 'village',
    motif: 'monastery',
    cardSide: 'left',
    focus: { x: -5, scale: 1.12 },
    pois: ['Komic Village', 'High-altitude viewpoint', 'Tangyud Monastery area'],
    stay: stays.kaza,
    cluster: [
      { name: 'Hikkim', detail: 'Post office and high hamlet pause.' },
      { name: 'Komic', detail: 'Highest village mood and monastery ridge.' },
      { name: 'Langza', detail: 'Fossil slopes and Buddha statue ahead.' },
    ],
  },
  {
    name: 'Langza',
    day: 'Day 06',
    date: 'Date TBA',
    leg: 'Kaza local: Hikkim, Komic, Langza',
    elevation: '4,420 m',
    distance: 'Fossil village',
    drive: 'Local loop',
    x: 142,
    y: 1248,
    scene: scene09,
    chapter: 'Langza Buddha And Fossils',
    visual: 'Buddha statue, fossil slopes, ochre hills, and enormous sky.',
    story: 'Langza brings the high loop to a cinematic close, where fossils and faith sit in the same vast frame.',
    mood: 'Open, contemplative',
    tone: 'spiritual',
    motif: 'monastery',
    cardSide: 'right',
    focus: { x: 4, scale: 1.16 },
    pois: ['Langza Buddha Statue', 'Fossil slopes', 'Village viewpoint'],
    stay: stays.kaza,
  },
  {
    name: 'Key Monastery',
    day: 'Day 07',
    date: 'Date TBA',
    leg: 'Kaza -> Key Monastery -> Chicham Bridge -> Chandratal',
    elevation: '4,166 m',
    distance: 'Monastery ascent',
    drive: 'Adventure day start',
    x: 238,
    y: 1350,
    scene: scene07,
    chapter: 'Key Monastery Focus',
    visual: 'White monastery walls rise first, then the canyon scene prepares behind it.',
    story: 'Key Monastery stacks above the valley like an ancient lookout, spiritual and architectural at once.',
    mood: 'Iconic, spiritual',
    tone: 'spiritual',
    motif: 'monastery',
    cardSide: 'left',
    focus: { x: -3, scale: 1.18 },
    pois: ['Key Monastery', 'Spiti Valley view', 'Monastic complex'],
  },
  {
    name: 'Chicham Bridge',
    day: 'Day 07',
    date: 'Date TBA',
    leg: 'Kaza -> Key Monastery -> Chicham Bridge -> Chandratal',
    elevation: '4,145 m',
    distance: 'Gorge crossing',
    drive: 'Canyon crossing',
    x: 150,
    y: 1454,
    scene: scene10,
    chapter: 'Chicham Bridge Crossing',
    visual: 'A dramatic bridge cutout pushes into the foreground as dust thickens.',
    story: 'The route tightens into a canyon moment: steel, void, stone, and the visible scale of the road.',
    mood: 'Thrill, exposure',
    tone: 'bridge',
    motif: 'bridge',
    cardSide: 'right',
    focus: { x: 5, scale: 1.2 },
    pois: ['Chicham Bridge', 'Canyon crossing', 'High suspension bridge'],
  },
  {
    name: 'Chandratal',
    day: 'Day 07',
    date: 'Date TBA',
    leg: 'Kaza -> Chandratal',
    elevation: '4,300 m',
    distance: 'Moon Lake camp',
    drive: 'Long high-altitude day',
    x: 246,
    y: 1560,
    scene: scene11,
    chapter: 'Chandratal Night',
    visual: 'Lake, tents, stars, and a calm finish to the most cinematic day.',
    story: 'The road finally softens beside Chandratal: cold water, tent light, and a sky large enough to end the day.',
    mood: 'Peace, cosmic',
    tone: 'lake',
    motif: 'camp',
    cardSide: 'left',
    focus: { x: -2, scale: 1.12 },
    pois: ['Chandratal Lake', 'Kunzum Pass', 'Stargazing camp'],
    stay: stays.chandratal,
  },
  {
    name: 'Manali',
    day: 'Day 08',
    date: 'Date TBA',
    leg: 'Chandratal -> Manali',
    elevation: '2,050 m',
    distance: 'Approx. 110 km',
    drive: '6-7 hr drive',
    x: 146,
    y: 1642,
    scene: scene13,
    chapter: 'Return To Green',
    visual: 'Greens return, fog thins, and river valleys replace the cold desert.',
    story: 'Manali brings the descent: trees, softer air, and the emotional shift from expedition tension to return.',
    mood: 'Relief, refreshing',
    tone: 'return',
    motif: 'forest',
    cardSide: 'right',
    focus: { x: 2, scale: 1.08 },
    pois: ['Atal Tunnel', 'Green valleys', 'Kullu-Manali return'],
    stay: stays.manali,
  },
  {
    name: 'Kasol',
    day: 'Day 09',
    date: 'Date TBA',
    leg: 'Manali -> Kasol -> Chandigarh',
    elevation: '1,580 m',
    distance: 'Parvati pause',
    drive: 'Return journey stop',
    x: 224,
    y: 1704,
    scene: scene12,
    chapter: 'Kasol Pause',
    visual: 'River cafes, green air, and a final pause before the plains.',
    story: 'Kasol adds one softer note to the return, with river sound and cafe light before the final descent.',
    mood: 'Unwinding, warm',
    tone: 'return',
    motif: 'river',
    cardSide: 'left',
    focus: { x: -2, scale: 1.04 },
    pois: ['Parvati River', 'Kasol cafes', 'Return pause'],
  },
  {
    name: 'Chandigarh',
    day: 'Day 09',
    date: 'Date TBA',
    leg: 'Kasol -> Chandigarh',
    elevation: '321 m',
    distance: 'Journey complete',
    drive: 'Final descent',
    x: 174,
    y: 1764,
    scene: scene14,
    chapter: 'Completed Route Summary',
    visual: 'The full route glows yellow as the mountains recede into memory.',
    story: 'The expedition resolves in Chandigarh. The road ends, but the route remains lit as one continuous memory.',
    mood: 'Fulfillment, afterglow',
    tone: 'plains',
    motif: 'road',
    cardSide: 'right',
    focus: { x: 0, scale: 0.96 },
    pois: ['Full route complete', '9-day expedition', 'Return to the plains'],
  },
];

function makeRoutePath(points: Checkpoint[]) {
  return points
    .map((point, index) => {
      if (index === 0) {
        return `M ${point.x} ${point.y}`;
      }

      const previous = points[index - 1];
      const handleY = (previous.y + point.y) / 2;
      const lean = index % 2 === 0 ? 18 : -18;

      return `C ${previous.x + lean} ${handleY}, ${point.x - lean} ${handleY}, ${point.x} ${point.y}`;
    })
    .join(' ');
}

function getActiveCheckpointIndex(progress: number) {
  const scaled = gsap.utils.clamp(0, 1, progress) * (checkpoints.length - 1);

  return Math.min(checkpoints.length - 1, Math.floor(scaled + 0.08));
}

function getMotifIcon(motif: Motif) {
  if (motif === 'river') return Waves;
  if (motif === 'camp') return Tent;
  if (motif === 'bridge') return Route;
  if (motif === 'monastery') return Landmark;
  if (motif === 'market' || motif === 'village' || motif === 'post') return Building2;
  if (motif === 'forest' || motif === 'peak') return Mountain;
  return Compass;
}

export function CinematicRoute() {
  const routeSectionRef = useRef<HTMLElement | null>(null);
  const routePinRef = useRef<HTMLDivElement | null>(null);
  const routeProgressRef = useRef<SVGPathElement | null>(null);
  const terrainRef = useRef<HTMLImageElement | null>(null);
  const fogOneRef = useRef<HTMLDivElement | null>(null);
  const fogTwoRef = useRef<HTMLDivElement | null>(null);
  const dustRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const routePath = useMemo(() => makeRoutePath(checkpoints), []);
  const activeCheckpoint = checkpoints[activeIndex];
  const MotifIcon = getMotifIcon(activeCheckpoint.motif);
  const completedPercent = Math.round(progress * 100);
  const isMapReveal = progress < 0.045;
  const isComplete = progress > 0.965;
  const routeShift = -progress * (routeViewBox.height - 690);

  const mapStyle = {
    '--route-progress': progress,
    '--camera-x': `${activeCheckpoint.focus.x}vw`,
    '--camera-scale': activeCheckpoint.focus.scale,
    '--route-camera-offset': `${activeCheckpoint.focus.x * -4}px`,
    '--route-scale': 0.98 + (activeCheckpoint.focus.scale - 1) * 0.35,
    '--route-shift': `${routeShift}px`,
  } as CSSProperties;

  useEffect(() => {
    if (window.location.hash !== '#route-story') {
      return;
    }

    window.requestAnimationFrame(() => {
      document.getElementById('route-story')?.scrollIntoView();
    });
  }, []);

  useEffect(() => {
    const section = routeSectionRef.current;
    const pin = routePinRef.current;
    const routeProgress = routeProgressRef.current;

    if (!section || !pin || !routeProgress) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const routeLength = routeProgress.getTotalLength();
      const scrollEnd = () => `+=${Math.max(window.innerHeight * 13.5, checkpoints.length * 560)}`;

      gsap.set(routeProgress, {
        strokeDasharray: routeLength,
        strokeDashoffset: routeLength,
      });

      gsap.to(terrainRef.current, {
        scale: 1.18,
        xPercent: -4,
        yPercent: -3,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: scrollEnd,
          scrub: true,
        },
      });

      gsap.to(fogOneRef.current, {
        xPercent: 26,
        yPercent: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: scrollEnd,
          scrub: true,
        },
      });

      gsap.to(fogTwoRef.current, {
        xPercent: -30,
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: scrollEnd,
          scrub: true,
        },
      });

      gsap.to(dustRef.current, {
        xPercent: 18,
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: scrollEnd,
          scrub: true,
        },
      });

      gsap.to('.parallax-depth--near', {
        yPercent: -24,
        xPercent: -12,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: scrollEnd,
          scrub: true,
        },
      });

      gsap.to('.parallax-depth--mid', {
        yPercent: 18,
        xPercent: 10,
        scale: 1.04,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: scrollEnd,
          scrub: true,
        },
      });

      gsap.to(routeProgress, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: scrollEnd,
          pin,
          scrub: 0.82,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const nextProgress = Number(self.progress.toFixed(4));
            const nextIndex = getActiveCheckpointIndex(nextProgress);

            setProgress(nextProgress);
            setActiveIndex((current) => (current === nextIndex ? current : nextIndex));
          },
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <main className="spiti-story">
      <section className="story-hero" aria-label="Spiti Odyssey introduction">
        <img alt="" className="story-hero__terrain" draggable={false} src={terrainPackage} />
        <img alt="" className="story-hero__atmosphere" draggable={false} src={atmosphereOverlays} />
        <div className="story-hero__shade" />
        <div className="story-hero__route-glow" />
        <div className="story-hero__content">
          <span className="story-hero__kicker">3D Himalayan Expedition</span>
          <h1>Spiti Odyssey</h1>
          <p>Ludhiana to Chandigarh through pine forests, Kinnaur cliffs, monasteries, high villages, Chicham Bridge, and Chandratal.</p>
          <a href="#route-story">
            <MapPinned size={17} />
            Begin the Route
          </a>
        </div>
        <div className="story-hero__scroll-cue" aria-hidden="true">
          <span />
          Scroll
        </div>
      </section>

      <section
        className={`route-story route-story--${activeCheckpoint.tone}`}
        id="route-story"
        ref={routeSectionRef}
        style={mapStyle}
        aria-label="Spiti Odyssey scroll traced route"
      >
        <div className="route-story__pin" ref={routePinRef}>
          <div className="terrain-camera">
            <img alt="" className="route-story__terrain" draggable={false} ref={terrainRef} src={terrainPackage} />
            <div className="route-story__terrain-grade" />
          </div>

          <div className="route-story__shade" />
          <div className="atmosphere atmosphere--atlas" aria-hidden="true">
            <img alt="" draggable={false} src={atmosphereOverlays} />
          </div>
          <div className="atmosphere atmosphere--fog-one" ref={fogOneRef} aria-hidden="true" />
          <div className="atmosphere atmosphere--fog-two" ref={fogTwoRef} aria-hidden="true" />
          <div className="atmosphere atmosphere--dust" ref={dustRef} aria-hidden="true" />
          <div className="atmosphere atmosphere--stars" aria-hidden="true" />
          <div className="atmosphere atmosphere--light" aria-hidden="true" />

          <div className="route-story__topline">
            <div>
              <span>{isMapReveal ? 'Route Map Reveal' : activeCheckpoint.chapter}</span>
              <h2>{isMapReveal ? 'Ludhiana start lock' : activeCheckpoint.name}</h2>
            </div>
            <div className="route-story__progress" aria-label={`${completedPercent}% route completed`}>
              <i style={{ transform: `scaleX(${Math.max(progress, 0.02)})` }} />
              <strong>{completedPercent}%</strong>
            </div>
          </div>

          <div className="route-map-shell" aria-label="Cinematic route map from Ludhiana to Chandigarh">
            <div className="route-map-shell__shadow" />
            <div className="route-canvas">
              <svg
                className="route-svg"
                role="img"
                aria-label="Traced Spiti Odyssey route from Ludhiana to Chandigarh"
                viewBox={`0 0 ${routeViewBox.width} ${routeViewBox.height}`}
              >
                <path className="route-svg__line route-svg__line--halo" d={routePath} />
                <path className="route-svg__line route-svg__line--base" d={routePath} />
                <path className="route-svg__line route-svg__line--progress" d={routePath} ref={routeProgressRef} />
              </svg>

              <div className="route-checkpoints">
                {checkpoints.map((checkpoint, index) => (
                  <div
                    className={`route-checkpoint ${index <= activeIndex ? 'is-reached' : ''} ${
                      index === activeIndex ? 'is-active' : ''
                    }`}
                    key={checkpoint.name}
                    style={{
                      left: `${(checkpoint.x / routeViewBox.width) * 100}%`,
                      top: `${(checkpoint.y / routeViewBox.height) * 100}%`,
                    }}
                  >
                    <span className="route-checkpoint__pin">
                      <span />
                    </span>
                    <span className="route-checkpoint__label">{checkpoint.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {isMapReveal ? (
              <motion.aside
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                className="route-intro-panel"
                exit={{ opacity: 0, y: -18, filter: 'blur(8px)' }}
                initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                key="route-intro"
                transition={{ duration: 0.45, ease: [0.2, 0.7, 0.22, 1] }}
              >
                <span>Expedition Spine</span>
                <h3>Scroll to trace the route.</h3>
                <p>The gray line holds the full itinerary. The yellow line marks completed ground as each checkpoint activates.</p>
                <div>
                  <i />
                  <strong>Upcoming route</strong>
                  <i />
                  <strong>Completed route</strong>
                </div>
              </motion.aside>
            ) : null}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              className={`scene-art scene-art--${activeCheckpoint.cardSide}`}
              exit={{ opacity: 0, y: 24, scale: 0.97, filter: 'blur(10px)' }}
              initial={{ opacity: 0, y: 34, scale: 0.97, filter: 'blur(10px)' }}
              key={`${activeCheckpoint.name}-scene`}
              transition={{ duration: 0.5, ease: [0.2, 0.7, 0.22, 1] }}
              aria-hidden="true"
            >
              <img className="scene-art__photo parallax-depth--mid" alt="" draggable={false} src={activeCheckpoint.scene} />
              <div className="scene-art__shade" />
              <div className="scene-art__caption">
                <MotifIcon size={17} />
                <span>{activeCheckpoint.mood}</span>
              </div>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {activeCheckpoint.tone === 'river' ? (
              <motion.img
                animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                className="cutout cutout--river parallax-depth--near"
                exit={{ opacity: 0, x: -80, y: 26, scale: 0.94 }}
                initial={{ opacity: 0, x: -120, y: 42, scale: 0.92 }}
                key="river-cutout"
                src={baspaRiverCutout}
                alt=""
                draggable={false}
                transition={{ duration: 0.62, ease: [0.2, 0.7, 0.22, 1] }}
              />
            ) : null}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {activeCheckpoint.tone === 'bridge' ? (
              <motion.img
                animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                className="cutout cutout--bridge parallax-depth--near"
                exit={{ opacity: 0, x: 90, y: 30, scale: 0.94 }}
                initial={{ opacity: 0, x: 130, y: 46, scale: 0.92 }}
                key="bridge-cutout"
                src={chichamBridgeCutout}
                alt=""
                draggable={false}
                transition={{ duration: 0.62, ease: [0.2, 0.7, 0.22, 1] }}
              />
            ) : null}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.section
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              className={`itinerary-card itinerary-card--${activeCheckpoint.cardSide}`}
              exit={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
              key={`${activeCheckpoint.name}-itinerary`}
              transition={{ duration: 0.38, ease: [0.2, 0.7, 0.22, 1] }}
            >
              <div className="itinerary-card__meta">
                <span>
                  <CircleDot size={14} />
                  {activeCheckpoint.day}
                </span>
                <span>
                  <CalendarDays size={14} />
                  {activeCheckpoint.date}
                </span>
              </div>
              <h3>{activeCheckpoint.leg}</h3>
              <p>{activeCheckpoint.story}</p>
              <div className="itinerary-card__stats">
                <span>{activeCheckpoint.distance}</span>
                <span>{activeCheckpoint.elevation}</span>
                {activeCheckpoint.drive ? <span>{activeCheckpoint.drive}</span> : null}
              </div>
              <div className="itinerary-card__pois">
                {activeCheckpoint.pois.map((poi) => (
                  <span key={poi}>{poi}</span>
                ))}
              </div>
              {activeCheckpoint.cluster ? (
                <div className="itinerary-card__cluster">
                  {activeCheckpoint.cluster.map((item) => (
                    <article key={item.name}>
                      <strong>{item.name}</strong>
                      <span>{item.detail}</span>
                    </article>
                  ))}
                </div>
              ) : null}
            </motion.section>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {activeCheckpoint.stay ? (
              <motion.aside
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                className={`hotel-card hotel-card--${activeCheckpoint.cardSide}`}
                exit={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
                initial={{ opacity: 0, y: 22, filter: 'blur(8px)' }}
                key={`${activeCheckpoint.name}-hotel`}
                transition={{ duration: 0.38, ease: [0.2, 0.7, 0.22, 1], delay: 0.03 }}
              >
                <div className="hotel-card__icon">
                  {activeCheckpoint.stay.title.includes('Camp') ? <Tent size={18} /> : <Hotel size={18} />}
                </div>
                <div>
                  <span>{activeCheckpoint.stay.title} / {activeCheckpoint.stay.nights}</span>
                  <h3>{activeCheckpoint.stay.hotel}</h3>
                  <p>{activeCheckpoint.stay.note}</p>
                  <a href={activeCheckpoint.stay.mapUrl} rel="noreferrer" target="_blank">
                    View on Google Maps
                    <ExternalLink size={14} />
                  </a>
                </div>
              </motion.aside>
            ) : null}
          </AnimatePresence>

          <div className="route-story__compass" aria-hidden="true">
            <Compass />
            <span>N</span>
          </div>

          <div className={`completion-orbit ${isComplete ? 'is-visible' : ''}`} aria-hidden="true">
            <Sparkles />
            <span>Journey complete</span>
          </div>
        </div>
      </section>

      <section className="expedition-summary" aria-label="Spiti Odyssey route completion">
        <img alt="" draggable={false} src={scene14} />
        <div className="expedition-summary__shade" />
        <div className="expedition-summary__content">
          <span>Completed Route Summary</span>
          <h2>The full expedition is now traced.</h2>
          <p>9 days, 18 checkpoints, 7 featured stays, and one continuous route from Ludhiana to Chandigarh through Spiti Valley.</p>
          <div className="summary-strip">
            <strong>Ludhiana</strong>
            <i />
            <strong>Spiti Valley</strong>
            <i />
            <strong>Chandigarh</strong>
          </div>
        </div>
      </section>
    </main>
  );
}
