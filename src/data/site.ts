export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  questCode: string;
  title: string;
  subtitle: string;
  category: '3D & CGI' | 'Advertising' | 'Key Visuals';
  year: string;
  publishDate: string;
  client: string;
  role: string;
  tools: string[];
  fields: string[];
  behanceUrl: string;
  externalUrl?: { label: string; href: string };
  vimeoUrl?: string;
  cover: string;
  summary: string;
  story: string[];
  appreciations?: number;
  views?: number;
  gallery: ProjectImage[];
}

export interface ArchiveItem {
  title: string;
  category: 'Gaming & Sci-Fi' | 'Commercial' | '3D & Matte';
  cover: string;
  behanceUrl: string;
  views: number;
  appreciations: number;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  skills: string[];
}

export const site = {
  name: 'Ahmed Hany',
  handle: 'AHMED_GALLERY',
  role: 'Visual Artist · 3D Generalist · Retoucher',
  shortRole: 'Visual Artist & 3D Generalist',
  location: 'Cairo, Egypt',
  coordinates: '30.0444° N · 31.2357° E',
  availability: 'Available for Freelance & Full-Time',
  url: 'https://ahmedhany.design',
  email: 'ahmedhany5324@gmail.com',
  phone: '+201150560307',
  avatar:
    'https://pps.services.adobe.com/api/profile/E4AC39445B0D85580A495C1F@AdobeID/image/6f838363-247e-4a07-b2c9-5b0a1ae75b53/230',
  description:
    'Portfolio of Ahmed Hany, a Cairo-based Visual Artist, 3D Generalist, and Retoucher crafting 3D CGI, advertising key visuals, and commercial campaigns.',
  bio:
    'Creative Visual Artist & 3D Generalist with 5+ years of experience across Advertising, Social Media campaigns, Digital Art, Photo Manipulation, Retouching, and 3D Visualization & Animation.',
  stats: [
    { label: 'Project Views', value: '12,238', code: 'VIS' },
    { label: 'Appreciations', value: '1,011', code: 'REP' },
    { label: 'Behance Works', value: '36', code: 'QST' },
    { label: 'Experience', value: '5+ YRS', code: 'LVL' },
  ],
  socials: [
    { label: 'Behance', href: 'https://www.behance.net/Ahmed_Gallery' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ahmedhanydesigner/' },
    { label: 'ArtStation', href: 'https://www.artstation.com/ahmedhany15' },
    { label: 'Instagram', href: 'https://instagram.com/a7med.hany1' },
    { label: 'Linktree', href: 'https://linktr.ee/ahmedhany911' },
  ],
  resumeUrl:
    'https://drive.google.com/file/d/17h-Ka4-u7YG1Jqtny0S4-uFGyui3bXvq/view?usp=sharing',
  brandsUrl:
    'https://drive.google.com/file/d/1bzjvTzTT2eq8eQ47bW0VtvFL1QjIIJlq/view?usp=sharing',
};

export const featuredProjects: Project[] = [
  {
    slug: 'maa-althahab-3d',
    questCode: 'Q-01',
    title: 'MAA ALTHAHAB',
    subtitle: '3D Visualization & Luxury Fragrance Animation',
    category: '3D & CGI',
    year: '2024',
    publishDate: 'November 2, 2024',
    client: 'MAA ALTHAHAB',
    role: '3D Generalist · Look Dev · Animation',
    tools: ['Blender 3D', 'Cycles Render', 'Photoshop', 'Premiere Pro', 'Illustrator'],
    fields: ['3D Modeling', 'CGI', 'Advertising'],
    behanceUrl:
      'https://www.behance.net/gallery/211618511/MAA-ALTHAHAB-3D-Visualization-Animation',
    externalUrl: {
      label: 'Featured on Ads of the World',
      href: 'https://www.adsoftheworld.com/campaigns/perfume-3d-visualization-amp-animation',
    },
    vimeoUrl: 'https://vimeo.com/1025751482',
    cover:
      'https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/1bcddf211618511.Y3JvcCwxOTk0LDE1NTksMCwxOQ.jpg',
    summary:
      'Full 3D product modeling, look development, lighting, and animated commercial reveal crafted in Blender Cycles for MAA ALTHAHAB fragrance.',
    story: [
      'Built from scratch in Blender 3D and rendered in Cycles, this campaign translates luxury perfumery into high-contrast sculptural glass, brushed gold reflections, and atmospheric studio lighting.',
      'The production spanned reference studies, custom bottle modeling, ambient occlusion passes, material look development, and a final animated showcase featured on Ads of the World.',
    ],
    appreciations: 21,
    views: 1313,
    gallery: [
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/642ed7211618511.672687451fe51.jpg',
        alt: 'MAA ALTHAHAB 3D hero bottle visual',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/fd262a211618511.672693ca69167.jpg',
        alt: 'MAA ALTHAHAB dramatic studio lighting shot',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/884f6d211618511.672693ca6b027.jpg',
        alt: 'MAA ALTHAHAB ambient occlusion and final render comparison',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/930c55211618511.672693ca697f2.jpg',
        alt: 'MAA ALTHAHAB texturing and 3D modeling breakdown',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/25c268211618511.672687451ca9e.jpg',
        alt: 'MAA ALTHAHAB 3D wireframe and geometry study',
      },
    ],
  },
  {
    slug: 'world-cup-2026-visual',
    questCode: 'Q-02',
    title: 'World Cup 2026',
    subtitle: 'The Night Is Long… and Coffee Is Ready',
    category: 'Key Visuals',
    year: '2026',
    publishDate: 'June 15, 2026',
    client: 'Abu Auf Coffee (Concept)',
    role: 'Visual Artist · Photo Manipulation · Concept',
    tools: ['Adobe Photoshop'],
    fields: ['Graphic Design', 'Advertising', 'Visualization'],
    behanceUrl:
      'https://www.behance.net/gallery/251157563/World-Cup-2026-Advertising-Visual',
    cover:
      'https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/006764251157563.Y3JvcCwyMTU4LDE2ODgsNDExLDA.jpg',
    summary:
      'A surreal advertising key visual inspired by late-night World Cup matches in Egypt and the Arab world, where football stars burst out of the TV to wake a dozing fan.',
    story: [
      'With World Cup 2026 matches airing in the middle of the night across Egypt and the MENA region, staying awake becomes a shared ritual.',
      'This visual blends a modest Egyptian living room with stadium-scale energy and playful surrealism, positioning Abu Auf Coffee as the essential companion that keeps match night alive.',
    ],
    appreciations: 10,
    views: 115,
    gallery: [
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/26ad3e251157563.6a302ba5f3bec.png',
        alt: 'World Cup 2026 Abu Auf Coffee main key visual',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/98409e251157563.6a302ba6004ad.png',
        alt: 'World Cup 2026 detail crop and lighting',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/25ecd8251157563.6a302ba5f3fb0.jpg',
        alt: 'World Cup 2026 campaign presentation',
      },
    ],
  },
  {
    slug: 'we-telecommunication-esim',
    questCode: 'Q-03',
    title: 'WE Telecom eSIM',
    subtitle: '3D Modeling & Outdoor Advertising Campaign',
    category: 'Advertising',
    year: '2025',
    publishDate: 'February 17, 2025',
    client: 'WE Telecommunication',
    role: 'Visual Designer · 3D Modeler · Retoucher',
    tools: ['Blender', 'Adobe Photoshop', 'Adobe Illustrator'],
    fields: ['Advertising', 'Graphic Design', 'Visualization'],
    behanceUrl:
      'https://www.behance.net/gallery/219436701/We-Telecommunication-Advertising-Campaign',
    externalUrl: {
      label: 'Featured on Ads of the World',
      href: 'https://www.adsoftheworld.com/campaigns/esim-telecommunication-advertising-campaign',
    },
    cover:
      'https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/e81bf8219436701.Y3JvcCwxOTk4LDE1NjIsMCw0NA.jpg',
    summary:
      'High-impact key visuals and bespoke 3D eSIM hardware modeling produced for WE Telecommunication, featured on Ads of the World.',
    story: [
      'Designed to communicate the shift to next-generation digital connectivity, the campaign pairs custom 3D-modeled eSIM assets with bold outdoor-ready compositions.',
      'Delivered across two hero key visuals with detailed before-and-after retouching and lighting breakdowns.',
    ],
    appreciations: 5,
    views: 124,
    gallery: [
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/78b7b8219436701.67b293b552069.jpg',
        alt: 'WE Telecommunication eSIM Key Visual 1',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/29d328219436701.67b286be713f6.jpg',
        alt: 'WE Telecommunication eSIM Key Visual 2',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/e84856219436701.67b286be6f989.jpg',
        alt: 'WE eSIM 3D modeling pass',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/c57964219436701.67b286be70808.jpg',
        alt: 'WE campaign lighting detail',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/6272a6219436701.67b2932b7784f.jpg',
        alt: 'WE campaign outdoor adaptation',
      },
    ],
  },
  {
    slug: 'saudi-market-campaigns',
    questCode: 'Q-04',
    title: 'Saudi Market Campaigns',
    subtitle: 'Multi-Brand Social & Key Visual Anthology',
    category: 'Advertising',
    year: '2026',
    publishDate: 'August 29, 2026',
    client: 'Alpha Studio (Riyadh) — Drizzle, Hololy, Grato, Malek El Bahariz',
    role: 'Visual Designer & Retoucher',
    tools: ['Adobe Photoshop', 'Nano Banana Pro'],
    fields: ['Advertising', 'Graphic Design', 'Visualization'],
    behanceUrl:
      'https://www.behance.net/gallery/254956931/Social-Media-Campaigns-in-Saudi-Market',
    cover:
      'https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/c95b73254956931.Y3JvcCw0MjM2LDMzMTQsMzY3LDA.jpg',
    summary:
      'A curated collection of social media campaigns and retouched key visuals created at Alpha Studio in Riyadh for Drizzle, Hololy, Grato, Alpha Media, and Malek El Bahariz.',
    story: [
      'Produced during Ahmed’s tenure as Visual Designer & Retoucher at Alpha Studio in Riyadh, this anthology spans food, hospitality, tech, and media brands tailored to the Saudi market.',
      'Each campaign balances brand-specific visual identity with punchy storytelling, bespoke retouching, and scroll-stopping commercial composition.',
    ],
    appreciations: 0,
    views: 13,
    gallery: [
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/a26277254956931.6a92575450e93.jpg',
        alt: 'Saudi Market Campaigns overview showcase',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/316139254956931.6a92575347f4a.png',
        alt: 'Hololy campaign key visual',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/c88aa3254956931.6a92575347819.png',
        alt: 'Grato brand social media visual',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_3840_webp/62c9d0254956931.6a925753470bc.png',
        alt: 'Drizzle campaign composition',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/488daf254956931.6a925753cffb2.png',
        alt: 'Alpha Media Saudi campaign graphic',
      },
    ],
  },
  {
    slug: 'barbican-3d-visual',
    questCode: 'Q-05',
    title: 'Barbican 3D',
    subtitle: 'Beverage 3D Visual Design & Look Development',
    category: '3D & CGI',
    year: '2024',
    publishDate: 'July 23, 2024',
    client: 'Barbican',
    role: '3D Artist · Lighting · Post-Processing',
    tools: ['Blender 3D', 'Blender Cycles', 'Adobe Photoshop'],
    fields: ['Advertising', 'Visualization', '3D Modeling'],
    behanceUrl:
      'https://www.behance.net/gallery/203857283/Barbican-3D-Visual-Design',
    cover:
      'https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/5a4158203857283.Y3JvcCwyNTkwLDIwMjUsMCwyMzc.png',
    summary:
      'Tactile 3D beverage visualization combining procedural condensation, realistic glass refraction in Cycles, and crisp commercial post-processing.',
    story: [
      'Crafted in Blender Cycles and finished in Photoshop, this piece explores hyper-clean product presentation from raw clay mesh to wet glass shaders and dramatic studio color grading.',
      'Every pass from modeling and material setup to final retouching was documented to showcase the craft behind modern CGI product advertising.',
    ],
    appreciations: 18,
    views: 155,
    gallery: [
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/560d99203857283.669f68042d974.jpg',
        alt: 'Barbican 3D main commercial visual',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/513bf6203857283.669f66e26be5d.png',
        alt: 'Barbican 3D model and texture close-up',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/f12fb2203857283.669f66e26c82f.png',
        alt: 'Barbican Cycles render detail',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/f49566203857283.669f66e26d059.png',
        alt: 'Barbican post-processing detail',
      },
    ],
  },
  {
    slug: 'hugo-boss-advertising',
    questCode: 'Q-06',
    title: 'Hugo Boss',
    subtitle: 'Luxury Fragrance Advertising & Retouching',
    category: 'Key Visuals',
    year: '2023',
    publishDate: 'May 24, 2023',
    client: 'Hugo Boss (Spec Campaign)',
    role: 'Visual Artist · Retoucher · Art Direction',
    tools: ['Adobe Photoshop', 'Adobe Lightroom'],
    fields: ['Graphic Design', 'Advertising', 'Digital Art'],
    behanceUrl:
      'https://www.behance.net/gallery/171395817/Hugo-Boss-Advertising-Project',
    cover:
      'https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/ddfc7d171395817.Y3JvcCwzMDk5LDI0MjQsMTE1LDE4NA.jpg',
    summary:
      'Moody, sculptural fragrance campaign featuring two hero key visuals, precision glass retouching, and full web & social rollouts.',
    story: [
      'One of Ahmed’s most appreciated Behance works (42 appreciations, 557 views), this project demonstrates precision luxury retouching, specular highlight control, and atmospheric color grading.',
      'Delivered with full before-and-after breakdowns alongside digital banner and website presentation mockups.',
    ],
    appreciations: 42,
    views: 557,
    gallery: [
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/aebbb5171395817.646e09488be52.jpg',
        alt: 'Hugo Boss Advertising Key Visual 1',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/5d286c171395817.64728c47b4269.jpg',
        alt: 'Hugo Boss Key Visual 2',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/4efb4d171395817.646e094890350.jpg',
        alt: 'Hugo Boss bottle retouching detail',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/e43366171395817.646e0948913ab.jpg',
        alt: 'Hugo Boss before and after composite',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/7edc2a171395817.646e094895f54.jpg',
        alt: 'Hugo Boss web and social rollout',
      },
    ],
  },
  {
    slug: 'genesis-gv70-advertising',
    questCode: 'Q-07',
    title: 'Genesis GV70',
    subtitle: 'Automotive Key Visuals & Compositing Series',
    category: 'Key Visuals',
    year: '2023',
    publishDate: 'December 7, 2023',
    client: 'Genesis (Automotive Series)',
    role: 'Visual Artist · Automotive Retoucher',
    tools: ['Adobe Photoshop', 'Adobe Lightroom', 'Adobe Camera Raw'],
    fields: ['Digital Art', 'Graphic Design', 'Advertising'],
    behanceUrl:
      'https://www.behance.net/gallery/186129671/Genesis-GV70-Advertising-Project',
    cover:
      'https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/11933b186129671.Y3JvcCwyNjA0LDIwMzcsMTI4LDEwOQ.jpg',
    summary:
      'Five cinematic automotive key visuals showcasing precision paint reflections, dramatic environmental compositing, and bespoke grading.',
    story: [
      'Automotive advertising demands millimeter-level control over metallic reflections, horizon perspective, and ambient shadow grounding.',
      'This five-part series places the Genesis GV70 across contrasting nocturnal and architectural backdrops with full breakdown passes.',
    ],
    appreciations: 13,
    views: 195,
    gallery: [
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/8999db186129671.65718cbfcd764.jpg',
        alt: 'Genesis GV70 hero automotive visual',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/166968186129671.656ff731c7afe.jpg',
        alt: 'Genesis GV70 visual 2',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/b8537b186129671.656ff731d1efb.jpg',
        alt: 'Genesis GV70 visual 3',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/f2dc94186129671.656ff731cbfcb.jpg',
        alt: 'Genesis GV70 visual 4',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/5a50a9186129671.656ff731cdb48.jpg',
        alt: 'Genesis GV70 visual 5',
      },
    ],
  },
  {
    slug: 'cgi-vfx-advertising',
    questCode: 'Q-08',
    title: '3D CGI / VFX Reels',
    subtitle: 'FOOH & Commercial VFX for TotalEnergies, OulikNano & Omwah',
    category: '3D & CGI',
    year: '2024',
    publishDate: 'December 11, 2024',
    client: 'TotalEnergies · OulikNano · Omwah Shampoo',
    role: '3D Generalist · VFX Compositor',
    tools: ['Blender 3D', 'Cycles Render', 'Nuke', 'Premiere Pro', 'Photoshop'],
    fields: ['Advertising', 'CGI', 'Visual Effects'],
    behanceUrl:
      'https://www.behance.net/gallery/214547567/3D-CGI-VFX-Advertising-Projects',
    vimeoUrl: 'https://vimeo.com/1038282392',
    cover:
      'https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/6b0d60214547567.Y3JvcCwxOTk4LDE1NjIsMCww.jpg',
    summary:
      'Real-world camera tracking, 3D Cycles rendering, and Nuke compositing for three commercial CGI/VFX advertising films across Egypt and Jordan.',
    story: [
      'A triple-feature commercial VFX reel spanning a TotalEnergies gas station opening film, OulikNano New Year Cream, and a CGI/VFX spot for Omwah Shampoo in Jordan.',
      'Combines Blender 3D animation and Cycles rendering with Nuke compositing to merge oversized 3D assets seamlessly into live-action footage.',
    ],
    appreciations: 27,
    views: 440,
    gallery: [
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/73c248214547567.6759d5c723f1a.png',
        alt: '3D CGI VFX Advertising Projects frame 1',
      },
      {
        src: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/8ae557214547567.6759d5c7234c6.png',
        alt: '3D CGI VFX Advertising Projects frame 2',
      },
      {
        src: 'https://i.vimeocdn.com/video/1960448217-f450a309c321ba34b38813dfdd51759e83ddaaf142c2b420f22b40cdb5c643f1-d?mw=1400&mh=2489&q=70',
        alt: 'TotalEnergies CGI Video poster frame',
      },
    ],
  },
];

export const vaultArchive: ArchiveItem[] = [
  {
    title: 'Elden Ring Artwork Poster',
    category: 'Gaming & Sci-Fi',
    cover:
      'https://mir-s3-cdn-cf.behance.net/projects/808/ccff9d159170727.6412f6ad0f73b.png',
    behanceUrl:
      'https://www.behance.net/gallery/159170727/Elden-Ring-Artwork-Poster',
    views: 131,
    appreciations: 10,
  },
  {
    title: 'God of War Ragnarok Artwork',
    category: 'Gaming & Sci-Fi',
    cover:
      'https://mir-s3-cdn-cf.behance.net/projects/808/13af31128108309.Y3JvcCwxOTg1LDE1NTMsMCww.jpg',
    behanceUrl:
      'https://www.behance.net/gallery/128108309/God-of-War-Ragnarok-Artwork',
    views: 193,
    appreciations: 11,
  },
  {
    title: 'PS5-VR2 // Advertising Project',
    category: 'Gaming & Sci-Fi',
    cover:
      'https://mir-s3-cdn-cf.behance.net/projects/808/04963a177988205.Y3JvcCwxOTQwLDE1MTgsMjc4LDA.jpg',
    behanceUrl:
      'https://www.behance.net/gallery/177988205/PS5-VR2-Advertising-Project',
    views: 120,
    appreciations: 10,
  },
  {
    title: '"Project Y" / Ronin of the Divine Wind',
    category: 'Gaming & Sci-Fi',
    cover:
      'https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/7d0433195828695.Y3JvcCwxMjM4LDk2OCw1ODUsNjA0.jpg',
    behanceUrl:
      'https://www.behance.net/gallery/195828695/Project-Y-Ronin-of-the-Divine-Wind-Artwork',
    views: 141,
    appreciations: 15,
  },
  {
    title: 'Blade Runner 2049 Artwork',
    category: 'Gaming & Sci-Fi',
    cover:
      'https://mir-s3-cdn-cf.behance.net/projects/808/56542e165543053.Y3JvcCwxODQxLDE0NDAsNzIsMA.jpg',
    behanceUrl:
      'https://www.behance.net/gallery/165543053/Blade-Runner-2049-Artwork',
    views: 450,
    appreciations: 28,
  },
  {
    title: 'Islamic Golden Age Matte Painting',
    category: '3D & Matte',
    cover:
      'https://mir-s3-cdn-cf.behance.net/projects/404/396dee170138971.Y3JvcCw3MzQsNTc0LDEzMiw3Mg.jpg',
    behanceUrl:
      'https://www.behance.net/gallery/170138971/Islamic-Golden-Age-Matte-Painting',
    views: 463,
    appreciations: 35,
  },
  {
    title: 'Porsche Taycan Turbo S // Ad Project',
    category: 'Commercial',
    cover:
      'https://mir-s3-cdn-cf.behance.net/projects/808/449738170565085.Y3JvcCwyNzA2LDIxMTcsNzkwLDA.jpg',
    behanceUrl:
      'https://www.behance.net/gallery/170565085/Porsche-Taycan-Turbo-S-Advertising-Project',
    views: 289,
    appreciations: 28,
  },
  {
    title: 'Coca-Cola Christmas Advertising',
    category: 'Commercial',
    cover:
      'https://mir-s3-cdn-cf.behance.net/projects/808/8b47fa160809745.Y3JvcCwxOTg1LDE1NTMsNDA3LDA.jpg',
    behanceUrl:
      'https://www.behance.net/gallery/160809745/CocaCola-Christmas-Advertising-Project',
    views: 420,
    appreciations: 25,
  },
];

export const experience: ExperienceItem[] = [
  {
    role: 'Visual Designer & Retoucher',
    company: 'Alpha Media / Alpha Studio',
    location: 'Riyadh, Saudi Arabia · Remote',
    period: 'Feb 2025 – Mar 2026',
    type: 'Full-Time',
    skills: ['Art Direction', 'Creative Concept Design', 'Retouching'],
  },
  {
    role: 'Senior / Mid-Level Graphic Designer & Visualizer',
    company: 'Blue Advertising Agency',
    location: 'Cairo, Egypt · On-Site',
    period: 'Oct 2023 – Sep 2025',
    type: 'Full-Time',
    skills: ['3D Visualization', 'Key Visuals', 'Advertising Campaigns'],
  },
  {
    role: 'Freelance Graphic Designer',
    company: 'Shipt Hail Real Estate',
    location: 'Saudi Arabia · Remote',
    period: 'Jun 2023 – Sep 2023',
    type: 'Freelance',
    skills: ['Adobe Photoshop', 'Social Media Advertising'],
  },
  {
    role: 'Freelance Graphic Designer',
    company: 'Energy-UP Training Consultants',
    location: 'Muscat, Oman · Remote',
    period: 'Apr 2023 – Aug 2023',
    type: 'Freelance',
    skills: ['Adobe Photoshop', 'Graphic Design'],
  },
  {
    role: 'Graphic Designer',
    company: 'City Wood',
    location: 'Cairo, Egypt · On-Site',
    period: 'Jan 2023 – Apr 2023',
    type: 'Full-Time',
    skills: ['Poster Design', 'Adobe Photoshop', 'Social Media'],
  },
  {
    role: 'Junior Graphic Designer',
    company: 'Abo Omar Restaurants',
    location: 'Cairo, Egypt · On-Site',
    period: 'Oct 2021 – Mar 2022',
    type: 'Full-Time',
    skills: ['Adobe Photoshop', 'Social Media Marketing'],
  },
];

export const education = {
  institution: 'Helwan University Cairo',
  degree: 'Business / Commerce, General',
  period: '2021 – 2025',
};

export const toolLoadout = [
  { name: 'Blender 3D & Cycles', slot: 'Primary 3D Engine', tier: 'Master' },
  { name: 'Adobe Photoshop', slot: 'Retouching & Key Visuals', tier: 'Master' },
  { name: 'Foundry Nuke', slot: 'VFX Compositing', tier: 'Specialist' },
  { name: 'Adobe Illustrator', slot: 'Brand & Vector Craft', tier: 'Proficient' },
  { name: 'Adobe Lightroom / ACR', slot: 'Color & Look Dev', tier: 'Master' },
  { name: 'Adobe Premiere Pro', slot: 'CGI & Motion Edit', tier: 'Proficient' },
];

export const disciplines = [
  '3D Visualization & CGI',
  'Advertising Key Visuals',
  'Photo Manipulation & Retouching',
  'Art Direction & Concept Design',
  'Social Media Campaigns',
  'VFX & Compositing',
  'Poster & Digital Art',
  'Product Look Development',
];
