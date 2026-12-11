export type AwardProgram = {
  id: string;
  name: string;
  url: string;
  deadline: string;
  awardingDate: string;
  industry: string;
  region: string;
};

export type VerifiedAwardWinner = {
  id: string;
  year: 2023 | 2024 | 2025 | 2026;
  awardBody: string;
  category:
    | 'Project of the Year'
    | 'Bridges & Tunnels'
    | 'Airports & Ports'
    | 'Energy, Power & Industrial'
    | 'Rail & Highways'
    | 'Buildings & Commercial'
    | 'Contractor & Safety Excellence';
  distinction: string;
  title: string;
  contractor: string;
  location: string;
  summary: string;
  companyId?: string;
  sourceUrl: string;
};

export const AWARD_REGION_ORDER = [
  "International",
  "USA",
  "UK",
  "UK & Republic of Ireland",
  "Canada",
  "North America",
  "Europe",
  "Middle East",
  "MENA",
  "Asia",
  "Asia Pacific",
  "Australia",
  "Australasia",
  "Republic of Ireland",
  "Scotland",
  "Wales",
  "Northern Ireland",
  "Northern Ireland & Republic of Ireland",
  "South America",
  "Africa"
] as const;

export const AWARD_PROGRAMS: AwardProgram[] = [
  {
    "id": "aw-1",
    "name": "International Architecture Awards",
    "url": "https://internationalarchitectureawards.com/",
    "deadline": "1st Dec",
    "awardingDate": "~19th Aug",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-2",
    "name": "LIV Hospitality Design Awards",
    "url": "https://livawards.com/",
    "deadline": "20th Dec",
    "awardingDate": "~2nd Apr",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-3",
    "name": "RIBA UK and International Awards",
    "url": "https://www.architecture.com/awards-and-competitions-landing-page",
    "deadline": "14th Jan",
    "awardingDate": "1st Jul",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-4",
    "name": "APLD International Landscape Design Awards",
    "url": "https://www.apld.org/landscape-design-awards-program",
    "deadline": "15th Jan",
    "awardingDate": "~1st Feb",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-5",
    "name": "Urban Design & Architecture Design Awards",
    "url": "http://www.architecturepressrelease.com/udad-awards-brief/",
    "deadline": "31st Jan",
    "awardingDate": "~25th Jan",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-6",
    "name": "Hospitality Design Awards",
    "url": "https://hospitalitydesignawards.com/",
    "deadline": "~9th Feb",
    "awardingDate": "~5th May",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-7",
    "name": "Council on Tall Buildings and Urban Habitat CTBUH Awards",
    "url": "https://awards.ctbuh.org/",
    "deadline": "~13th Feb",
    "awardingDate": "~6th Oct",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-8",
    "name": "Azure AZ Awards",
    "url": "https://awards.azuremagazine.com/",
    "deadline": "~13th Feb",
    "awardingDate": "~21st Jun",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-9",
    "name": "World's 50 Best Bars - Best Bar Design Award",
    "url": "https://www.theworlds50best.com/stories/News/best-bar-design-award-2026-launch.html",
    "deadline": "~16th Feb",
    "awardingDate": "~22nd Oct",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-10",
    "name": "WA Awards (World Architecture)",
    "url": "https://worldarchitecture.org/architecture-awards/",
    "deadline": "~23rd Feb",
    "awardingDate": "~15th Mar",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-11",
    "name": "Architectural Review AR New into Old Awards",
    "url": "https://newintoold.architectural-review.com/2027/en/page/home",
    "deadline": "26th Feb",
    "awardingDate": "~14th Jul",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-12",
    "name": "Architectural Review AR Public Awards",
    "url": "https://arpublic.architectural-review.com/2026/en/page/home",
    "deadline": "~27th Feb",
    "awardingDate": "~1st Jun",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-13",
    "name": "Architizer A+ Awards",
    "url": "https://awards.architizer.com/architecture/awards/",
    "deadline": "~27th Feb",
    "awardingDate": "~3rd Jun",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-14",
    "name": "Society of Experiential Graphic Design (SEGD) Global Design Awards",
    "url": "https://segd.org/awards/the-segd-global-design-awards/",
    "deadline": "~28th Feb",
    "awardingDate": "~23rd Aug",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-15",
    "name": "A Building Materials, Construction Components, Structures & Systems Design Award",
    "url": "https://competition.adesignaward.com/design-award-call-for-entries.php?C=19",
    "deadline": "~28th Feb",
    "awardingDate": "~1st May",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-16",
    "name": "World Habitat Awards",
    "url": "https://world-habitat.org/awards2027/enter/",
    "deadline": "~4th Mar",
    "awardingDate": "~14th Dec",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-17",
    "name": "Construction Eagles Awards",
    "url": "https://industryeaglesawards.com/construction-eagles-awards",
    "deadline": "8th Mar",
    "awardingDate": "10th Jun",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-18",
    "name": "International Code Council Awards",
    "url": "https://www.iccsafe.org/about/news-and-events/code-council-awards/",
    "deadline": "~15th Mar",
    "awardingDate": "~20th Oct",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-19",
    "name": "TITAN Property Awards",
    "url": "https://thepropertyawards.com/",
    "deadline": "17th Mar",
    "awardingDate": "14th May",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-20",
    "name": "NY Architectural & Interior Design Awards",
    "url": "https://nyarchitectureawards.com/",
    "deadline": "17th Mar",
    "awardingDate": "14th May",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-21",
    "name": "International Architecture & Design Awards (IADA)",
    "url": "https://ad-c.org/",
    "deadline": "~20th Mar",
    "awardingDate": "~24th Apr",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-22",
    "name": "Glass Magazine Awards",
    "url": "https://www.glassmagazine.com/article/submissions-2026-glass-magazine-awards-now-open",
    "deadline": "~31st Mar",
    "awardingDate": "~4th Nov",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-23",
    "name": "ArchFrame Design Awards",
    "url": "https://www.thearchframe.com/archframe-design-awards/",
    "deadline": "~31st Mar",
    "awardingDate": "~30th Apr",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-24",
    "name": "Autodesk Construction Champion Awards",
    "url": "https://construction.autodesk.com/champion/",
    "deadline": "~31st Mar",
    "awardingDate": "~15th Aug",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-25",
    "name": "Tall Buildings Awards",
    "url": "https://www.tallbuildingsawards.co.uk/",
    "deadline": "~2nd Apr",
    "awardingDate": "~25th Jun",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-26",
    "name": "Society of Fire Protection Engineers SFPE Awards",
    "url": "https://www.sfpe.org/about-sfpe/awardshonors#:~:text=The%20SFPE%20Board%20of%20Directors%20established%20the%20Award%20for%20Chapter,Gold%2C%20Silver%2C%20and%20Bronze.",
    "deadline": "~6th Apr",
    "awardingDate": "~15th Jul",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-27",
    "name": "Structural Awards",
    "url": "https://www.istructe.org/structuralawards/home",
    "deadline": "~13th Apr",
    "awardingDate": "~11th Nov",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-28",
    "name": "The SFE Façade Design and Engineering Awards",
    "url": "https://www.sfecompetition.org/about.html",
    "deadline": "~15th Apr",
    "awardingDate": "4th Nov",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-29",
    "name": "CGconnect 3D Awards",
    "url": "https://3dawards.cgarchitect.com/",
    "deadline": "~30th Apr",
    "awardingDate": "~19th Jun",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-30",
    "name": "International Green Apple Awards for Beautiful Buildings",
    "url": "https://www.thegreenorganisation.info/beautiful-buildings-award/",
    "deadline": "~30th Apr",
    "awardingDate": "~30th Jun",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-31",
    "name": "Architecture in Perspective Annual Competition",
    "url": "https://www.asai.org/competition/",
    "deadline": "~1st May",
    "awardingDate": "~7th Oct",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-32",
    "name": "Bentley Systems’ YII Awards",
    "url": "https://yii.bentley.com/en",
    "deadline": "~3rd May",
    "awardingDate": "~7th Oct",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-33",
    "name": "Autodesk Design & Make Awards",
    "url": "https://www.autodesk.com/campaigns/design-make-awards",
    "deadline": "~4th May",
    "awardingDate": "~20th Jun",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-34",
    "name": "Houzee Awards",
    "url": "https://architecture-collection.com/houzee-awards/",
    "deadline": "7th May",
    "awardingDate": "28th May",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-35",
    "name": "DNA Paris Design Awards",
    "url": "https://dna.paris/",
    "deadline": "~8th May",
    "awardingDate": "~1st Oct",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-36",
    "name": "World Architecture Festival WAF Awards",
    "url": "https://www.worldarchitecturefestival.com/live/en/page/home",
    "deadline": "~15th May",
    "awardingDate": "12th Nov",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-37",
    "name": "Architizer Vision Awards",
    "url": "https://info.architizer.com/vision-awards",
    "deadline": "~22nd May",
    "awardingDate": "~1st Oct",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-38",
    "name": "Equipment Today Contractors’ Top 50 New Products",
    "url": "https://www.forconstructionpros.com/page/contractors-top-50",
    "deadline": "~22nd May",
    "awardingDate": "~2nd Sep",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-39",
    "name": "Timber Trades Journal TTJ Awards",
    "url": "https://awards-ttj.ttjonline.com/",
    "deadline": "~29th May",
    "awardingDate": "~18th Sep",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-40",
    "name": "INT Interior Design Awards",
    "url": "https://intdesignaward.com/",
    "deadline": "~31st May",
    "awardingDate": "~30th Jun",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-41",
    "name": "PCBC Gold Nugget Awards",
    "url": "https://www.pcbc.com/pcbc2026/Public/Content.aspx?ID=4245&sortMenu=107001",
    "deadline": "~1st Jun",
    "awardingDate": "~29th Jul",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-42",
    "name": "Dezeen Awards",
    "url": "https://www.dezeen.com/awards/",
    "deadline": "~3rd Jun",
    "awardingDate": "~21st Nov",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-43",
    "name": "Women with Metal The Aluminium Awards",
    "url": "https://womenwithmetal.com/the-aluminium-awards-2026",
    "deadline": "~15th Jun",
    "awardingDate": "~6th Oct",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-44",
    "name": "IOM3 Sustainable Future Awards",
    "url": "https://www.iom3.org/events-awards/competitions/iom3sustainable-future-awards.html",
    "deadline": "~19th Jun",
    "awardingDate": "~2nd Nov",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-45",
    "name": "Inspireli Awards",
    "url": "https://www.inspireli.com/en/awards/photogallery",
    "deadline": "~23rd Jun",
    "awardingDate": "~6th Oct",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-46",
    "name": "World Architecture Book of the Year Awards",
    "url": "https://www.worldarchitecturefestival.com/WAF2026/en/page/architecture-book-of-the-year-award",
    "deadline": "~26th Jun",
    "awardingDate": "~1st Dec",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-47",
    "name": "Architectural Review AR Emerging Awards",
    "url": "https://emerging.architectural-review.com/2025/en/page/home",
    "deadline": "~26th Jun",
    "awardingDate": "15th Oct",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-48",
    "name": "Queen Elizabeth Prize for Engineering",
    "url": "https://qeprize.org/nominate",
    "deadline": "~26th Jun",
    "awardingDate": "2nd Feb",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-49",
    "name": "ITA Tunnelling Awards",
    "url": "https://awards.ita-aites.org/",
    "deadline": "~30th Jun",
    "awardingDate": "4th Nov",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-50",
    "name": "World Demolition Awards",
    "url": "https://demolitionsummit.com/awards2026",
    "deadline": "~30th Jun",
    "awardingDate": "3rd Nov",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-51",
    "name": "RIBA Royal Gold Medal",
    "url": "https://www.riba.org/explore/awards/uk-awards/royal-gold-medal/royal-gold-medal-award-nominations/",
    "deadline": "~1st Jul",
    "awardingDate": "~6th Feb",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-52",
    "name": "Architectural Review AR House Awards",
    "url": "https://arhouse.architectural-review.com/",
    "deadline": "~3rd Jul",
    "awardingDate": "~15th Dec",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-53",
    "name": "Leadership in Engineering Achievement Program LEAP Awards",
    "url": "https://www.designworldonline.com/2026-leap-awards-nominations-open-april-9th-and-gets-a-fresh-look/",
    "deadline": "~17th Jul",
    "awardingDate": "~30th Oct",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-54",
    "name": "The Civic Trust Awards",
    "url": "http://www.civictrustawards.org.uk/the-award/how-to-apply/",
    "deadline": "~24th Jul",
    "awardingDate": "~4th Apr",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-55",
    "name": "The Outstanding Building of the Year (TOBY) International Awards",
    "url": "https://www.bomagla.org/the-outstanding-building-of-the-year-toby-awards/#:~:text=The%20Outstanding%20Building%20of%20the%20Year%20(TOBY)%20award%20from%20BOMA,buildings%20%26%20excellence%20in%20building%20management.",
    "deadline": "~24th Jul",
    "awardingDate": "~30th Jun",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-56",
    "name": "ISTT NO-DIG Awards",
    "url": "https://istt.com/announcements/No-Dig-Award-2026",
    "deadline": "~30th Jul",
    "awardingDate": "~5th Nov",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-57",
    "name": "The Steelie Awards (World Steel Association)",
    "url": "https://www.worldsteel.org/about-us/steelie-awards.html",
    "deadline": "~31st Jul",
    "awardingDate": "12th Oct",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-58",
    "name": "Gold Key Awards for Excellence in Hospitality Design",
    "url": "https://goldkeyawards.com/",
    "deadline": "~31st Jul",
    "awardingDate": "9th Nov",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-59",
    "name": "LOOP Design Awards",
    "url": "http://www.loopdesignawards.com",
    "deadline": "~31st Jul",
    "awardingDate": "~15th Sep",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-60",
    "name": "Architecture MasterPrize",
    "url": "https://architectureprize.com/",
    "deadline": "~31st Jul",
    "awardingDate": "~30th Oct",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-61",
    "name": "World Interiors News WIN Awards",
    "url": "https://www.worldinteriorsnewsawards.com/",
    "deadline": "~6th Aug",
    "awardingDate": "~15th Nov",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-62",
    "name": "Accelerate to Zero Awards",
    "url": "https://be-stfest.org/accelerate-to-zero-awards",
    "deadline": "~28th Aug",
    "awardingDate": "5th Nov",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-63",
    "name": "RIBAJ Rising Stars",
    "url": "https://www.ribaj.com/intelligence/enter-rising-stars",
    "deadline": "~2nd Sep",
    "awardingDate": "27th Oct",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-64",
    "name": "FIDIC Contract Users' Awards",
    "url": "https://events.fidic.org/icuc26/11173819",
    "deadline": "~5th Sep",
    "awardingDate": "2nd Dec",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-65",
    "name": "BLT Built Design Awards",
    "url": "https://bltawards.com/",
    "deadline": "~6th Sep",
    "awardingDate": "~1st Oct",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-66",
    "name": "FX International Interior Design Awards",
    "url": "http://www.fxdesignawards.co.uk/",
    "deadline": "~10th Sep",
    "awardingDate": "~26th Nov",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-67",
    "name": "Architecture Drawing Prize",
    "url": "https://www.worldarchitecturefestival.com/WAF2026/en/page/the-architecture-drawing-prize",
    "deadline": "~25th Sep",
    "awardingDate": "27th Jan",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-68",
    "name": "Dewan Award For Architecture",
    "url": "https://dewan-award.com/2026-competition/",
    "deadline": "~28th Sep",
    "awardingDate": "~17th Jan",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-69",
    "name": "Global Future Design Awards",
    "url": "https://www.architecturepressrelease.com/gfd-awards-2026/",
    "deadline": "15th Oct",
    "awardingDate": "10th Nov",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-70",
    "name": "Architecture & Design Collection Awards",
    "url": "https://architecture-collection.com/",
    "deadline": "16th Oct",
    "awardingDate": "18th Nov",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-71",
    "name": "GAI Education Awards",
    "url": "https://www.gai.org.uk/GAI/GAI/GAIEducationAwards/GAI-Education-Awards-2025.aspx?hkey=3b410fcd-58a9-46d8-953d-9c087185cc92",
    "deadline": "20th Oct",
    "awardingDate": "20th Nov",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-72",
    "name": "OPAL Awards",
    "url": "https://outstandingpropertyaward.com/",
    "deadline": "22nd Oct",
    "awardingDate": "~29th Mar",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-73",
    "name": "Surface Design Awards",
    "url": "https://www.surfacedesignshow.com/awards",
    "deadline": "23rd Oct",
    "awardingDate": "2nd Feb",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-74",
    "name": "WAN Awards",
    "url": "https://www.wanawards.com/",
    "deadline": "29th Oct",
    "awardingDate": "~5th Mar",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-75",
    "name": "Pritzker Architecture Prize",
    "url": "https://www.pritzkerprize.com/",
    "deadline": "1st Nov",
    "awardingDate": "1st May",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-76",
    "name": "The Architecture Community World Design Awards",
    "url": "https://www.thearchitecturecommunity.com/world-design-awards/",
    "deadline": "5th Nov",
    "awardingDate": "30th Nov",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-77",
    "name": "MIPIM Awards",
    "url": "https://www.mipimawards.com/mipimawards2024/en/page/homepage",
    "deadline": "6th Nov",
    "awardingDate": "18th Mar",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-78",
    "name": "W Awards",
    "url": "https://w-awards.architectural-review.com/2027/en/page/home",
    "deadline": "27th Nov",
    "awardingDate": "~21st May",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-79",
    "name": "International Residential Architecture Awards",
    "url": "https://www.thearchitecturecommunity.com/ira-awards/",
    "deadline": "30th Nov",
    "awardingDate": "~20th Dec",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-80",
    "name": "The Architecture Community - Architect of the Year Awards",
    "url": "https://www.thearchitecturecommunity.com/architect-of-the-year-awards-2026/",
    "deadline": "30th Nov",
    "awardingDate": "~5th Dec",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-81",
    "name": "APR International Interior Design Awards",
    "url": "http://www.architecturepressrelease.com/apr-international-interior-design-awards/",
    "deadline": "30th Nov",
    "awardingDate": "20th Dec",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-82",
    "name": "Creative Interiors Awards",
    "url": "https://creativeinteriorsawards.com/",
    "deadline": "30th Nov",
    "awardingDate": "~1st May",
    "industry": "Construction & Architecture",
    "region": "International"
  },
  {
    "id": "aw-83",
    "name": "Institute of Industrial & Systems Engineers (IISE) Awards",
    "url": "https://www.iise.org/Details.aspx?id=592",
    "deadline": "1st Dec",
    "awardingDate": "~18th May",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-84",
    "name": "International Property Awards (USA)",
    "url": "https://propertyawards.net/",
    "deadline": "7th Dec",
    "awardingDate": "7th Jan",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-85",
    "name": "AIA New York Design Awards",
    "url": "http://aiany.aiany.org/index.php?section=design_awards_overview",
    "deadline": "8th Dec",
    "awardingDate": "~25th Apr",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-86",
    "name": "AGA Excellence in Hot-Dip Galvanizing Awards",
    "url": "http://www.galvanizeit.org/submit",
    "deadline": "18th Dec",
    "awardingDate": "~16th Mar",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-87",
    "name": "Palladio Awards",
    "url": "http://www.palladioawards.com",
    "deadline": "19th Dec",
    "awardingDate": "~10th Jun",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-88",
    "name": "Next Level Awards",
    "url": "https://www.conexpoconagg.com/for-exhibitors/awards-and-recognition?tab=next-level-awards",
    "deadline": "~1st Jan",
    "awardingDate": "~6th Mar",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-89",
    "name": "ACEC Engineering Excellence Awards",
    "url": "https://www.acec.org/awards/engineering-excellence-awards/",
    "deadline": "6th Jan",
    "awardingDate": "20th Apr",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-90",
    "name": "ForConstructionPros.com PACER Award",
    "url": "https://www.forconstructionpros.com/business/labor-workforce-development/article/22939854/nominations-open-for-for-construction-pros-pacer-award",
    "deadline": "~10th Jan",
    "awardingDate": "~1st Nov",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-91",
    "name": "Progressive Architecture Awards",
    "url": "http://paawards.com/",
    "deadline": "~19th Jan",
    "awardingDate": "~1st Feb",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-92",
    "name": "Plant Engineering Product of the Year Awards",
    "url": "https://www.plantengineering.com/product-of-the-year/",
    "deadline": "29th Jan",
    "awardingDate": "1st Jun",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-93",
    "name": "American Architecture Awards",
    "url": "https://www.americanarchitectureawards.com/",
    "deadline": "~1st Feb",
    "awardingDate": "~15th Oct",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-94",
    "name": "American Society of Landscape Architects (ASLA) Awards",
    "url": "https://www.asla.org/awards-events-main-landing/honors-awards/pro-student-awards",
    "deadline": "14th Feb",
    "awardingDate": "21st Sep",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-95",
    "name": "Intervention & Coiled Tubing Association - Intervention Technology Award",
    "url": "https://icota.com/awards/awards-entry-form",
    "deadline": "~25th Feb",
    "awardingDate": "~25th Mar",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-96",
    "name": "Prevention through Design PtD Award",
    "url": "https://www.cdc.gov/niosh/topics/ptd/award/default.html#:~:text=The%20NIOSH%20PtD%20annual%20award,knowledge%20that%20enables%20PtD%20solutions",
    "deadline": "~3rd Mar",
    "awardingDate": "~22nd Jul",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-97",
    "name": "Affordable Housing Finance Readers' Choice Awards",
    "url": "https://www.ahfawards.com/a",
    "deadline": "~31st Mar",
    "awardingDate": "16th Nov",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-98",
    "name": "Green Cross for Safety Awards",
    "url": "https://www.nsc.org/support-nsc/green-cross/about-the-awards",
    "deadline": "~31st Mar",
    "awardingDate": "~17th Sep",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-99",
    "name": "ACI Excellence in Concrete Construction Awards",
    "url": "https://www.concrete.org/newsandevents/honorsandawards/awards/projectawards.aspx",
    "deadline": "~1st Apr",
    "awardingDate": "12th Oct",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-100",
    "name": "Aurora Award Design for Living",
    "url": "https://sebcshow.com/auroraawards/",
    "deadline": "~10th Apr",
    "awardingDate": "~31st Jul",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-101",
    "name": "AIA Michigan: Design and Honor Awards",
    "url": "https://aiamichigan.wildapricot.org/event-6561488",
    "deadline": "~24th Apr",
    "awardingDate": "~16th Jun",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-102",
    "name": "Concrete Foundations Association CFA Awards",
    "url": "https://www.cfaconcretepros.org/association-awards",
    "deadline": "~24th Apr",
    "awardingDate": "~21st Jul",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-103",
    "name": "Anchin Construction and Design Awards",
    "url": "https://www.anchin.com/events/2025-anchin-construction-design-awards/",
    "deadline": "~26th Apr",
    "awardingDate": "~18th Jun",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-104",
    "name": "Fortune Best Workplaces in Construction",
    "url": "https://www.greatplacetowork.com/best-workplaces/construction",
    "deadline": "~8th May",
    "awardingDate": "~6th Oct",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-105",
    "name": "Fortune Best Workplaces in Engineering",
    "url": "https://www.greatplacetowork.com/best-workplaces/engineering",
    "deadline": "~8th May",
    "awardingDate": "~28th Sep",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-106",
    "name": "AIA Houston Design Awards",
    "url": "https://aiahouston.org/v/site-home/Design-Awards/3c/",
    "deadline": "~22nd May",
    "awardingDate": "~4th Jun",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-107",
    "name": "ASCE Outstanding Projects And Leaders (OPAL) Awards",
    "url": "https://www.asce.org/career-growth/awards-and-honors/outstanding-projects-and-leaders-awards",
    "deadline": "~1st Jun",
    "awardingDate": "~10th Oct",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-108",
    "name": "Institute of Classical Architecture & Art Philip Trammell Shutze Awards",
    "url": "https://classicist-se.org/award/shutze-awards-submission-and-eligibility/",
    "deadline": "~1st Jun",
    "awardingDate": "~26th Sep",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-109",
    "name": "ASCE Outstanding Civil Engineering Achievement (OCEA) Award",
    "url": "https://www.asce.org/career-growth/awards-and-honors/outstanding-civil-engineering-achievement-award",
    "deadline": "~1st Jun",
    "awardingDate": "15th Oct",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-110",
    "name": "National Association of Women in Construction NAWIC Awards",
    "url": "https://www.nawic.org/awards",
    "deadline": "~10th Jun",
    "awardingDate": "~9th Aug",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-111",
    "name": "Docomomo Modernism in America Awards",
    "url": "http://www.docomomo-us.org/awards",
    "deadline": "~11th Jun",
    "awardingDate": "~10th Nov",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-112",
    "name": "Most Respected Private Semiconductor Company Awards",
    "url": "https://www.gsaglobal.org/gsa-awards/most-respected-private-semiconductor-company-award/",
    "deadline": "~12th Jun",
    "awardingDate": "~7th Dec",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-113",
    "name": "AIA Oregon Architecture Awards",
    "url": "https://aiaoregon.app.box.com/s/mtaro3p6ahkghu6vxi7momjjoe7g43k4",
    "deadline": "~31st Jul",
    "awardingDate": "~25th Sep",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-114",
    "name": "ALLPLAN Awards",
    "url": "https://sds2.com/solid-steel-awards",
    "deadline": "~31st Jul",
    "awardingDate": "~25th Sep",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-115",
    "name": "AIA Practicing Architecture Awards - Architecture Firm Award",
    "url": "https://www.aia.org/design-excellence/awards/architecture-firm-award#:~:text=The%20Architecture%20Firm%20Award%20is%20open%20to%20any%20firm%20or,based%20in%20the%20United%20States.",
    "deadline": "~6th Aug",
    "awardingDate": "~12th Dec",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-116",
    "name": "AIA Practicing Architecture Awards - Gold Medal",
    "url": "https://www.aia.org/design-excellence/awards/gold-medal#:~:text=The%20Gold%20Medal%20is%20open,are%20ineligible%20to%20be%20nominated.",
    "deadline": "~6th Aug",
    "awardingDate": "~12th Dec",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-117",
    "name": "Good Brick Awards",
    "url": "http://www.preservationhouston.org/good-brick-awards-tour/how-to-nominate-a-project-for-a-good-brick-award/",
    "deadline": "~14th Sep",
    "awardingDate": "4th Mar",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-118",
    "name": "Faith and Form/IFRAA International Awards Program for Religious Art & Architecture",
    "url": "http://www.faithandformawards.com/",
    "deadline": "~9th Oct",
    "awardingDate": "~1st Dec",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-119",
    "name": "Pavement Awards",
    "url": "https://www.forconstructionpros.com/pavement-maintenance/business/management/article/22966247/nominations-open-for-2027-pavement-awards",
    "deadline": "12th Oct",
    "awardingDate": "25th Jan",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-120",
    "name": "National Excellence in Construction Awards",
    "url": "https://cdn.filestackcontent.com/djqhVbyMSLqbstWHzpFd?2026%20ABC%20National%20EIC%20Application%20Guide%20FINAL.pdf",
    "deadline": "13th Nov",
    "awardingDate": "10th Mar",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-121",
    "name": "MASterworks Design Awards",
    "url": "https://www.mas.org/awards/masterworks/",
    "deadline": "13th Nov",
    "awardingDate": "~21st Apr",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-122",
    "name": "AEMP Fleet Masters Awards",
    "url": "https://aemp.org/page/FleetMasters",
    "deadline": "14th Nov",
    "awardingDate": "~13th Mar",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-123",
    "name": "Concrete Design Awards Wisconsin",
    "url": "https://wrmca.com/resources/concrete-design-awards/",
    "deadline": "20th Nov",
    "awardingDate": "~28th Feb",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-124",
    "name": "Green Building Awards (San Mateo County)",
    "url": "https://sustainablesanmateo.org/awards-2026/",
    "deadline": "20th Nov",
    "awardingDate": "~30th Mar",
    "industry": "Construction & Architecture",
    "region": "USA"
  },
  {
    "id": "aw-125",
    "name": "Architectural Review AR Future Project Awards",
    "url": "https://futureprojects.architectural-review.com/fpa/en/page/home",
    "deadline": "4th Dec",
    "awardingDate": "13th Apr",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-126",
    "name": "Which? Trusted Trader of the Month",
    "url": "https://for-traders.which.co.uk/advice/trader-of-the-month-process#:~:text=You%20may%20submit%20an%20application,Manager%20on%20029%202267%200040.",
    "deadline": "~5th Dec",
    "awardingDate": "~5th Jan",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-127",
    "name": "Building Controls Industry Association BCIA Awards",
    "url": "https://www.bcia.co.uk/bcia-awards-2027",
    "deadline": "11th Dec",
    "awardingDate": "6th May",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-128",
    "name": "Enginuity Skills Awards (Engineering)",
    "url": "https://enginuity.org/skills-awards-2027",
    "deadline": "20th Dec",
    "awardingDate": "30th Jun",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-129",
    "name": "NHBC Pride in the Job Awards",
    "url": "https://www.nhbc.co.uk/awards-and-events/pride-in-the-job",
    "deadline": "31st Dec",
    "awardingDate": "9th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-130",
    "name": "International Property Awards (UK)",
    "url": "https://propertyawards.net/",
    "deadline": "31st Dec",
    "awardingDate": "22nd Jan",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-131",
    "name": "UK Roofing Awards",
    "url": "http://www.nfrc.co.uk/uk-roofing-awards/awards-home",
    "deadline": "8th Jan",
    "awardingDate": "16th Apr",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-132",
    "name": "FMB Master Builder Awards",
    "url": "https://www.fmb.org.uk/master-builder-awards.html",
    "deadline": "8th Jan",
    "awardingDate": "24th Sep",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-133",
    "name": "RIBA Stirling Prize",
    "url": "https://www.architecture.com/awards-and-competitions-landing-page/awards/riba-stirling-prize",
    "deadline": "14th Jan",
    "awardingDate": "4th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-134",
    "name": "Ground Engineering GE Awards",
    "url": "https://awards.geplus.co.uk/GEAW25/en/page/home",
    "deadline": "15th Jan",
    "awardingDate": "16th Jun",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-135",
    "name": "Flood & Coast Excellence Awards",
    "url": "https://www.ciwemevents.com/event/floodandcoast/excellence-awards",
    "deadline": "~23rd Jan",
    "awardingDate": "~7th Jun",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-136",
    "name": "AJ Small Projects Awards",
    "url": "https://smallprojects.architectsjournal.co.uk/",
    "deadline": "29th Jan",
    "awardingDate": "~1st May",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-137",
    "name": "MacRobert Award",
    "url": "https://macrobertaward.raeng.org.uk/",
    "deadline": "31st Jan",
    "awardingDate": "~13th Jul",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-138",
    "name": "Engineering Talent Awards",
    "url": "https://engineeringtalentawards.com/",
    "deadline": "~2nd Feb",
    "awardingDate": "~13th Sep",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-139",
    "name": "Pro Landscaper Business Awards",
    "url": "https://www.prolandscaperbusinessawards.com/",
    "deadline": "4th Feb",
    "awardingDate": "23rd Apr",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-140",
    "name": "AJ100 Awards",
    "url": "https://aj100awards.architectsjournal.co.uk/aj1002026/en/page/home",
    "deadline": "~6th Feb",
    "awardingDate": "~19th Jun",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-141",
    "name": "Housebuilder Product Awards",
    "url": "https://www.house-builder.co.uk/events/housebuilder-product-awards-2026-call-for-entries-/",
    "deadline": "~13th Feb",
    "awardingDate": "~8th Jun",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-142",
    "name": "AJ Retrofit & Reuse Awards",
    "url": "https://retrofit.architectsjournal.co.uk/",
    "deadline": "26th Feb",
    "awardingDate": "16th Sep",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-143",
    "name": "Association of Professional Landscapers APL Awards",
    "url": "https://hta.org.uk/current-events/apl-awards-2027",
    "deadline": "~27th Feb",
    "awardingDate": "12th Mar",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-144",
    "name": "Life Sciences & Research Clusters Awards",
    "url": "https://lifescienceconf.co.uk/2025/en/page/categories",
    "deadline": "~27th Feb",
    "awardingDate": "~23rd Jun",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-145",
    "name": "Housing Design Awards",
    "url": "http://www.hdawards.org/",
    "deadline": "~6th Mar",
    "awardingDate": "~1st Sep",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-146",
    "name": "New Civil Engineer NCE Graduate & Apprentice Awards",
    "url": "https://nceawards.newcivilengineer.com/nceawards2026/en/page/nce-graduate-and-apprentice-awards",
    "deadline": "~6th Mar",
    "awardingDate": "~2nd Jul",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-147",
    "name": "UKCW Role Models Awards",
    "url": "https://www.ukconstructionweek.com/home/role-models#:~:text=For%202024%20we%20are%20splitting,this%20October%20at%20UKCW%20Birmingham.",
    "deadline": "~15th Mar",
    "awardingDate": "~2nd Oct",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-148",
    "name": "National Fenestration Awards",
    "url": "https://www.fenestrationawards.co.uk/",
    "deadline": "~23rd Mar",
    "awardingDate": "24th Oct",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-149",
    "name": "Top 50 Women in Engineering Awards WE50",
    "url": "https://www.wes.org.uk/we50-awards/",
    "deadline": "~27th Mar",
    "awardingDate": "~23rd Jun",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-150",
    "name": "University of the Built Environment Apprenticeship Awards",
    "url": "https://www.ube.ac.uk/apprenticeship-awards/",
    "deadline": "12th Apr",
    "awardingDate": "17th Jun",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-151",
    "name": "Schueco Excellence Awards",
    "url": "https://excellence-awards.awardsplatform.com/about/RKrwLGXg",
    "deadline": "~15th Apr",
    "awardingDate": "~26th Jun",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-152",
    "name": "BIID Interior Design Awards",
    "url": "https://biid.org.uk/awards",
    "deadline": "~15th Apr",
    "awardingDate": "15th Oct",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-153",
    "name": "AIA UK Design Awards",
    "url": "https://www.aiauk.org/design-awards-call-for-entries",
    "deadline": "~18th Apr",
    "awardingDate": "~28th May",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-154",
    "name": "ASBP Awards",
    "url": "https://asbp.org.uk/asbp-awards",
    "deadline": "~22nd Apr",
    "awardingDate": "~24th Jun",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-155",
    "name": "Exemplar Sustainable Buildings Awards",
    "url": "https://esba.uk/",
    "deadline": "~22nd Apr",
    "awardingDate": "~24th Jun",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-156",
    "name": "Brownfield Awards",
    "url": "https://www.brownfield-awards.environment-analyst.com/",
    "deadline": "~23rd Apr",
    "awardingDate": "12th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-157",
    "name": "Inspiring Women in Construction & Engineering Awards",
    "url": "https://inspiring.constructionnews.co.uk/2025/en/page/awards",
    "deadline": "~24th Apr",
    "awardingDate": "~16th Sep",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-158",
    "name": "Concrete Society Awards",
    "url": "http://www.concrete-awards.org.uk/default.asp",
    "deadline": "~24th Apr",
    "awardingDate": "11th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-159",
    "name": "Construction Awards of Excellence",
    "url": "https://builders.org.uk/events/construction-awards-of-excellence-2026/",
    "deadline": "~30th Apr",
    "awardingDate": "12th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-160",
    "name": "BMJ Industry Awards",
    "url": "https://www.bmjindustryawards.co.uk/",
    "deadline": "~1st May",
    "awardingDate": "~25th Sep",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-161",
    "name": "AJ Architecture Awards",
    "url": "https://awards.architectsjournal.co.uk/",
    "deadline": "~1st May",
    "awardingDate": "26th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-162",
    "name": "Glossop Award",
    "url": "https://www.geolsoc.org.uk/Groups-and-Networks/Specialist-Groups/Engineering-Group/Glossop-Award",
    "deadline": "~4th May",
    "awardingDate": "3rd Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-163",
    "name": "BD Architect of the Year Awards",
    "url": "https://awards.bdonline.co.uk/",
    "deadline": "~8th May",
    "awardingDate": "~7th Oct",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-164",
    "name": "The Times Homebuilding & Renovating Awards",
    "url": "https://www.homebuilding.co.uk/news/awards",
    "deadline": "~11th May",
    "awardingDate": "~1st Dec",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-165",
    "name": "British Construction & Infrastructure Awards (BCIA)",
    "url": "https://bcia.newcivilengineer.com/bcia2023/en/page/home",
    "deadline": "~15th May",
    "awardingDate": "14th Oct",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-166",
    "name": "Housebuilder Awards",
    "url": "https://www.house-builder.co.uk/events/housebuilder-awards-2026/",
    "deadline": "~15th May",
    "awardingDate": "12th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-167",
    "name": "British Coatings Federation BCF Awards",
    "url": "https://coatings.org.uk/page/BCFAwards2026",
    "deadline": "~15th May",
    "awardingDate": "12th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-168",
    "name": "Institution of Engineering and Technology IET Achievement Awards",
    "url": "https://www.theiet.org/impact-society/awards-scholarships/achievement-awards/",
    "deadline": "~18th May",
    "awardingDate": "16th Oct",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-169",
    "name": "Building Awards",
    "url": "https://building-awards.com/",
    "deadline": "~22nd May",
    "awardingDate": "3rd Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-170",
    "name": "RICS Matrics Surveyor Awards",
    "url": "https://www.rics.org/training-events/rics-awards/matrics-surveyor-awards",
    "deadline": "~22nd May",
    "awardingDate": "13th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-171",
    "name": "Wood Awards",
    "url": "https://www.woodawards.com/",
    "deadline": "~22nd May",
    "awardingDate": "25th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-172",
    "name": "Love to Rent Awards",
    "url": "https://www.lovetorentawards.co.uk/",
    "deadline": "~23rd May",
    "awardingDate": "23rd Oct",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-173",
    "name": "The ECA Edmundson Apprentice of the Year Award",
    "url": "https://www.eca.co.uk/events/awards/eca-edmundson-awards",
    "deadline": "~29th May",
    "awardingDate": "~16th Sep",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-174",
    "name": "Brick Awards",
    "url": "https://www.brick.org.uk/brick-awards/",
    "deadline": "~29th May",
    "awardingDate": "4th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-175",
    "name": "Landscape Institute Awards",
    "url": "https://awards.landscapeinstitute.org/",
    "deadline": "~29th May",
    "awardingDate": "13th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-176",
    "name": "Offsite Construction Awards",
    "url": "https://www.offsiteawards.co.uk/",
    "deadline": "~29th May",
    "awardingDate": "~15th Sep",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-177",
    "name": "Shed of the Year Awards",
    "url": "https://www.readersheds.co.uk/",
    "deadline": "~31st May",
    "awardingDate": "~18th Sep",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-178",
    "name": "Building the Future Awards",
    "url": "https://buildingthefutureawards.co.uk/",
    "deadline": "~31st May",
    "awardingDate": "5th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-179",
    "name": "Designerati Awards",
    "url": "https://www.designerati.co.uk/awards",
    "deadline": "~1st Jun",
    "awardingDate": "12th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-180",
    "name": "The Princess Royal Award for Emerging Engineers",
    "url": "https://www.ice.org.uk/eea",
    "deadline": "~3rd Jun",
    "awardingDate": "~23rd Mar",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-181",
    "name": "Constructing Excellence Awards",
    "url": "https://constructingexcellence.org.uk/constructing-excellence-awards-2/",
    "deadline": "~3rd Jun",
    "awardingDate": "6th Dec",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-182",
    "name": "ACE Consultancy & Engineering Awards",
    "url": "https://www.acenet.co.uk/consultancy-and-engineering-awards/",
    "deadline": "~4th Jun",
    "awardingDate": "~30th Jan",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-183",
    "name": "ECA Industry Awards",
    "url": "https://www.eca.co.uk/events/awards/eca-industry-awards",
    "deadline": "~5th Jun",
    "awardingDate": "~9th Oct",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-184",
    "name": "Facade Awards UK",
    "url": "https://www.facadeawardsuk.com/",
    "deadline": "~5th Jun",
    "awardingDate": "6th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-185",
    "name": "Construction News CN Workforce Awards",
    "url": "https://workforceawards.constructionnews.co.uk/2024/en/page/home",
    "deadline": "~12th Jun",
    "awardingDate": "3rd Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-186",
    "name": "Great Place to Work - UK's Best Workplaces in Construction, Engineering & Property",
    "url": "https://www.greatplacetowork.co.uk/best-workplaces/construction",
    "deadline": "18th Jun",
    "awardingDate": "1st Sep",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-187",
    "name": "British Homes Awards",
    "url": "https://www.britishhomesawards.co.uk/",
    "deadline": "~18th Jun",
    "awardingDate": "~12th Sep",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-188",
    "name": "Pitched Roofing Awards",
    "url": "https://pitchedroofingawards.co.uk/",
    "deadline": "~19th Jun",
    "awardingDate": "20th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-189",
    "name": "Institution of Engineering and Technology IET Young Woman Engineer of the Year Awards",
    "url": "https://youngwomenengineer.theiet.org/",
    "deadline": "~19th Jun",
    "awardingDate": "~7th Dec",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-190",
    "name": "National Building and Construction Awards",
    "url": "https://eventsandpr.co.uk/national-building-and-construction-awards/",
    "deadline": "~25th Jun",
    "awardingDate": "~9th Oct",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-191",
    "name": "BPIC Awards",
    "url": "https://www.bpicnetwork.com/awards23",
    "deadline": "~30th Jun",
    "awardingDate": "3rd Dec",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-192",
    "name": "UK Society for Trenchless Technology UKSTT Awards",
    "url": "https://www.ukstt.org.uk/award-entry-form-2026/",
    "deadline": "~3rd Jul",
    "awardingDate": "~30th Sep",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-193",
    "name": "Building Innovation Awards",
    "url": "https://buildinginnovationawards.co.uk/",
    "deadline": "~3rd Jul",
    "awardingDate": "~29th Sep",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-194",
    "name": "TechFest Awards",
    "url": "https://techfest.london/techfest2026/en/page/home",
    "deadline": "~3rd Jul",
    "awardingDate": "25th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-195",
    "name": "RIBA Reinvention Award",
    "url": "https://www.architecture.com/awards-and-competitions-landing-page/awards/RIBA-Reinvention-Award",
    "deadline": "~10th Jul",
    "awardingDate": "15th Oct",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-196",
    "name": "Building Engineering Services Association BESA Industry Awards",
    "url": "https://www.thebesa.com/the-besa-awards",
    "deadline": "~10th Jul",
    "awardingDate": "22nd Oct",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-197",
    "name": "Structural Timber Awards",
    "url": "http://www.structuraltimberawards.co.uk/",
    "deadline": "~11th Jul",
    "awardingDate": "~7th Oct",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-198",
    "name": "WhatHouse? Awards",
    "url": "https://whathouseawards.co.uk/",
    "deadline": "~17th Jul",
    "awardingDate": "20th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-199",
    "name": "Builders' Merchants Awards",
    "url": "https://www.merchants-awards.co.uk/",
    "deadline": "~19th Jul",
    "awardingDate": "27th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-200",
    "name": "CIBSE Young Engineers Awards",
    "url": "https://www.cibse.org/events/cibse-awards/cibse-young-engineers-awards/",
    "deadline": "~20th Jul",
    "awardingDate": "~8th Oct",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-201",
    "name": "Inside Housing Development Awards",
    "url": "https://ihda.co.uk/",
    "deadline": "~31st Jul",
    "awardingDate": "24th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-202",
    "name": "UK Fencing Awards",
    "url": "https://afiorg.uk/uk-fencing-awards/the-uk-fencing-awards/",
    "deadline": "~31st Jul",
    "awardingDate": "12th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-203",
    "name": "G26 Awards (Glass and Glazing Industry)",
    "url": "https://g-awards.com/gawards2025/en/page/home",
    "deadline": "~10th Aug",
    "awardingDate": "27th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-204",
    "name": "National Church Awards",
    "url": "https://www.nationalchurchestrust.org/impact/awards",
    "deadline": "~11th Aug",
    "awardingDate": "~22nd Oct",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-205",
    "name": "British Demolition Awards",
    "url": "http://www.britishdemolitionawards.com/",
    "deadline": "~14th Aug",
    "awardingDate": "~4th Sep",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-206",
    "name": "CIBSE Building Performance Awards",
    "url": "https://www.cibse.org/BPA",
    "deadline": "~1st Sep",
    "awardingDate": "4th Mar",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-207",
    "name": "Plant & Civil Engineer Construction, Quarry & Recycling Awards",
    "url": "https://plantandcivilengineer.com/awards-2026/",
    "deadline": "~4th Sep",
    "awardingDate": "19th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-208",
    "name": "Construction Computing Awards (The Hammers)",
    "url": "https://constructioncomputingawards.co.uk/",
    "deadline": "~11th Sep",
    "awardingDate": "12th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-209",
    "name": "Construction Marketing Awards",
    "url": "https://cmawards.co.uk/",
    "deadline": "~11th Sep",
    "awardingDate": "19th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-210",
    "name": "The Engineer Collaborate to Innovate Awards",
    "url": "https://awards.theengineer.co.uk/c2i24/en/page/home",
    "deadline": "~11th Sep",
    "awardingDate": "~26th Feb",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-211",
    "name": "National Energy Efficiency Awards",
    "url": "https://energyefficiencyawards.co.uk/",
    "deadline": "~18th Sep",
    "awardingDate": "~9th Oct",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-212",
    "name": "Women in Living 100 (WIL100)",
    "url": "https://living.insidehousing.co.uk/news/entries-open-inside-housing-living-celebrates-100-exceptional-women-across-living-sector-97607",
    "deadline": "~18th Sep",
    "awardingDate": "25th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-213",
    "name": "Build It Awards",
    "url": "https://builditawards.co.uk/",
    "deadline": "~18th Sep",
    "awardingDate": "27th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-214",
    "name": "Lifting Equipment Engineers Association LEEA Awards",
    "url": "https://awards.leeaint.com/",
    "deadline": "~21st Sep",
    "awardingDate": "24th Nov",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-215",
    "name": "ICE Tom Barton Award",
    "url": "https://getitright.uk.com/news/giri-activity/nominations-open-for-2026-tom-barton-award",
    "deadline": "~8th Oct",
    "awardingDate": "~3rd Oct",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-216",
    "name": "Institution of Civil Engineers ICE Awards",
    "url": "https://www.ice.org.uk/careers-learning/develop-your-career/awards-and-competitions/ice-awards",
    "deadline": "~8th Oct",
    "awardingDate": "~8th Oct",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-217",
    "name": "Federation of Piling Specialists Awards",
    "url": "https://www.fps.org.uk/events/fps-awards-2025/#:~:text=This%20award%20is%20open%20to,experience%20levels%20and%20career%20stages.&text=This%20award%20celebrates%20outstanding%20teamwork,project%20or%20across%20multiple%20projects.",
    "deadline": "23rd Oct",
    "awardingDate": "4th Dec",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-218",
    "name": "Royal Academy of Engineering Awards",
    "url": "https://raeng.org.uk/programmes-and-prizes/prizes",
    "deadline": "27th Oct",
    "awardingDate": "~8th Jul",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-219",
    "name": "RIBAJ MacEwen Award",
    "url": "https://www.ribaj.com/buildings/enter-now-macewen-award",
    "deadline": "28th Oct",
    "awardingDate": "~21st Dec",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-220",
    "name": "Royal Academy of Engineering Major Project Award for Sustainability",
    "url": "https://raeng.org.uk/programmes-and-prizes/prizes/major-project-award-for-sustainability",
    "deadline": "~29th Oct",
    "awardingDate": "~9th Jul",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-221",
    "name": "Digital Construction Awards",
    "url": "https://digitalconstructionawards.co.uk/",
    "deadline": "7th Nov",
    "awardingDate": "~18th Mar",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-222",
    "name": "RIBA House of the Year Award (Grand Designs)",
    "url": "https://www.architecture.com/awards-and-competitions-landing-page/awards/riba-house-of-the-year",
    "deadline": "11th Nov",
    "awardingDate": "~4th Dec",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-223",
    "name": "The Pineapples",
    "url": "https://www.festivalofplace.co.uk/thepineapples",
    "deadline": "12th Nov",
    "awardingDate": "~24th Feb",
    "industry": "Construction & Architecture",
    "region": "UK"
  },
  {
    "id": "aw-224",
    "name": "Tile Association Awards",
    "url": "https://www.ttaawards.com/",
    "deadline": "31st Dec",
    "awardingDate": "7th May",
    "industry": "Construction & Architecture",
    "region": "UK & Republic of Ireland"
  },
  {
    "id": "aw-225",
    "name": "Planning Awards",
    "url": "https://www.planningawards.com/",
    "deadline": "~5th Feb",
    "awardingDate": "~4th Jun",
    "industry": "Construction & Architecture",
    "region": "UK & Republic of Ireland"
  },
  {
    "id": "aw-226",
    "name": "Construction News Awards",
    "url": "https://awards.constructionnews.co.uk/cnaw2027/en/page/home",
    "deadline": "12th Feb",
    "awardingDate": "8th Jul",
    "industry": "Construction & Architecture",
    "region": "UK & Republic of Ireland"
  },
  {
    "id": "aw-227",
    "name": "Construction News CN Specialists Awards",
    "url": "https://specialistsawards.constructionnews.co.uk/cnsp2026/en/page/home",
    "deadline": "~3rd Apr",
    "awardingDate": "~3rd Sep",
    "industry": "Construction & Architecture",
    "region": "UK & Republic of Ireland"
  },
  {
    "id": "aw-228",
    "name": "RIDBA Building Awards",
    "url": "https://ridba.org.uk/ridba-building-awards-2025-winners/",
    "deadline": "~2nd May",
    "awardingDate": "~19th Sep",
    "industry": "Construction & Architecture",
    "region": "UK & Republic of Ireland"
  },
  {
    "id": "aw-229",
    "name": "BALI National Landscape Awards",
    "url": "https://www.baliawards.co.uk/",
    "deadline": "~8th Jun",
    "awardingDate": "~5th Dec",
    "industry": "Construction & Architecture",
    "region": "UK & Republic of Ireland"
  },
  {
    "id": "aw-230",
    "name": "Galvanizers Association Galvanizing Awards (GAGAs)",
    "url": "https://galvanizing.org.uk/construction-awards/",
    "deadline": "~26th Jun",
    "awardingDate": "~11th Aug",
    "industry": "Construction & Architecture",
    "region": "UK & Republic of Ireland"
  },
  {
    "id": "aw-231",
    "name": "Digital Construction Live Awards",
    "url": "https://digitalconstructionlive.com/awards/",
    "deadline": "~25th Sep",
    "awardingDate": "~19th Feb",
    "industry": "Construction & Architecture",
    "region": "UK & Republic of Ireland"
  },
  {
    "id": "aw-232",
    "name": "Canadian Construction Association Awards",
    "url": "https://www.cca-acc.com/workforce-excellence/cca-national-awards/",
    "deadline": "1st Dec",
    "awardingDate": "~14th Mar",
    "industry": "Construction & Architecture",
    "region": "Canada"
  },
  {
    "id": "aw-233",
    "name": "International Property Awards (Canada)",
    "url": "http://propertyawards.net/",
    "deadline": "31st Dec",
    "awardingDate": "~30th Jan",
    "industry": "Construction & Architecture",
    "region": "Canada"
  },
  {
    "id": "aw-234",
    "name": "Engineers Canada Awards",
    "url": "https://engineerscanada.ca/awards-and-honours/engineers-canada-awards",
    "deadline": "1st Feb",
    "awardingDate": "~25th May",
    "industry": "Construction & Architecture",
    "region": "Canada"
  },
  {
    "id": "aw-235",
    "name": "Canada Green Building Council CaGBC Awards",
    "url": "https://www.cagbc.org/showcase/cagbc-awards/#:~:text=The%202024%20Award%20submissions%20period,close%20on%20March%2025%2C%202024.&text=All%20submissions%20will%20be%20reviewed,committee%20of%20reviewers%20in%20April.&text=Winners%20will%20be%20notified%20early%20in%20May.&text=Awards%20are%20presented%20at%20the,Gala%20in%20Toronto%2C%20this%20June.",
    "deadline": "~11th Mar",
    "awardingDate": "~18th Jun",
    "industry": "Construction & Architecture",
    "region": "Canada"
  },
  {
    "id": "aw-236",
    "name": "Canadian Architect Awards of Excellence",
    "url": "https://www.canadianarchitect.com/awards-about/",
    "deadline": "~15th Sep",
    "awardingDate": "~1st Dec",
    "industry": "Construction & Architecture",
    "region": "Canada"
  },
  {
    "id": "aw-237",
    "name": "Georgie Awards",
    "url": "https://georgieawards.ca/",
    "deadline": "3rd Nov",
    "awardingDate": "~22nd Mar",
    "industry": "Construction & Architecture",
    "region": "Canada"
  },
  {
    "id": "aw-238",
    "name": "IISE Operational Excellence Division Teaching Award",
    "url": "http://www.iienet2.org/Details.aspx?id=17204",
    "deadline": "~15th Feb",
    "awardingDate": "~10th May",
    "industry": "Construction & Architecture",
    "region": "North America"
  },
  {
    "id": "aw-239",
    "name": "Ceramics of Italy Tile Competition",
    "url": "http://www.tilecompetition.com/",
    "deadline": "~28th Feb",
    "awardingDate": "~2nd May",
    "industry": "Construction & Architecture",
    "region": "North America"
  },
  {
    "id": "aw-240",
    "name": "North American Copper in Architecture Awards",
    "url": "https://www.copper.org/applications/architecture/awards/submit.php",
    "deadline": "~27th Mar",
    "awardingDate": "~1st Sep",
    "industry": "Construction & Architecture",
    "region": "North America"
  },
  {
    "id": "aw-241",
    "name": "Zweigwhite Hot Firm List",
    "url": "https://zweiggroup.com/products/hot-firm-award-2026?srsltid=AfmBOooz4755tFTzm_ij-a8Ld6BFilNT6t5FwXaJjXQ-jMAi6PqAV4Nt",
    "deadline": "~15th May",
    "awardingDate": "~2nd Oct",
    "industry": "Construction & Architecture",
    "region": "North America"
  },
  {
    "id": "aw-242",
    "name": "Excellence in Welding Awards",
    "url": "https://www.aws.org/About/Awards/Excellence-in-Welding/",
    "deadline": "~26th Jun",
    "awardingDate": "22nd Oct",
    "industry": "Construction & Architecture",
    "region": "North America"
  },
  {
    "id": "aw-243",
    "name": "International Property Awards (Europe)",
    "url": "https://propertyawards.net/",
    "deadline": "31st Dec",
    "awardingDate": "22nd Jan",
    "industry": "Construction & Architecture",
    "region": "Europe"
  },
  {
    "id": "aw-244",
    "name": "European Women in Construction & Engineering WICE Awards",
    "url": "https://wiceawards.com/index.html",
    "deadline": "~21st Jan",
    "awardingDate": "~22nd May",
    "industry": "Construction & Architecture",
    "region": "Europe"
  },
  {
    "id": "aw-245",
    "name": "European Award Architectural Heritage Intervention",
    "url": "https://www.eu-architecturalheritage.org/en/european-award",
    "deadline": "~14th Mar",
    "awardingDate": "~1st Jun",
    "industry": "Construction & Architecture",
    "region": "Europe"
  },
  {
    "id": "aw-246",
    "name": "BIG SEE Interior Design Awards (South East Europe)",
    "url": "https://bigsee.eu/call-for-entries-big-see-interior-design-awards-2026/",
    "deadline": "~15th Mar",
    "awardingDate": "~21st Oct",
    "industry": "Construction & Architecture",
    "region": "Europe"
  },
  {
    "id": "aw-247",
    "name": "BIG SEE Architecture Awards (South East Europe)",
    "url": "https://www.contestwatchers.com/big-see-architecture-awards-2025/#:~:text=Nowadays%20BIG%20SEE%20Awards%20contribute,Architecture%20Ljubljana%20Festival%20in%202025.",
    "deadline": "~15th Mar",
    "awardingDate": "~16th May",
    "industry": "Construction & Architecture",
    "region": "Europe"
  },
  {
    "id": "aw-248",
    "name": "Architectural Geometry Prize",
    "url": "https://www.gdprize.com/",
    "deadline": "31st Oct",
    "awardingDate": "28th Nov",
    "industry": "Construction & Architecture",
    "region": "Europe"
  },
  {
    "id": "aw-249",
    "name": "ME Digital Construction Awards",
    "url": "https://medigitalconstructionawards.com/",
    "deadline": "~15th Feb",
    "awardingDate": "~15th Mar",
    "industry": "Construction & Architecture",
    "region": "Middle East"
  },
  {
    "id": "aw-250",
    "name": "Equality Diversity & Inclusion Awards in Construction",
    "url": "https://ediawards.com/",
    "deadline": "~22nd Mar",
    "awardingDate": "~1st May",
    "industry": "Construction & Architecture",
    "region": "Middle East"
  },
  {
    "id": "aw-251",
    "name": "Zak Awards for Excellence in Facade Design & Engineering",
    "url": "https://zakawards.com/",
    "deadline": "~22nd Mar",
    "awardingDate": "~24th Apr",
    "industry": "Construction & Architecture",
    "region": "Middle East"
  },
  {
    "id": "aw-252",
    "name": "Big 5 Impact Awards",
    "url": "https://www.big5global.com/whats-on/big-5-global-impact-awards/",
    "deadline": "~26th Jun",
    "awardingDate": "24th Nov",
    "industry": "Construction & Architecture",
    "region": "Middle East"
  },
  {
    "id": "aw-253",
    "name": "Mechanical Electrical Plumbing MEP Middle East Awards",
    "url": "https://www.mepmiddleeast.com/mep-middle-east-awards-2026#:~:text=RECOGNISING%20THE%20CHANGEMAKERS%20TRANSFORMING%20THE,across%20the%20GCC's%20MEP%20industry.",
    "deadline": "~7th Aug",
    "awardingDate": "~30th Sep",
    "industry": "Construction & Architecture",
    "region": "Middle East"
  },
  {
    "id": "aw-254",
    "name": "Saudi Building & Infrastructure Awards",
    "url": "https://ibmarawards.com/sbia/",
    "deadline": "~13th Aug",
    "awardingDate": "9th Dec",
    "industry": "Construction & Architecture",
    "region": "Middle East"
  },
  {
    "id": "aw-255",
    "name": "Landscape Middle East Awards",
    "url": "https://www.landscape-awards.com/awards",
    "deadline": "~10th Sep",
    "awardingDate": "~17th Nov",
    "industry": "Construction & Architecture",
    "region": "Middle East"
  },
  {
    "id": "aw-256",
    "name": "identity Design Awards",
    "url": "https://identity.ae/awards/",
    "deadline": "~11th Sep",
    "awardingDate": "~20th Nov",
    "industry": "Construction & Architecture",
    "region": "Middle East"
  },
  {
    "id": "aw-257",
    "name": "Construction Week Middle East Awards",
    "url": "https://www.constructionweekonline.com/awards/cw-awards-middle-east-2026",
    "deadline": "~11th Sep",
    "awardingDate": "19th Nov",
    "industry": "Construction & Architecture",
    "region": "Middle East"
  },
  {
    "id": "aw-258",
    "name": "Middle East Consultant Awards",
    "url": "https://meconsultantawards.com/",
    "deadline": "30th Oct",
    "awardingDate": "~9th Dec",
    "industry": "Construction & Architecture",
    "region": "Middle East"
  },
  {
    "id": "aw-259",
    "name": "International Property Awards (Dubai Africa & Arabia)",
    "url": "https://propertyawards.net/",
    "deadline": "10th Dec",
    "awardingDate": "~10th Jan",
    "industry": "Construction & Architecture",
    "region": "MENA"
  },
  {
    "id": "aw-260",
    "name": "Big Project Middle East Awards",
    "url": "http://bigprojectmeawards.com/",
    "deadline": "29th Jan",
    "awardingDate": "17th Mar",
    "industry": "Construction & Architecture",
    "region": "MENA"
  },
  {
    "id": "aw-261",
    "name": "Big 5 Impact Awards",
    "url": "https://www.big5global.com/global-impact-awards/",
    "deadline": "~26th Jun",
    "awardingDate": "24th Nov",
    "industry": "Construction & Architecture",
    "region": "MENA"
  },
  {
    "id": "aw-262",
    "name": "MENA Green Building Awards",
    "url": "https://emiratesgbc.org/awards/",
    "deadline": "~10th Jul",
    "awardingDate": "~26th Nov",
    "industry": "Construction & Architecture",
    "region": "MENA"
  },
  {
    "id": "aw-263",
    "name": "WSH Asia Awards",
    "url": "https://award2026.wshasia.com/",
    "deadline": "~19th Feb",
    "awardingDate": "~10th Sep",
    "industry": "Construction & Architecture",
    "region": "Asia"
  },
  {
    "id": "aw-264",
    "name": "RICS Awards China",
    "url": "https://www.rics.org/training-events/rics-awards/china-awards",
    "deadline": "~13th Mar",
    "awardingDate": "~1st Jul",
    "industry": "Construction & Architecture",
    "region": "Asia"
  },
  {
    "id": "aw-265",
    "name": "RICS Awards Hong Kong",
    "url": "https://www.rics.org/training-events/rics-awards/hong-kong-awards",
    "deadline": "~8th May",
    "awardingDate": "~24th Oct",
    "industry": "Construction & Architecture",
    "region": "Asia"
  },
  {
    "id": "aw-266",
    "name": "RICS Awards Southeast Asia",
    "url": "https://www.rics.org/training-events/rics-awards/southeast-asia-awards",
    "deadline": "~15th May",
    "awardingDate": "~30th Oct",
    "industry": "Construction & Architecture",
    "region": "Asia"
  },
  {
    "id": "aw-267",
    "name": "RICS Awards South Asia",
    "url": "https://www.rics.org/training-events/rics-awards/south-asia-awards",
    "deadline": "~5th Jun",
    "awardingDate": "~17th Sep",
    "industry": "Construction & Architecture",
    "region": "Asia"
  },
  {
    "id": "aw-268",
    "name": "Big 5 Impact Awards",
    "url": "https://www.big5global.com/whats-on/big-5-global-impact-awards/",
    "deadline": "~26th Jun",
    "awardingDate": "25th Nov",
    "industry": "Construction & Architecture",
    "region": "Asia"
  },
  {
    "id": "aw-269",
    "name": "President's Design Award Singapore",
    "url": "https://pda.designsingapore.org/",
    "deadline": "~30th Aug",
    "awardingDate": "~18th Sep",
    "industry": "Construction & Architecture",
    "region": "Asia"
  },
  {
    "id": "aw-270",
    "name": "International Property Awards (Asia Pacific)",
    "url": "https://propertyawards.net/enter/asia-pacific/",
    "deadline": "31st Dec",
    "awardingDate": "31st Jan",
    "industry": "Construction & Architecture",
    "region": "Asia Pacific"
  },
  {
    "id": "aw-271",
    "name": "WorldGBC Asia Pacific Leadership in Green Building Awards",
    "url": "https://worldgbc.org/ap-leadership-awards/",
    "deadline": "~26th Jun",
    "awardingDate": "10th Dec",
    "industry": "Construction & Architecture",
    "region": "Asia Pacific"
  },
  {
    "id": "aw-272",
    "name": "Australian Urban Design Awards",
    "url": "https://urbandesignawards.com.au/",
    "deadline": "~30th Jan",
    "awardingDate": "~18th Mar",
    "industry": "Construction & Architecture",
    "region": "Australia"
  },
  {
    "id": "aw-273",
    "name": "Australian Interior Design Awards",
    "url": "https://australianinteriordesignawards.com/",
    "deadline": "~13th Feb",
    "awardingDate": "~29th May",
    "industry": "Construction & Architecture",
    "region": "Australia"
  },
  {
    "id": "aw-274",
    "name": "Australian Construction Achievement Award",
    "url": "https://acaa.net.au/",
    "deadline": "~23rd Mar",
    "awardingDate": "~20th Aug",
    "industry": "Construction & Architecture",
    "region": "Australia"
  },
  {
    "id": "aw-275",
    "name": "RICS Awards Australia",
    "url": "https://www.rics.org/training-events/rics-awards/australia-awards",
    "deadline": "~8th May",
    "awardingDate": "~12th Sep",
    "industry": "Construction & Architecture",
    "region": "Australia"
  },
  {
    "id": "aw-276",
    "name": "Australian Engineering Excellence Awards",
    "url": "https://aeea.awardsplatform.com/#:~:text=KEY%20DATES&text=National%20awards%20presentation%3A%20Thursday%2C%2021%20November%202024%20in%20Brisbane.",
    "deadline": "~1st Jul",
    "awardingDate": "12th Nov",
    "industry": "Construction & Architecture",
    "region": "Australia"
  },
  {
    "id": "aw-277",
    "name": "Engineers Australia Awards",
    "url": "https://aeea.engineersaustralia.org.au/",
    "deadline": "~1st Jul",
    "awardingDate": "12th Nov",
    "industry": "Construction & Architecture",
    "region": "Australia"
  },
  {
    "id": "aw-278",
    "name": "IPWEA Engineering Excellence Awards",
    "url": "https://www.ipweansw.org/engineering-excellence-awards",
    "deadline": "~31st Aug",
    "awardingDate": "8th Apr",
    "industry": "Construction & Architecture",
    "region": "Australia"
  },
  {
    "id": "aw-279",
    "name": "Dulux Colour Awards",
    "url": "https://www.dulux.com.au/specifier/services-and-programs/dulux-colour-awards",
    "deadline": "~20th Feb",
    "awardingDate": "~28th May",
    "industry": "Construction & Architecture",
    "region": "Australasia"
  },
  {
    "id": "aw-280",
    "name": "The Urban Developer Awards",
    "url": "https://events.theurbandeveloper.com/tud-awards/",
    "deadline": "~2nd Apr",
    "awardingDate": "~24th Jul",
    "industry": "Construction & Architecture",
    "region": "Australasia"
  },
  {
    "id": "aw-281",
    "name": "Building and Architect of the Year Awards",
    "url": "https://www.buildingoftheyear.ie/our-events",
    "deadline": "18th Dec",
    "awardingDate": "29th Apr",
    "industry": "Construction & Architecture",
    "region": "Republic of Ireland"
  },
  {
    "id": "aw-282",
    "name": "Architectural Association of Ireland AAI Awards",
    "url": "https://architecturalassociation.ie/aai-awards-entry-rules/",
    "deadline": "~27th Mar",
    "awardingDate": "~14th Mar",
    "industry": "Construction & Architecture",
    "region": "Republic of Ireland"
  },
  {
    "id": "aw-283",
    "name": "Irish Construction Industry Awards",
    "url": "https://www.constructionawards.ie/",
    "deadline": "~26th Jun",
    "awardingDate": "16th Oct",
    "industry": "Construction & Architecture",
    "region": "Republic of Ireland"
  },
  {
    "id": "aw-284",
    "name": "The Fit Out Awards",
    "url": "https://www.fitoutawards.ie/awards",
    "deadline": "~7th Aug",
    "awardingDate": "25th Nov",
    "industry": "Construction & Architecture",
    "region": "Republic of Ireland"
  },
  {
    "id": "aw-285",
    "name": "Siemens Innovative Student Engineer of the Year Award",
    "url": "https://www.engineersireland.ie/Students/Student-Membership/Student-member-benefits/2022-Siemens-Innovative-Student-Engineer-of-the-Year-Award",
    "deadline": "~30th Sep",
    "awardingDate": "~3rd Nov",
    "industry": "Construction & Architecture",
    "region": "Republic of Ireland"
  },
  {
    "id": "aw-286",
    "name": "Irish Construction Excellence Awards",
    "url": "http://iceawards.ie/",
    "deadline": "24th Nov",
    "awardingDate": "~28th May",
    "industry": "Construction & Architecture",
    "region": "Republic of Ireland"
  },
  {
    "id": "aw-287",
    "name": "RIAS Awards",
    "url": "https://riasawards.org.uk/enter",
    "deadline": "14th Jan",
    "awardingDate": "~1st Jun",
    "industry": "Construction & Architecture",
    "region": "Scotland"
  },
  {
    "id": "aw-288",
    "name": "Scottish Home Awards",
    "url": "http://scottishhomeawards.com/",
    "deadline": "~17th Mar",
    "awardingDate": "~18th Jun",
    "industry": "Construction & Architecture",
    "region": "Scotland"
  },
  {
    "id": "aw-289",
    "name": "My Place Awards",
    "url": "https://scottishcivictrust.org.uk/activities/my-place/my-place-awards",
    "deadline": "~29th Apr",
    "awardingDate": "~13th Mar",
    "industry": "Construction & Architecture",
    "region": "Scotland"
  },
  {
    "id": "aw-290",
    "name": "Scotland Energy Efficiency Awards",
    "url": "https://energyefficiencyawards.co.uk/scotland/",
    "deadline": "~12th May",
    "awardingDate": "~12th Jun",
    "industry": "Construction & Architecture",
    "region": "Scotland"
  },
  {
    "id": "aw-291",
    "name": "Scottish Civil Engineering Awards",
    "url": "https://cecascotland.co.uk/awards/scea/",
    "deadline": "~29th May",
    "awardingDate": "~25th Sep",
    "industry": "Construction & Architecture",
    "region": "Scotland"
  },
  {
    "id": "aw-292",
    "name": "Scottish Roofing Awards",
    "url": "https://nfrc.awardsplatform.com/",
    "deadline": "~31st Jul",
    "awardingDate": "~25th Oct",
    "industry": "Construction & Architecture",
    "region": "Scotland"
  },
  {
    "id": "aw-293",
    "name": "Wales Energy Efficiency Awards",
    "url": "https://energyefficiencyawards.co.uk/wales/",
    "deadline": "~24th Mar",
    "awardingDate": "~24th Apr",
    "industry": "Construction & Architecture",
    "region": "Wales"
  },
  {
    "id": "aw-294",
    "name": "ICE Wales Cymru Project Awards",
    "url": "https://www.ice.org.uk/about-us/what-we-do/ice-near-you/uk/ice-wales-cymru/awards/project-awards",
    "deadline": "~10th Apr",
    "awardingDate": "~25th Sep",
    "industry": "Construction & Architecture",
    "region": "Wales"
  },
  {
    "id": "aw-295",
    "name": "CEF Construction Excellence Awards",
    "url": "https://www.cefni.co.uk/construction-excellence-awards/",
    "deadline": "~29th May",
    "awardingDate": "~1st Oct",
    "industry": "Construction & Architecture",
    "region": "Northern Ireland"
  },
  {
    "id": "aw-296",
    "name": "ICE Northern Ireland Awards",
    "url": "https://www.ice.org.uk/about-us/what-we-do/ice-near-you/uk/ice-northern-ireland/awards",
    "deadline": "29th Oct",
    "awardingDate": "~1st Mar",
    "industry": "Construction & Architecture",
    "region": "Northern Ireland"
  },
  {
    "id": "aw-297",
    "name": "Octabuild Builders Merchant Excellence Awards",
    "url": "https://octabuild.ie/awards",
    "deadline": "~31st Mar",
    "awardingDate": "~1st Oct",
    "industry": "Construction & Architecture",
    "region": "Northern Ireland & Republic of Ireland"
  },
  {
    "id": "aw-298",
    "name": "All Ireland Occupational Safety Awards",
    "url": "http://safetyawards.ie/about/introduction/",
    "deadline": "~19th Jun",
    "awardingDate": "~11th Oct",
    "industry": "Construction & Architecture",
    "region": "Northern Ireland & Republic of Ireland"
  },
  {
    "id": "aw-299",
    "name": "International Property Awards (Central & South America)",
    "url": "https://propertyawards.net/enter/central-south-america/",
    "deadline": "9th Dec",
    "awardingDate": "9th Jan",
    "industry": "Construction & Architecture",
    "region": "South America"
  },
  {
    "id": "aw-300",
    "name": "The Africa Prize for Engineering Innovation",
    "url": "https://africaprize.raeng.org.uk/about-the-prize/how-to-apply",
    "deadline": "~8th Sep",
    "awardingDate": "~1st Nov",
    "industry": "Construction & Architecture",
    "region": "Africa"
  }
];

export const WINNER_CATEGORIES = [
  'All Categories',
  'Project of the Year',
  'Bridges & Tunnels',
  'Airports & Ports',
  'Energy, Power & Industrial',
  'Rail & Highways',
  'Buildings & Commercial',
  'Contractor & Safety Excellence',
] as const;

export const VERIFIED_WINNERS: VerifiedAwardWinner[] = [
  {
    "id": "win-2026-enr-hexham",
    "year": 2026,
    "awardBody": "ENR Global Best Projects",
    "category": "Rail & Highways",
    "distinction": "Best Road/Highway Project",
    "title": "Hexham Straight Widening Project",
    "contractor": "Hexham Straight Widening Alliance (SMEC, Georgiou Group, Daracon Contractors)",
    "location": "Hunter Region, NSW, Australia",
    "summary": "Recognized for complex live-traffic corridor widening, bridge interfaces, and flood-resilient highway engineering for Transport for NSW.",
    "sourceUrl": "https://www.enr.com/global-best-projects"
  },
  {
    "id": "win-2026-fidic-dfccil",
    "year": 2026,
    "awardBody": "FIDIC Project Awards",
    "category": "Rail & Highways",
    "distinction": "Asia Pacific Megaproject Recognition",
    "title": "Dedicated Freight Corridor Project (DFCCIL)",
    "contractor": "DFCCIL / Larsen & Toubro & Consortium Partners",
    "location": "India",
    "summary": "Honored at the 2026 FIDIC Global Infrastructure Conference in New Delhi for transforming heavy-haul rail freight capacity and logistics decarbonization across India.",
    "companyId": "larsen-toubro",
    "sourceUrl": "https://fidic.org/events/fidic-project-awards"
  },
  {
    "id": "win-2026-fidic-lianghekou",
    "year": 2026,
    "awardBody": "FIDIC Project Awards",
    "category": "Energy, Power & Industrial",
    "distinction": "Megaproject Winner",
    "title": "Lianghekou Hydropower Station on Yalong River",
    "contractor": "Yalong River Hydropower / PowerChina",
    "location": "Sichuan, China",
    "summary": "Awarded for high-altitude 295 m rockfill dam engineering, clean-energy storage integration, and environmental stewardship.",
    "sourceUrl": "https://fidic.org/events/fidic-project-awards"
  },
  {
    "id": "win-2026-irf-morava",
    "year": 2026,
    "awardBody": "IRF Global Road Achievement Awards",
    "category": "Rail & Highways",
    "distinction": "Environmental Mitigation & Quality Management",
    "title": "Morava Corridor Motorway",
    "contractor": "Bechtel–ENKA Joint Venture",
    "location": "Serbia",
    "summary": "Honored by the International Road Federation for integrating 5G-ready smart highway systems with river flood protection.",
    "companyId": "bechtel",
    "sourceUrl": "https://www.irf.global/graa/"
  },
  {
    "id": "win-2026-agc-sundt",
    "year": 2026,
    "awardBody": "AGC Construction Safety Excellence Awards",
    "category": "Contractor & Safety Excellence",
    "distinction": "2026 Grand Award Winner",
    "title": "Enterprise-Wide Zero-Incident Safety Programme",
    "contractor": "Sundt Construction",
    "location": "United States",
    "summary": "Selected as the 2026 national Grand Award Winner for craft-led hazard recognition, field safety coaching, and occupational health leadership.",
    "sourceUrl": "https://www.agc.org/member-benefits/safety-health/construction-safety-excellence-awards"
  },
  {
    "id": "win-2026-cidc-tce",
    "year": 2026,
    "awardBody": "CIDC Vishwakarma Awards",
    "category": "Contractor & Safety Excellence",
    "distinction": "17th Edition Chairman Commendation",
    "title": "Industrial & Infrastructure Engineering Excellence",
    "contractor": "Tata Consulting Engineers & Kalpataru Projects",
    "location": "India",
    "summary": "Recognized at the 17th CIDC Vishwakarma Awards for sustainability-driven EPC delivery, digital project controls, and workforce skilling.",
    "companyId": "tata-projects",
    "sourceUrl": "https://www.cidc.in/"
  },
  {
    "id": "win-2026-cwi-awards",
    "year": 2026,
    "awardBody": "Construction Week India Awards",
    "category": "Buildings & Commercial",
    "distinction": "2026 Infrastructure & Design Excellence",
    "title": "Smart Commercial & Urban Mobility Programmes",
    "contractor": "Leading Indian EPC & Real Estate Developers",
    "location": "Mumbai & Pan-India",
    "summary": "Evaluated over 630 entries across 17 categories from 72 Indian cities, celebrating engineering precision, façade innovation, and delivery speed.",
    "sourceUrl": "https://www.constructionweekonline.in/"
  },
  {
    "id": "win-2026-iabse-nethercot",
    "year": 2026,
    "awardBody": "IABSE Project & Technology Awards",
    "category": "Bridges & Tunnels",
    "distinction": "International Award of Merit",
    "title": "Advancements in Structural Steel & Composite Engineering",
    "contractor": "Prof. David A. Nethercot (UK) & IABSE Japan Group",
    "location": "United Kingdom & Japan",
    "summary": "Recognized for lifetime contributions to structural engineering codes, seismic resilience research, and ultra-high-performance concrete.",
    "sourceUrl": "https://www.iabse.org/awards"
  },
  {
    "id": "win-2025-enr-limberlost",
    "year": 2025,
    "awardBody": "ENR Global Best Projects",
    "category": "Project of the Year",
    "distinction": "2025 Global Project of the Year",
    "title": "Limberlost Place (George Brown College)",
    "contractor": "PCL Construction",
    "location": "Toronto, Canada",
    "summary": "Mass-timber tall building recognized as Global Project of the Year and Best Education/Research project for low-carbon structural innovation.",
    "sourceUrl": "https://www.enr.com/global-best-projects"
  },
  {
    "id": "win-2025-fidic-sphere",
    "year": 2025,
    "awardBody": "FIDIC Project Awards",
    "category": "Buildings & Commercial",
    "distinction": "Megaproject Winner",
    "title": "Sphere at The Venetian Resort",
    "contractor": "Sphere Entertainment / MSG Engineering Teams",
    "location": "Las Vegas, USA",
    "summary": "Recognized at the 2025 FIDIC Project Awards in Cape Town for unprecedented exosphere steel-diagrid geometry and acoustic engineering.",
    "sourceUrl": "https://fidic.org/events/fidic-project-awards"
  },
  {
    "id": "win-2025-iabse-shenzhen",
    "year": 2025,
    "awardBody": "IABSE Project & Technology Awards",
    "category": "Bridges & Tunnels",
    "distinction": "Infrastructure Category Winner",
    "title": "Shenzhen–Zhongshan Link",
    "contractor": "CCCC / Shenzhen–Zhongshan Link Engineering Consortium",
    "location": "Guangdong, China",
    "summary": "24-km cross-sea bridge, artificial island, and immersed-tube tunnel link honored for record-setting marine structural engineering.",
    "sourceUrl": "https://www.iabse.org/awards"
  },
  {
    "id": "win-2025-enr-vungang",
    "year": 2025,
    "awardBody": "ENR Global Best Projects",
    "category": "Airports & Ports",
    "distinction": "Best Airport/Port Project",
    "title": "Marine Work Package — Vung Ang II Thermal Power Project",
    "contractor": "China Harbour Engineering Company Ltd.",
    "location": "Ky Anh, Vietnam",
    "summary": "Honored for offshore breakwater, deepwater berth dredging, and heavy marine intake execution under challenging monsoon seas.",
    "sourceUrl": "https://www.enr.com/global-best-projects"
  },
  {
    "id": "win-2025-agc-hensel",
    "year": 2025,
    "awardBody": "AGC Construction Safety Excellence Awards",
    "category": "Contractor & Safety Excellence",
    "distinction": "2025 Grand Award Winner",
    "title": "National Safety & Craft Empowerment Initiative",
    "contractor": "Hensel Phelps",
    "location": "United States",
    "summary": "Earned its second national Grand Award in three years for proactive jobsite risk controls across aviation, healthcare, and federal builds.",
    "sourceUrl": "https://www.agc.org/member-benefits/safety-health/construction-safety-excellence-awards"
  },
  {
    "id": "win-2025-cwi-spml",
    "year": 2025,
    "awardBody": "Construction Week India Awards",
    "category": "Contractor & Safety Excellence",
    "distinction": "Lifetime Achievement & Pride of India",
    "title": "Water & Urban Infrastructure Leadership",
    "contractor": "SPML Infra / Puravankara / Rustomjee",
    "location": "India",
    "summary": "Celebrated leadership in Indian water-supply networks, urban redevelopment, and sustainable residential delivery.",
    "sourceUrl": "https://www.constructionweekonline.in/"
  },
  {
    "id": "win-2024-enr-dalian",
    "year": 2024,
    "awardBody": "ENR Global Best Projects",
    "category": "Project of the Year",
    "distinction": "2024 Global Project of the Year",
    "title": "Dalian Bay Undersea Tunnel",
    "contractor": "China Communications Construction Company (CCCC)",
    "location": "Dalian, China",
    "summary": "Immersed-tube undersea highway tunnel recognized as Global Project of the Year for cold-water marine concrete durability and precision immersion.",
    "sourceUrl": "https://www.enr.com/global-best-projects"
  },
  {
    "id": "win-2024-enr-atal-setu",
    "year": 2024,
    "awardBody": "ENR Global Best Projects",
    "category": "Bridges & Tunnels",
    "distinction": "Award of Merit — Bridge/Tunnel",
    "title": "Mumbai Trans Harbour Link (Atal Setu)",
    "contractor": "Larsen & Toubro (L&T) / Daewoo E&C / IHI Infrastructure Systems",
    "location": "Mumbai, India",
    "summary": "India’s longest sea bridge (21.8 km) honored for orthotropic steel deck spans, marine piling, and zero-disruption flamingo habitat protection.",
    "companyId": "larsen-toubro",
    "sourceUrl": "https://www.enr.com/global-best-projects"
  },
  {
    "id": "win-2024-enr-albemarle",
    "year": 2024,
    "awardBody": "ENR Global Best Projects",
    "category": "Energy, Power & Industrial",
    "distinction": "Best Power/Industrial Project",
    "title": "Albemarle 50KT/A Lithium Hydroxide Battery Material Plant",
    "contractor": "Fluor Corp (EPCM) & Sichuan Calciner Technology",
    "location": "Meishan, China",
    "summary": "Awarded for modular process-plant engineering and high-purity EV battery chemical commissioning.",
    "companyId": "fluor",
    "sourceUrl": "https://www.enr.com/global-best-projects"
  },
  {
    "id": "win-2024-agc-jordan",
    "year": 2024,
    "awardBody": "AGC Construction Safety Excellence Awards",
    "category": "Contractor & Safety Excellence",
    "distinction": "2024 Grand Award Winner",
    "title": "Heavy Civil & Utility Safety Excellence",
    "contractor": "Jordan Foster Construction",
    "location": "Texas, USA",
    "summary": "Awarded top national safety honors for field supervision training and zero-lost-time highway and building operations.",
    "sourceUrl": "https://www.agc.org/member-benefits/safety-health/construction-safety-excellence-awards"
  },
  {
    "id": "win-2024-cwi-lt",
    "year": 2024,
    "awardBody": "Construction Week India Awards",
    "category": "Contractor & Safety Excellence",
    "distinction": "EPC Contractor & Developer Excellence",
    "title": "Indian Mega-Infrastructure & Façade Engineering",
    "contractor": "Larsen & Toubro / Godrej Properties / Adani Realty",
    "location": "India",
    "summary": "Recognized India’s leading EPC contractors and urban developers for schedule adherence and green-building certifications.",
    "companyId": "larsen-toubro",
    "sourceUrl": "https://www.constructionweekonline.in/"
  },
  {
    "id": "win-2023-enr-canakkale",
    "year": 2023,
    "awardBody": "ENR Global Best Projects",
    "category": "Project of the Year",
    "distinction": "2023 Global Project of the Year",
    "title": "1915Çanakkale Bridge",
    "contractor": "DLSY JV (DL E&C, Limak, SK ecoplant, Yapı Merkezi)",
    "location": "Çanakkale, Türkiye",
    "summary": "World’s longest main-span suspension bridge (2,023 m) spanning the Dardanelles Strait, honored for seismic tower engineering and aerodynamic deck design.",
    "sourceUrl": "https://www.enr.com/global-best-projects"
  },
  {
    "id": "win-2023-enr-invista",
    "year": 2023,
    "awardBody": "ENR Global Best Projects",
    "category": "Energy, Power & Industrial",
    "distinction": "Best Manufacturing Project",
    "title": "INVISTA Nylon 6,6 Phase III China ADN Project",
    "contractor": "Fluor Corp",
    "location": "Shanghai, China",
    "summary": "Recognized for complex petrochemical process integration, modular pipe-rack fabrication, and millions of safe work hours.",
    "companyId": "fluor",
    "sourceUrl": "https://www.enr.com/global-best-projects"
  },
  {
    "id": "win-2023-enr-atlantis",
    "year": 2023,
    "awardBody": "ENR Global Best Projects",
    "category": "Buildings & Commercial",
    "distinction": "Best Residential/Hospitality Project",
    "title": "Atlantis The Royal Resort and Residences",
    "contractor": "Ssangyong E&C & BESIX Joint Venture",
    "location": "Dubai, UAE",
    "summary": "Cantilevered sky-bridge luxury resort on Palm Jumeirah honored for complex post-tensioned structural geometry.",
    "sourceUrl": "https://www.enr.com/global-best-projects"
  },
  {
    "id": "win-2023-cidc-14",
    "year": 2023,
    "awardBody": "CIDC Vishwakarma Awards",
    "category": "Contractor & Safety Excellence",
    "distinction": "14th Edition Achievement Awards",
    "title": "Public & Private Sector Construction Technology Adoption",
    "contractor": "Indian Infrastructure & EPC Leaders",
    "location": "New Delhi, India",
    "summary": "Honored Indian engineering teams for green-building execution, mechanized tunneling, and site safety innovations.",
    "sourceUrl": "https://www.cidc.in/"
  }
];
