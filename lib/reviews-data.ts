export type SeedReview = {
  id: number;
  authorId: string;
  kind: 'customer' | 'employee';
  subject: string;
  rating: number;
  displayName: string;
  body: string;
  updatedAt: number;
};

export const SEED_REVIEWS: SeedReview[] = [
  {
    "id": 1,
    "authorId": "seed-emp-tata-projects-1",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 5,
    "displayName": "Santosh Shetty · Ahmedabad, India",
    "body": "Project managers back field teams on semiconductor fabs, battery gigafactories, and heavy EPC, keeping safety and schedule priorities aligned. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1779708388206
  },
  {
    "id": 2,
    "authorId": "seed-emp-tata-projects-2",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 4,
    "displayName": "Priya Das · Indore, India",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1776725201421
  },
  {
    "id": 3,
    "authorId": "seed-emp-tata-projects-3",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 5,
    "displayName": "Priya Sharma · Pune, India",
    "body": "Strong mentorship and structured BIM/field coordination make semiconductor fabs, battery gigafactories, and heavy EPC rewarding to deliver. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1775715068637
  },
  {
    "id": 4,
    "authorId": "seed-emp-tata-projects-4",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 5,
    "displayName": "Nisha Ghosh · Kochi, India",
    "body": "Strong mentorship and structured BIM/field coordination make semiconductor fabs, battery gigafactories, and heavy EPC rewarding to deliver. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1763810607745
  },
  {
    "id": 5,
    "authorId": "seed-emp-tata-projects-5",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 5,
    "displayName": "Siddharth Narang · Kochi, India",
    "body": "Strong mentorship and structured BIM/field coordination make semiconductor fabs, battery gigafactories, and heavy EPC rewarding to deliver. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1776267153774
  },
  {
    "id": 6,
    "authorId": "seed-emp-tata-projects-6",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 5,
    "displayName": "Shreya Raghavan · New Delhi, India",
    "body": "Working on semiconductor fabs, battery gigafactories, and heavy EPC gives engineers genuine ownership of technical decisions and site QA. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1777048863152
  },
  {
    "id": 7,
    "authorId": "seed-emp-tata-projects-7",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 4,
    "displayName": "Shreya Upadhyay · Dholera, India",
    "body": "Technical standards on semiconductor fabs, battery gigafactories, and heavy EPC are high, while cross-department approvals occasionally move slowly. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1765251367078
  },
  {
    "id": 8,
    "authorId": "seed-emp-tata-projects-8",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 4,
    "displayName": "Bhavna Tiwari · Indore, India",
    "body": "Good exposure to large-scale semiconductor fabs, battery gigafactories, and heavy EPC, though peak shutdown or handover weeks can stretch hours. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1787568239603
  },
  {
    "id": 9,
    "authorId": "seed-emp-tata-projects-9",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 5,
    "displayName": "Prashant Jha · Jaipur, India",
    "body": "Working on semiconductor fabs, battery gigafactories, and heavy EPC gives engineers genuine ownership of technical decisions and site QA. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1783284932249
  },
  {
    "id": 10,
    "authorId": "seed-emp-tata-projects-10",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 4.5,
    "displayName": "Sachin Singh · Gandhinagar, India",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1778339763570
  },
  {
    "id": 11,
    "authorId": "seed-emp-tata-projects-11",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 5,
    "displayName": "Kavita Chatterjee · Dholera, India",
    "body": "Working on semiconductor fabs, battery gigafactories, and heavy EPC gives engineers genuine ownership of technical decisions and site QA. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1772014928760
  },
  {
    "id": 12,
    "authorId": "seed-emp-tata-projects-12",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 4.5,
    "displayName": "Asha Gandhi · Palghar, India",
    "body": "Working on semiconductor fabs, battery gigafactories, and heavy EPC gives engineers genuine ownership of technical decisions and site QA. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1775977797928
  },
  {
    "id": 13,
    "authorId": "seed-emp-tata-projects-13",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 4,
    "displayName": "Gayatri Agarwal · New Delhi, India",
    "body": "Good exposure to large-scale semiconductor fabs, battery gigafactories, and heavy EPC, though peak shutdown or handover weeks can stretch hours. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1787685060592
  },
  {
    "id": 14,
    "authorId": "seed-emp-tata-projects-14",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 5,
    "displayName": "Manish Deshpande · Vadodara, India",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1769864919568
  },
  {
    "id": 15,
    "authorId": "seed-emp-tata-projects-15",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 4.5,
    "displayName": "Siddharth Patel · Noida, India",
    "body": "Project managers back field teams on semiconductor fabs, battery gigafactories, and heavy EPC, keeping safety and schedule priorities aligned. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1787255704991
  },
  {
    "id": 16,
    "authorId": "seed-emp-tata-projects-16",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 4.5,
    "displayName": "Ashwin Yadav · Ahmedabad, India",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1773713112043
  },
  {
    "id": 17,
    "authorId": "seed-emp-tata-projects-17",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 4.5,
    "displayName": "Mukesh Agarwal · Ahmedabad, India",
    "body": "Working on semiconductor fabs, battery gigafactories, and heavy EPC gives engineers genuine ownership of technical decisions and site QA. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1781103611033
  },
  {
    "id": 18,
    "authorId": "seed-emp-tata-projects-18",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 4,
    "displayName": "Pankaj Venkataraman · Vadodara, India",
    "body": "Good exposure to large-scale semiconductor fabs, battery gigafactories, and heavy EPC, though peak shutdown or handover weeks can stretch hours. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1757178982129
  },
  {
    "id": 19,
    "authorId": "seed-emp-tata-projects-19",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 4,
    "displayName": "Gaurav Tiwari · Nagpur, India",
    "body": "Technical standards on semiconductor fabs, battery gigafactories, and heavy EPC are high, while cross-department approvals occasionally move slowly. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1795683861153
  },
  {
    "id": 20,
    "authorId": "seed-emp-tata-projects-20",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 5,
    "displayName": "Harish Gupta · Chennai, India",
    "body": "Strong mentorship and structured BIM/field coordination make semiconductor fabs, battery gigafactories, and heavy EPC rewarding to deliver. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1779051065513
  },
  {
    "id": 21,
    "authorId": "seed-emp-tata-projects-21",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 4.5,
    "displayName": "Madhav Sharma · Sanand, India",
    "body": "Project managers back field teams on semiconductor fabs, battery gigafactories, and heavy EPC, keeping safety and schedule priorities aligned. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1767094505078
  },
  {
    "id": 22,
    "authorId": "seed-emp-tata-projects-22",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 5,
    "displayName": "Meera Shukla · Sanand, India",
    "body": "Strong mentorship and structured BIM/field coordination make semiconductor fabs, battery gigafactories, and heavy EPC rewarding to deliver. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1780556056543
  },
  {
    "id": 23,
    "authorId": "seed-emp-tata-projects-23",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 5,
    "displayName": "Rakesh Patil · Chennai, India",
    "body": "Strong mentorship and structured BIM/field coordination make semiconductor fabs, battery gigafactories, and heavy EPC rewarding to deliver. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1785566154634
  },
  {
    "id": 24,
    "authorId": "seed-emp-tata-projects-24",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 4.5,
    "displayName": "Sonia Galloway · Katowice, Poland",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1794579211337
  },
  {
    "id": 25,
    "authorId": "seed-emp-tata-projects-25",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 4.5,
    "displayName": "Leonardo Fowler · Seattle, USA",
    "body": "Project managers back field teams on semiconductor fabs, battery gigafactories, and heavy EPC, keeping safety and schedule priorities aligned. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1772322746543
  },
  {
    "id": 26,
    "authorId": "seed-emp-tata-projects-26",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 4,
    "displayName": "Brian Figueroa · Tokyo, Japan",
    "body": "Technical standards on semiconductor fabs, battery gigafactories, and heavy EPC are high, while cross-department approvals occasionally move slowly. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1776505216077
  },
  {
    "id": 27,
    "authorId": "seed-emp-tata-projects-27",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 5,
    "displayName": "Manuel Gonzales · New York, USA",
    "body": "Project managers back field teams on semiconductor fabs, battery gigafactories, and heavy EPC, keeping safety and schedule priorities aligned. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1773877559032
  },
  {
    "id": 28,
    "authorId": "seed-emp-tata-projects-28",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 4,
    "displayName": "Fiona Franco · Manchester, UK",
    "body": "Technical standards on semiconductor fabs, battery gigafactories, and heavy EPC are high, while cross-department approvals occasionally move slowly. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1784671800584
  },
  {
    "id": 29,
    "authorId": "seed-emp-tata-projects-29",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 4.5,
    "displayName": "Jake Berry · Madrid, Spain",
    "body": "Project managers back field teams on semiconductor fabs, battery gigafactories, and heavy EPC, keeping safety and schedule priorities aligned. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1781241299733
  },
  {
    "id": 30,
    "authorId": "seed-emp-tata-projects-30",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 4.5,
    "displayName": "Lucas Juarez · Barcelona, Spain",
    "body": "Working on semiconductor fabs, battery gigafactories, and heavy EPC gives engineers genuine ownership of technical decisions and site QA. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1774593101844
  },
  {
    "id": 31,
    "authorId": "seed-emp-tata-projects-31",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 4.5,
    "displayName": "Martin Holden · Seattle, USA",
    "body": "Strong mentorship and structured BIM/field coordination make semiconductor fabs, battery gigafactories, and heavy EPC rewarding to deliver. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1769575921522
  },
  {
    "id": 32,
    "authorId": "seed-emp-tata-projects-32",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 3,
    "displayName": "Blake Bishop · Paris, France",
    "body": "Strong engineering peers on site, though tight client deadlines sometimes compressed weekend rest. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1782163085347
  },
  {
    "id": 33,
    "authorId": "seed-emp-tata-projects-33",
    "kind": "employee",
    "subject": "tata-projects",
    "rating": 4,
    "displayName": "Gustavo Caldwell · Dallas, USA",
    "body": "Technical standards on semiconductor fabs, battery gigafactories, and heavy EPC are high, while cross-department approvals occasionally move slowly. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1760521043125
  },
  {
    "id": 34,
    "authorId": "seed-emp-clark-1",
    "kind": "employee",
    "subject": "clark",
    "rating": 5,
    "displayName": "Mihir Bajaj · Palghar, India",
    "body": "Strong mentorship and structured BIM/field coordination make structural concrete, steel erection, and clean-facility subcontracting rewarding to deliver. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1765025410770
  },
  {
    "id": 35,
    "authorId": "seed-emp-clark-2",
    "kind": "employee",
    "subject": "clark",
    "rating": 5,
    "displayName": "Beatriz Frost · Madrid, Spain",
    "body": "Project managers back field teams on structural concrete, steel erection, and clean-facility subcontracting, keeping safety and schedule priorities aligned. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1782716522466
  },
  {
    "id": 36,
    "authorId": "seed-emp-clark-3",
    "kind": "employee",
    "subject": "clark",
    "rating": 4.5,
    "displayName": "Claire Coleman · Katowice, Poland",
    "body": "Working on structural concrete, steel erection, and clean-facility subcontracting gives engineers genuine ownership of technical decisions and site QA. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1784559040797
  },
  {
    "id": 37,
    "authorId": "seed-emp-clark-4",
    "kind": "employee",
    "subject": "clark",
    "rating": 5,
    "displayName": "Javier Franklin · Manchester, UK",
    "body": "Project managers back field teams on structural concrete, steel erection, and clean-facility subcontracting, keeping safety and schedule priorities aligned. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1767338302284
  },
  {
    "id": 38,
    "authorId": "seed-emp-clark-5",
    "kind": "employee",
    "subject": "clark",
    "rating": 5,
    "displayName": "Tracey Dalton · Jubail, Saudi Arabia",
    "body": "Project managers back field teams on structural concrete, steel erection, and clean-facility subcontracting, keeping safety and schedule priorities aligned. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1771931473340
  },
  {
    "id": 39,
    "authorId": "seed-emp-clark-6",
    "kind": "employee",
    "subject": "clark",
    "rating": 5,
    "displayName": "Niels Baker · Maputo, Mozambique",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1791308965557
  },
  {
    "id": 40,
    "authorId": "seed-emp-clark-7",
    "kind": "employee",
    "subject": "clark",
    "rating": 4.5,
    "displayName": "Roland Burgess · Chicago, USA",
    "body": "Working on structural concrete, steel erection, and clean-facility subcontracting gives engineers genuine ownership of technical decisions and site QA. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1771116832944
  },
  {
    "id": 41,
    "authorId": "seed-emp-clark-8",
    "kind": "employee",
    "subject": "clark",
    "rating": 5,
    "displayName": "Abigail Huff · Tokyo, Japan",
    "body": "Strong mentorship and structured BIM/field coordination make structural concrete, steel erection, and clean-facility subcontracting rewarding to deliver. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1756906401497
  },
  {
    "id": 42,
    "authorId": "seed-emp-clark-9",
    "kind": "employee",
    "subject": "clark",
    "rating": 5,
    "displayName": "Linda Garza · Barcelona, Spain",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1773857063899
  },
  {
    "id": 43,
    "authorId": "seed-emp-clark-10",
    "kind": "employee",
    "subject": "clark",
    "rating": 5,
    "displayName": "Charles Hahn · New York, USA",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1791702257325
  },
  {
    "id": 44,
    "authorId": "seed-emp-clark-11",
    "kind": "employee",
    "subject": "clark",
    "rating": 4.5,
    "displayName": "Brianna Hodge · Lyon, France",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1780218718719
  },
  {
    "id": 45,
    "authorId": "seed-emp-clark-12",
    "kind": "employee",
    "subject": "clark",
    "rating": 5,
    "displayName": "Christopher Caldwell · Gliwice, Poland",
    "body": "Strong mentorship and structured BIM/field coordination make structural concrete, steel erection, and clean-facility subcontracting rewarding to deliver. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1772067976476
  },
  {
    "id": 46,
    "authorId": "seed-emp-clark-13",
    "kind": "employee",
    "subject": "clark",
    "rating": 5,
    "displayName": "Brianna Hurley · Seattle, USA",
    "body": "Strong mentorship and structured BIM/field coordination make structural concrete, steel erection, and clean-facility subcontracting rewarding to deliver. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1785381758984
  },
  {
    "id": 47,
    "authorId": "seed-emp-clark-14",
    "kind": "employee",
    "subject": "clark",
    "rating": 4,
    "displayName": "Neil Fuller · Osaka, Japan",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1761444283639
  },
  {
    "id": 48,
    "authorId": "seed-emp-clark-15",
    "kind": "employee",
    "subject": "clark",
    "rating": 4.5,
    "displayName": "Rami Estrada · Houston, USA",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1757357137756
  },
  {
    "id": 49,
    "authorId": "seed-emp-clark-16",
    "kind": "employee",
    "subject": "clark",
    "rating": 5,
    "displayName": "Emily Durham · Milan, Italy",
    "body": "Working on structural concrete, steel erection, and clean-facility subcontracting gives engineers genuine ownership of technical decisions and site QA. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1764889190610
  },
  {
    "id": 50,
    "authorId": "seed-emp-clark-17",
    "kind": "employee",
    "subject": "clark",
    "rating": 5,
    "displayName": "Stuart Grant · Katowice, Poland",
    "body": "Working on structural concrete, steel erection, and clean-facility subcontracting gives engineers genuine ownership of technical decisions and site QA. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1760545940205
  },
  {
    "id": 51,
    "authorId": "seed-emp-clark-18",
    "kind": "employee",
    "subject": "clark",
    "rating": 5,
    "displayName": "Jeremy Fuller · Denver, USA",
    "body": "Working on structural concrete, steel erection, and clean-facility subcontracting gives engineers genuine ownership of technical decisions and site QA. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1790462648933
  },
  {
    "id": 52,
    "authorId": "seed-emp-clark-19",
    "kind": "employee",
    "subject": "clark",
    "rating": 4.5,
    "displayName": "Kurt Holmes · Barcelona, Spain",
    "body": "Working on structural concrete, steel erection, and clean-facility subcontracting gives engineers genuine ownership of technical decisions and site QA. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1767873693815
  },
  {
    "id": 53,
    "authorId": "seed-emp-clark-20",
    "kind": "employee",
    "subject": "clark",
    "rating": 5,
    "displayName": "Samuel Hester · Rome, Italy",
    "body": "Project managers back field teams on structural concrete, steel erection, and clean-facility subcontracting, keeping safety and schedule priorities aligned. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1761986041152
  },
  {
    "id": 54,
    "authorId": "seed-emp-clark-21",
    "kind": "employee",
    "subject": "clark",
    "rating": 5,
    "displayName": "Ingrid Fry · Tokyo, Japan",
    "body": "Working on structural concrete, steel erection, and clean-facility subcontracting gives engineers genuine ownership of technical decisions and site QA. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1759313715259
  },
  {
    "id": 55,
    "authorId": "seed-emp-clark-22",
    "kind": "employee",
    "subject": "clark",
    "rating": 5,
    "displayName": "Andrew Gill · Milan, Italy",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1776167930314
  },
  {
    "id": 56,
    "authorId": "seed-emp-clark-23",
    "kind": "employee",
    "subject": "clark",
    "rating": 4.5,
    "displayName": "Enrique Jacobs · Port Arthur, USA",
    "body": "Project managers back field teams on structural concrete, steel erection, and clean-facility subcontracting, keeping safety and schedule priorities aligned. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1795105601648
  },
  {
    "id": 57,
    "authorId": "seed-emp-clark-24",
    "kind": "employee",
    "subject": "clark",
    "rating": 5,
    "displayName": "Daniela Fox · Sydney, Australia",
    "body": "Working on structural concrete, steel erection, and clean-facility subcontracting gives engineers genuine ownership of technical decisions and site QA. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1788018003103
  },
  {
    "id": 58,
    "authorId": "seed-emp-clark-25",
    "kind": "employee",
    "subject": "clark",
    "rating": 5,
    "displayName": "Craig Benson · Limassol, Cyprus",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1783344524246
  },
  {
    "id": 59,
    "authorId": "seed-emp-clark-26",
    "kind": "employee",
    "subject": "clark",
    "rating": 5,
    "displayName": "Maria Davidson · Milan, Italy",
    "body": "Strong mentorship and structured BIM/field coordination make structural concrete, steel erection, and clean-facility subcontracting rewarding to deliver. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1763648808902
  },
  {
    "id": 60,
    "authorId": "seed-emp-clark-27",
    "kind": "employee",
    "subject": "clark",
    "rating": 4.5,
    "displayName": "Jean Kroeger · London, UK",
    "body": "Strong mentorship and structured BIM/field coordination make structural concrete, steel erection, and clean-facility subcontracting rewarding to deliver. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1770997467201
  },
  {
    "id": 61,
    "authorId": "seed-emp-clark-28",
    "kind": "employee",
    "subject": "clark",
    "rating": 4,
    "displayName": "Harrison Burton · Rome, Italy",
    "body": "Technical standards on structural concrete, steel erection, and clean-facility subcontracting are high, while cross-department approvals occasionally move slowly. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1787706462783
  },
  {
    "id": 62,
    "authorId": "seed-emp-clark-29",
    "kind": "employee",
    "subject": "clark",
    "rating": 5,
    "displayName": "Sonia Huber · Osaka, Japan",
    "body": "Project managers back field teams on structural concrete, steel erection, and clean-facility subcontracting, keeping safety and schedule priorities aligned. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1774320709875
  },
  {
    "id": 63,
    "authorId": "seed-emp-ferrovial-1",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 5,
    "displayName": "Frederick Greer · Al Ruwais, UAE",
    "body": "Working on airport terminals, toll corridors, and global infrastructure concessions gives engineers genuine ownership of technical decisions and site QA. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1786099786820
  },
  {
    "id": 64,
    "authorId": "seed-emp-ferrovial-2",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 4.5,
    "displayName": "Julia Glenn · New York, USA",
    "body": "Strong mentorship and structured BIM/field coordination make airport terminals, toll corridors, and global infrastructure concessions rewarding to deliver. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1767485038249
  },
  {
    "id": 65,
    "authorId": "seed-emp-ferrovial-3",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 5,
    "displayName": "Lillian Hampton · Madrid, Spain",
    "body": "Strong mentorship and structured BIM/field coordination make airport terminals, toll corridors, and global infrastructure concessions rewarding to deliver. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1793780776622
  },
  {
    "id": 66,
    "authorId": "seed-emp-ferrovial-4",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 4.5,
    "displayName": "Diana Armstrong · Katowice, Poland",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1778466244784
  },
  {
    "id": 67,
    "authorId": "seed-emp-ferrovial-5",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 5,
    "displayName": "Scott Francis · Barcelona, Spain",
    "body": "Working on airport terminals, toll corridors, and global infrastructure concessions gives engineers genuine ownership of technical decisions and site QA. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1776339134565
  },
  {
    "id": 68,
    "authorId": "seed-emp-ferrovial-6",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 5,
    "displayName": "Rene Holbrook · Tokyo, Japan",
    "body": "Working on airport terminals, toll corridors, and global infrastructure concessions gives engineers genuine ownership of technical decisions and site QA. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1784378380779
  },
  {
    "id": 69,
    "authorId": "seed-emp-ferrovial-7",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 4,
    "displayName": "Jocelyn Jenkins · Rotterdam, Netherlands",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1763031130693
  },
  {
    "id": 70,
    "authorId": "seed-emp-ferrovial-8",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 4.5,
    "displayName": "Kristin Harper · Singapore",
    "body": "Strong mentorship and structured BIM/field coordination make airport terminals, toll corridors, and global infrastructure concessions rewarding to deliver. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1771181441190
  },
  {
    "id": 71,
    "authorId": "seed-emp-ferrovial-9",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 4,
    "displayName": "Joel Ferrari · Houston, USA",
    "body": "Good exposure to large-scale airport terminals, toll corridors, and global infrastructure concessions, though peak shutdown or handover weeks can stretch hours. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1765082320956
  },
  {
    "id": 72,
    "authorId": "seed-emp-ferrovial-10",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 4.5,
    "displayName": "Seth Hunt · Gliwice, Poland",
    "body": "Working on airport terminals, toll corridors, and global infrastructure concessions gives engineers genuine ownership of technical decisions and site QA. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1789486849748
  },
  {
    "id": 73,
    "authorId": "seed-emp-ferrovial-11",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 5,
    "displayName": "Helen Flynn · Atlanta, USA",
    "body": "Project managers back field teams on airport terminals, toll corridors, and global infrastructure concessions, keeping safety and schedule priorities aligned. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1756974335282
  },
  {
    "id": 74,
    "authorId": "seed-emp-ferrovial-12",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 4,
    "displayName": "Harry Colon · Abu Dhabi, UAE",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1790515670202
  },
  {
    "id": 75,
    "authorId": "seed-emp-ferrovial-13",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 5,
    "displayName": "Francis Griffin · Louisville, USA",
    "body": "Working on airport terminals, toll corridors, and global infrastructure concessions gives engineers genuine ownership of technical decisions and site QA. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1784098160395
  },
  {
    "id": 76,
    "authorId": "seed-emp-ferrovial-14",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 4.5,
    "displayName": "Howard Barrett · Melbourne, Australia",
    "body": "Working on airport terminals, toll corridors, and global infrastructure concessions gives engineers genuine ownership of technical decisions and site QA. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1783517371515
  },
  {
    "id": 77,
    "authorId": "seed-emp-ferrovial-15",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 5,
    "displayName": "Sandra Collins · Osaka, Japan",
    "body": "Project managers back field teams on airport terminals, toll corridors, and global infrastructure concessions, keeping safety and schedule priorities aligned. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1767422403459
  },
  {
    "id": 78,
    "authorId": "seed-emp-ferrovial-16",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 4.5,
    "displayName": "Alejandro Chandler · Gliwice, Poland",
    "body": "Working on airport terminals, toll corridors, and global infrastructure concessions gives engineers genuine ownership of technical decisions and site QA. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1763353797039
  },
  {
    "id": 79,
    "authorId": "seed-emp-ferrovial-17",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 5,
    "displayName": "Declan Drake · Al Ruwais, UAE",
    "body": "Working on airport terminals, toll corridors, and global infrastructure concessions gives engineers genuine ownership of technical decisions and site QA. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1795773863435
  },
  {
    "id": 80,
    "authorId": "seed-emp-ferrovial-18",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 4.5,
    "displayName": "Shawn Davenport · Tokyo, Japan",
    "body": "Strong mentorship and structured BIM/field coordination make airport terminals, toll corridors, and global infrastructure concessions rewarding to deliver. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1760425821060
  },
  {
    "id": 81,
    "authorId": "seed-emp-ferrovial-19",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 4,
    "displayName": "Michael Albrecht · Milan, Italy",
    "body": "Good exposure to large-scale airport terminals, toll corridors, and global infrastructure concessions, though peak shutdown or handover weeks can stretch hours. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1770624258436
  },
  {
    "id": 82,
    "authorId": "seed-emp-ferrovial-20",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 5,
    "displayName": "Robin Garrison · Limassol, Cyprus",
    "body": "Working on airport terminals, toll corridors, and global infrastructure concessions gives engineers genuine ownership of technical decisions and site QA. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1791630197194
  },
  {
    "id": 83,
    "authorId": "seed-emp-ferrovial-21",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 4.5,
    "displayName": "Brittany Cameron · Barcelona, Spain",
    "body": "Strong mentorship and structured BIM/field coordination make airport terminals, toll corridors, and global infrastructure concessions rewarding to deliver. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1777906899746
  },
  {
    "id": 84,
    "authorId": "seed-emp-ferrovial-22",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 4,
    "displayName": "Seth Guerrero · Warsaw, Poland",
    "body": "Technical standards on airport terminals, toll corridors, and global infrastructure concessions are high, while cross-department approvals occasionally move slowly. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1780221260855
  },
  {
    "id": 85,
    "authorId": "seed-emp-ferrovial-23",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 4,
    "displayName": "Howard Carr · Seattle, USA",
    "body": "Good exposure to large-scale airport terminals, toll corridors, and global infrastructure concessions, though peak shutdown or handover weeks can stretch hours. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1760454980626
  },
  {
    "id": 86,
    "authorId": "seed-emp-ferrovial-24",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 5,
    "displayName": "Hugh Guerrero · Maputo, Mozambique",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1759405232341
  },
  {
    "id": 87,
    "authorId": "seed-emp-ferrovial-25",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 4.5,
    "displayName": "Ingrid Fox · Dammam, Saudi Arabia",
    "body": "Strong mentorship and structured BIM/field coordination make airport terminals, toll corridors, and global infrastructure concessions rewarding to deliver. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1789062727375
  },
  {
    "id": 88,
    "authorId": "seed-emp-ferrovial-26",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 5,
    "displayName": "Isabella Clark · London, UK",
    "body": "Working on airport terminals, toll corridors, and global infrastructure concessions gives engineers genuine ownership of technical decisions and site QA. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1778568108367
  },
  {
    "id": 89,
    "authorId": "seed-emp-ferrovial-27",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 5,
    "displayName": "Daniel Cook · Sydney, Australia",
    "body": "Project managers back field teams on airport terminals, toll corridors, and global infrastructure concessions, keeping safety and schedule priorities aligned. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1757634849410
  },
  {
    "id": 90,
    "authorId": "seed-emp-ferrovial-28",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 5,
    "displayName": "Maya Joseph · London, UK",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1792011334137
  },
  {
    "id": 91,
    "authorId": "seed-emp-ferrovial-29",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 3.5,
    "displayName": "Grace Cortez · Limassol, Cyprus",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1762525311246
  },
  {
    "id": 92,
    "authorId": "seed-emp-ferrovial-30",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 4,
    "displayName": "Daniel Blair · Amsterdam, Netherlands",
    "body": "Technical standards on airport terminals, toll corridors, and global infrastructure concessions are high, while cross-department approvals occasionally move slowly. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1773852384861
  },
  {
    "id": 93,
    "authorId": "seed-emp-ferrovial-31",
    "kind": "employee",
    "subject": "ferrovial",
    "rating": 4.5,
    "displayName": "Ricardo Almeida · Al Ruwais, UAE",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1781596044923
  },
  {
    "id": 94,
    "authorId": "seed-emp-fluor-1",
    "kind": "employee",
    "subject": "fluor",
    "rating": 4,
    "displayName": "Rafael Clarke · New York, USA",
    "body": "Technical standards on process engineering, life sciences, and modular data center delivery are high, while cross-department approvals occasionally move slowly. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1794114618465
  },
  {
    "id": 95,
    "authorId": "seed-emp-fluor-2",
    "kind": "employee",
    "subject": "fluor",
    "rating": 5,
    "displayName": "Naveen Wagh · Hyderabad, India",
    "body": "Working on process engineering, life sciences, and modular data center delivery gives engineers genuine ownership of technical decisions and site QA. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1761090419921
  },
  {
    "id": 96,
    "authorId": "seed-emp-fluor-3",
    "kind": "employee",
    "subject": "fluor",
    "rating": 4.5,
    "displayName": "Sonia Kerr · Port Arthur, USA",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1791248856875
  },
  {
    "id": 97,
    "authorId": "seed-emp-fluor-4",
    "kind": "employee",
    "subject": "fluor",
    "rating": 5,
    "displayName": "Ingrid Figueroa · New York, USA",
    "body": "Working on process engineering, life sciences, and modular data center delivery gives engineers genuine ownership of technical decisions and site QA. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1788029847766
  },
  {
    "id": 98,
    "authorId": "seed-emp-fluor-5",
    "kind": "employee",
    "subject": "fluor",
    "rating": 5,
    "displayName": "Astrid Hicks · Dubai, UAE",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1779802750212
  },
  {
    "id": 99,
    "authorId": "seed-emp-fluor-6",
    "kind": "employee",
    "subject": "fluor",
    "rating": 4.5,
    "displayName": "Miles Krause · Chicago, USA",
    "body": "Working on process engineering, life sciences, and modular data center delivery gives engineers genuine ownership of technical decisions and site QA. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1778859258629
  },
  {
    "id": 100,
    "authorId": "seed-emp-fluor-7",
    "kind": "employee",
    "subject": "fluor",
    "rating": 4.5,
    "displayName": "Angela Carpenter · Barcelona, Spain",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1765640395833
  },
  {
    "id": 101,
    "authorId": "seed-emp-fluor-8",
    "kind": "employee",
    "subject": "fluor",
    "rating": 4.5,
    "displayName": "Leslie Dennis · Washington, USA",
    "body": "Project managers back field teams on process engineering, life sciences, and modular data center delivery, keeping safety and schedule priorities aligned. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1768740853489
  },
  {
    "id": 102,
    "authorId": "seed-emp-fluor-9",
    "kind": "employee",
    "subject": "fluor",
    "rating": 4.5,
    "displayName": "Maurice House · Gliwice, Poland",
    "body": "Project managers back field teams on process engineering, life sciences, and modular data center delivery, keeping safety and schedule priorities aligned. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1789195619017
  },
  {
    "id": 103,
    "authorId": "seed-emp-fluor-10",
    "kind": "employee",
    "subject": "fluor",
    "rating": 4.5,
    "displayName": "Colin Costa · Limassol, Cyprus",
    "body": "Project managers back field teams on process engineering, life sciences, and modular data center delivery, keeping safety and schedule priorities aligned. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1791497888633
  },
  {
    "id": 104,
    "authorId": "seed-emp-fluor-11",
    "kind": "employee",
    "subject": "fluor",
    "rating": 5,
    "displayName": "Ruben Bender · Houston, USA",
    "body": "Strong mentorship and structured BIM/field coordination make process engineering, life sciences, and modular data center delivery rewarding to deliver. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1792678954195
  },
  {
    "id": 105,
    "authorId": "seed-emp-fluor-12",
    "kind": "employee",
    "subject": "fluor",
    "rating": 4,
    "displayName": "Sharon Cole · Dallas, USA",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1794886095919
  },
  {
    "id": 106,
    "authorId": "seed-emp-fluor-13",
    "kind": "employee",
    "subject": "fluor",
    "rating": 5,
    "displayName": "Gabriel Hensley · Port Arthur, USA",
    "body": "Project managers back field teams on process engineering, life sciences, and modular data center delivery, keeping safety and schedule priorities aligned. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1795120635312
  },
  {
    "id": 107,
    "authorId": "seed-emp-fluor-14",
    "kind": "employee",
    "subject": "fluor",
    "rating": 5,
    "displayName": "Albert Conti · Atlanta, USA",
    "body": "Strong mentorship and structured BIM/field coordination make process engineering, life sciences, and modular data center delivery rewarding to deliver. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1787933246837
  },
  {
    "id": 108,
    "authorId": "seed-emp-fluor-15",
    "kind": "employee",
    "subject": "fluor",
    "rating": 5,
    "displayName": "Ivan Chapman · Abu Dhabi, UAE",
    "body": "Strong mentorship and structured BIM/field coordination make process engineering, life sciences, and modular data center delivery rewarding to deliver. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1792432590089
  },
  {
    "id": 109,
    "authorId": "seed-emp-fluor-16",
    "kind": "employee",
    "subject": "fluor",
    "rating": 5,
    "displayName": "Paul Ball · Tokyo, Japan",
    "body": "Project managers back field teams on process engineering, life sciences, and modular data center delivery, keeping safety and schedule priorities aligned. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1772962924126
  },
  {
    "id": 110,
    "authorId": "seed-emp-fluor-17",
    "kind": "employee",
    "subject": "fluor",
    "rating": 4.5,
    "displayName": "Dylan Dyer · Manchester, UK",
    "body": "Project managers back field teams on process engineering, life sciences, and modular data center delivery, keeping safety and schedule priorities aligned. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1786580048552
  },
  {
    "id": 111,
    "authorId": "seed-emp-fluor-18",
    "kind": "employee",
    "subject": "fluor",
    "rating": 4.5,
    "displayName": "Garrett Clarke · Paris, France",
    "body": "Project managers back field teams on process engineering, life sciences, and modular data center delivery, keeping safety and schedule priorities aligned. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1784232622098
  },
  {
    "id": 112,
    "authorId": "seed-emp-fluor-19",
    "kind": "employee",
    "subject": "fluor",
    "rating": 5,
    "displayName": "Kimberly Buckley · Madrid, Spain",
    "body": "Strong mentorship and structured BIM/field coordination make process engineering, life sciences, and modular data center delivery rewarding to deliver. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1782152432772
  },
  {
    "id": 113,
    "authorId": "seed-emp-fluor-20",
    "kind": "employee",
    "subject": "fluor",
    "rating": 4.5,
    "displayName": "Timothy Cunningham · Sydney, Australia",
    "body": "Project managers back field teams on process engineering, life sciences, and modular data center delivery, keeping safety and schedule priorities aligned. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1785200998287
  },
  {
    "id": 114,
    "authorId": "seed-emp-fluor-21",
    "kind": "employee",
    "subject": "fluor",
    "rating": 4.5,
    "displayName": "Russell Bryant · Seoul, South Korea",
    "body": "Strong mentorship and structured BIM/field coordination make process engineering, life sciences, and modular data center delivery rewarding to deliver. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1771580806490
  },
  {
    "id": 115,
    "authorId": "seed-emp-fluor-22",
    "kind": "employee",
    "subject": "fluor",
    "rating": 5,
    "displayName": "Patricia Harmon · Tokyo, Japan",
    "body": "Working on process engineering, life sciences, and modular data center delivery gives engineers genuine ownership of technical decisions and site QA. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1790237510885
  },
  {
    "id": 116,
    "authorId": "seed-emp-fluor-23",
    "kind": "employee",
    "subject": "fluor",
    "rating": 4.5,
    "displayName": "Martin Graham · Al Ruwais, UAE",
    "body": "Project managers back field teams on process engineering, life sciences, and modular data center delivery, keeping safety and schedule priorities aligned. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1792542240410
  },
  {
    "id": 117,
    "authorId": "seed-emp-fluor-24",
    "kind": "employee",
    "subject": "fluor",
    "rating": 4.5,
    "displayName": "Francisco Estes · Limassol, Cyprus",
    "body": "Project managers back field teams on process engineering, life sciences, and modular data center delivery, keeping safety and schedule priorities aligned. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1795896105315
  },
  {
    "id": 118,
    "authorId": "seed-emp-fluor-25",
    "kind": "employee",
    "subject": "fluor",
    "rating": 5,
    "displayName": "Patricia Blanco · Chicago, USA",
    "body": "Working on process engineering, life sciences, and modular data center delivery gives engineers genuine ownership of technical decisions and site QA. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1791931244324
  },
  {
    "id": 119,
    "authorId": "seed-emp-kajima-1",
    "kind": "employee",
    "subject": "kajima",
    "rating": 4.5,
    "displayName": "Kunal Mukherjee · Navi Mumbai, India",
    "body": "Working on industrial manufacturing plants, logistics hubs, and high-spec buildings gives engineers genuine ownership of technical decisions and site QA. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1791379845185
  },
  {
    "id": 120,
    "authorId": "seed-emp-kajima-2",
    "kind": "employee",
    "subject": "kajima",
    "rating": 5,
    "displayName": "Vivek Mukherjee · Gurugram, India",
    "body": "Strong mentorship and structured BIM/field coordination make industrial manufacturing plants, logistics hubs, and high-spec buildings rewarding to deliver. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1765971367138
  },
  {
    "id": 121,
    "authorId": "seed-emp-kajima-3",
    "kind": "employee",
    "subject": "kajima",
    "rating": 4.5,
    "displayName": "Dean Gould · Abu Dhabi, UAE",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1791801273903
  },
  {
    "id": 122,
    "authorId": "seed-emp-kajima-4",
    "kind": "employee",
    "subject": "kajima",
    "rating": 4,
    "displayName": "Brenda Glass · Katowice, Poland",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1788992697507
  },
  {
    "id": 123,
    "authorId": "seed-emp-kajima-5",
    "kind": "employee",
    "subject": "kajima",
    "rating": 4,
    "displayName": "Trevor Heath · Lyon, France",
    "body": "Good exposure to large-scale industrial manufacturing plants, logistics hubs, and high-spec buildings, though peak shutdown or handover weeks can stretch hours. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1774882548487
  },
  {
    "id": 124,
    "authorId": "seed-emp-kajima-6",
    "kind": "employee",
    "subject": "kajima",
    "rating": 4.5,
    "displayName": "Albert Hopkins · Amsterdam, Netherlands",
    "body": "Working on industrial manufacturing plants, logistics hubs, and high-spec buildings gives engineers genuine ownership of technical decisions and site QA. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1761630829580
  },
  {
    "id": 125,
    "authorId": "seed-emp-kajima-7",
    "kind": "employee",
    "subject": "kajima",
    "rating": 5,
    "displayName": "Ross Edwards · Warsaw, Poland",
    "body": "Strong mentorship and structured BIM/field coordination make industrial manufacturing plants, logistics hubs, and high-spec buildings rewarding to deliver. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1768390298737
  },
  {
    "id": 126,
    "authorId": "seed-emp-kajima-8",
    "kind": "employee",
    "subject": "kajima",
    "rating": 4,
    "displayName": "Gabriela Gregory · Chicago, USA",
    "body": "Good exposure to large-scale industrial manufacturing plants, logistics hubs, and high-spec buildings, though peak shutdown or handover weeks can stretch hours. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1794742657398
  },
  {
    "id": 127,
    "authorId": "seed-emp-kajima-9",
    "kind": "employee",
    "subject": "kajima",
    "rating": 5,
    "displayName": "Ruben Hutchinson · Maputo, Mozambique",
    "body": "Working on industrial manufacturing plants, logistics hubs, and high-spec buildings gives engineers genuine ownership of technical decisions and site QA. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1774095112339
  },
  {
    "id": 128,
    "authorId": "seed-emp-kajima-10",
    "kind": "employee",
    "subject": "kajima",
    "rating": 4,
    "displayName": "Warren Butler · Denver, USA",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1757191920986
  },
  {
    "id": 129,
    "authorId": "seed-emp-kajima-11",
    "kind": "employee",
    "subject": "kajima",
    "rating": 4.5,
    "displayName": "Joshua Jordan · Limassol, Cyprus",
    "body": "Strong mentorship and structured BIM/field coordination make industrial manufacturing plants, logistics hubs, and high-spec buildings rewarding to deliver. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1796310026589
  },
  {
    "id": 130,
    "authorId": "seed-emp-kajima-12",
    "kind": "employee",
    "subject": "kajima",
    "rating": 5,
    "displayName": "Sophie Decker · Dammam, Saudi Arabia",
    "body": "Strong mentorship and structured BIM/field coordination make industrial manufacturing plants, logistics hubs, and high-spec buildings rewarding to deliver. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1792674797579
  },
  {
    "id": 131,
    "authorId": "seed-emp-kajima-13",
    "kind": "employee",
    "subject": "kajima",
    "rating": 5,
    "displayName": "Eugene Hawkins · Tokyo, Japan",
    "body": "Strong mentorship and structured BIM/field coordination make industrial manufacturing plants, logistics hubs, and high-spec buildings rewarding to deliver. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1778171483879
  },
  {
    "id": 132,
    "authorId": "seed-emp-kajima-14",
    "kind": "employee",
    "subject": "kajima",
    "rating": 4.5,
    "displayName": "Owen Fox · Lyon, France",
    "body": "Project managers back field teams on industrial manufacturing plants, logistics hubs, and high-spec buildings, keeping safety and schedule priorities aligned. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1780920695279
  },
  {
    "id": 133,
    "authorId": "seed-emp-kajima-15",
    "kind": "employee",
    "subject": "kajima",
    "rating": 4.5,
    "displayName": "Francis Brooks · Denver, USA",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1789463243835
  },
  {
    "id": 134,
    "authorId": "seed-emp-kajima-16",
    "kind": "employee",
    "subject": "kajima",
    "rating": 4,
    "displayName": "Kelly Horne · Dallas, USA",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1757866472210
  },
  {
    "id": 135,
    "authorId": "seed-emp-kajima-17",
    "kind": "employee",
    "subject": "kajima",
    "rating": 5,
    "displayName": "Deborah Huff · Seoul, South Korea",
    "body": "Working on industrial manufacturing plants, logistics hubs, and high-spec buildings gives engineers genuine ownership of technical decisions and site QA. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1758548124708
  },
  {
    "id": 136,
    "authorId": "seed-emp-kajima-18",
    "kind": "employee",
    "subject": "kajima",
    "rating": 4,
    "displayName": "Johan Curtis · Melbourne, Australia",
    "body": "Good exposure to large-scale industrial manufacturing plants, logistics hubs, and high-spec buildings, though peak shutdown or handover weeks can stretch hours. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1792527598979
  },
  {
    "id": 137,
    "authorId": "seed-emp-kajima-19",
    "kind": "employee",
    "subject": "kajima",
    "rating": 4.5,
    "displayName": "Yusuf Johnston · Warsaw, Poland",
    "body": "Strong mentorship and structured BIM/field coordination make industrial manufacturing plants, logistics hubs, and high-spec buildings rewarding to deliver. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1773947540337
  },
  {
    "id": 138,
    "authorId": "seed-emp-kajima-20",
    "kind": "employee",
    "subject": "kajima",
    "rating": 4.5,
    "displayName": "Megan Green · Louisville, USA",
    "body": "Strong mentorship and structured BIM/field coordination make industrial manufacturing plants, logistics hubs, and high-spec buildings rewarding to deliver. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1767038124069
  },
  {
    "id": 139,
    "authorId": "seed-emp-kajima-21",
    "kind": "employee",
    "subject": "kajima",
    "rating": 4,
    "displayName": "Rafael Hull · London, UK",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1760693119262
  },
  {
    "id": 140,
    "authorId": "seed-emp-kajima-22",
    "kind": "employee",
    "subject": "kajima",
    "rating": 4.5,
    "displayName": "Ingrid Duarte · Seattle, USA",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1787373913949
  },
  {
    "id": 141,
    "authorId": "seed-emp-kajima-23",
    "kind": "employee",
    "subject": "kajima",
    "rating": 5,
    "displayName": "Vanessa Hyde · Madrid, Spain",
    "body": "Project managers back field teams on industrial manufacturing plants, logistics hubs, and high-spec buildings, keeping safety and schedule priorities aligned. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1775350439682
  },
  {
    "id": 142,
    "authorId": "seed-emp-kajima-24",
    "kind": "employee",
    "subject": "kajima",
    "rating": 4.5,
    "displayName": "Blake Gallagher · Melbourne, Australia",
    "body": "Working on industrial manufacturing plants, logistics hubs, and high-spec buildings gives engineers genuine ownership of technical decisions and site QA. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1789663706731
  },
  {
    "id": 143,
    "authorId": "seed-emp-kajima-25",
    "kind": "employee",
    "subject": "kajima",
    "rating": 5,
    "displayName": "Bethany Chen · Louisville, USA",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1770991563066
  },
  {
    "id": 144,
    "authorId": "seed-emp-kajima-26",
    "kind": "employee",
    "subject": "kajima",
    "rating": 4,
    "displayName": "Nadia Gregory · Seoul, South Korea",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1782805521304
  },
  {
    "id": 145,
    "authorId": "seed-emp-kajima-27",
    "kind": "employee",
    "subject": "kajima",
    "rating": 4.5,
    "displayName": "Rafael Day · Atlanta, USA",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1757660061548
  },
  {
    "id": 146,
    "authorId": "seed-emp-kajima-28",
    "kind": "employee",
    "subject": "kajima",
    "rating": 2.5,
    "displayName": "Patrick Kidd · Madrid, Spain",
    "body": "Valuable experience in industrial manufacturing plants, logistics hubs, and high-spec buildings, but shift handovers and resource planning needed tighter balance. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1786781064380
  },
  {
    "id": 147,
    "authorId": "seed-emp-acciona-1",
    "kind": "employee",
    "subject": "acciona",
    "rating": 4,
    "displayName": "Julian Hill · Melbourne, Australia",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1775980425929
  },
  {
    "id": 148,
    "authorId": "seed-emp-acciona-2",
    "kind": "employee",
    "subject": "acciona",
    "rating": 4.5,
    "displayName": "Regina Davis · Jubail, Saudi Arabia",
    "body": "Project managers back field teams on 500 kV transmission grids, renewable energy, and civil infrastructure, keeping safety and schedule priorities aligned. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1780584693900
  },
  {
    "id": 149,
    "authorId": "seed-emp-acciona-3",
    "kind": "employee",
    "subject": "acciona",
    "rating": 5,
    "displayName": "Timothy Garza · Dubai, UAE",
    "body": "Strong mentorship and structured BIM/field coordination make 500 kV transmission grids, renewable energy, and civil infrastructure rewarding to deliver. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1795064951694
  },
  {
    "id": 150,
    "authorId": "seed-emp-acciona-4",
    "kind": "employee",
    "subject": "acciona",
    "rating": 5,
    "displayName": "Guillermo Estrada · Dallas, USA",
    "body": "Strong mentorship and structured BIM/field coordination make 500 kV transmission grids, renewable energy, and civil infrastructure rewarding to deliver. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1788421607986
  },
  {
    "id": 151,
    "authorId": "seed-emp-acciona-5",
    "kind": "employee",
    "subject": "acciona",
    "rating": 5,
    "displayName": "Laura Duncan · Melbourne, Australia",
    "body": "Project managers back field teams on 500 kV transmission grids, renewable energy, and civil infrastructure, keeping safety and schedule priorities aligned. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1763145361463
  },
  {
    "id": 152,
    "authorId": "seed-emp-acciona-6",
    "kind": "employee",
    "subject": "acciona",
    "rating": 4,
    "displayName": "Samantha Arnold · Abu Dhabi, UAE",
    "body": "Technical standards on 500 kV transmission grids, renewable energy, and civil infrastructure are high, while cross-department approvals occasionally move slowly. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1794967978899
  },
  {
    "id": 153,
    "authorId": "seed-emp-acciona-7",
    "kind": "employee",
    "subject": "acciona",
    "rating": 5,
    "displayName": "Hugh Hamilton · London, UK",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1791979320985
  },
  {
    "id": 154,
    "authorId": "seed-emp-acciona-8",
    "kind": "employee",
    "subject": "acciona",
    "rating": 5,
    "displayName": "Joan Hudson · Seoul, South Korea",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1777651221417
  },
  {
    "id": 155,
    "authorId": "seed-emp-acciona-9",
    "kind": "employee",
    "subject": "acciona",
    "rating": 4.5,
    "displayName": "Jaime Camacho · Dubai, UAE",
    "body": "Strong mentorship and structured BIM/field coordination make 500 kV transmission grids, renewable energy, and civil infrastructure rewarding to deliver. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1779453100389
  },
  {
    "id": 156,
    "authorId": "seed-emp-acciona-10",
    "kind": "employee",
    "subject": "acciona",
    "rating": 4.5,
    "displayName": "Ross Gillespie · Limassol, Cyprus",
    "body": "Strong mentorship and structured BIM/field coordination make 500 kV transmission grids, renewable energy, and civil infrastructure rewarding to deliver. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1776411400127
  },
  {
    "id": 157,
    "authorId": "seed-emp-acciona-11",
    "kind": "employee",
    "subject": "acciona",
    "rating": 4.5,
    "displayName": "Aaron Burton · London, UK",
    "body": "Strong mentorship and structured BIM/field coordination make 500 kV transmission grids, renewable energy, and civil infrastructure rewarding to deliver. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1768848733444
  },
  {
    "id": 158,
    "authorId": "seed-emp-acciona-12",
    "kind": "employee",
    "subject": "acciona",
    "rating": 5,
    "displayName": "Nicole Dickson · Abu Dhabi, UAE",
    "body": "Project managers back field teams on 500 kV transmission grids, renewable energy, and civil infrastructure, keeping safety and schedule priorities aligned. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1795528445152
  },
  {
    "id": 159,
    "authorId": "seed-emp-acciona-13",
    "kind": "employee",
    "subject": "acciona",
    "rating": 5,
    "displayName": "Amber Heath · Milan, Italy",
    "body": "Project managers back field teams on 500 kV transmission grids, renewable energy, and civil infrastructure, keeping safety and schedule priorities aligned. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1791354674262
  },
  {
    "id": 160,
    "authorId": "seed-emp-acciona-14",
    "kind": "employee",
    "subject": "acciona",
    "rating": 5,
    "displayName": "Norma Decker · Washington, USA",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1778435657513
  },
  {
    "id": 161,
    "authorId": "seed-emp-acciona-15",
    "kind": "employee",
    "subject": "acciona",
    "rating": 4.5,
    "displayName": "Warren Bradley · Al Ruwais, UAE",
    "body": "Strong mentorship and structured BIM/field coordination make 500 kV transmission grids, renewable energy, and civil infrastructure rewarding to deliver. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1775902012909
  },
  {
    "id": 162,
    "authorId": "seed-emp-acciona-16",
    "kind": "employee",
    "subject": "acciona",
    "rating": 5,
    "displayName": "Jaime Cole · Houston, USA",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1758590652056
  },
  {
    "id": 163,
    "authorId": "seed-emp-acciona-17",
    "kind": "employee",
    "subject": "acciona",
    "rating": 5,
    "displayName": "Omar Bush · Houston, USA",
    "body": "Working on 500 kV transmission grids, renewable energy, and civil infrastructure gives engineers genuine ownership of technical decisions and site QA. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1759385889441
  },
  {
    "id": 164,
    "authorId": "seed-emp-acciona-18",
    "kind": "employee",
    "subject": "acciona",
    "rating": 5,
    "displayName": "Lillian Conway · Seoul, South Korea",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1759859856990
  },
  {
    "id": 165,
    "authorId": "seed-emp-acciona-19",
    "kind": "employee",
    "subject": "acciona",
    "rating": 4,
    "displayName": "Walter Greer · Abu Dhabi, UAE",
    "body": "Good exposure to large-scale 500 kV transmission grids, renewable energy, and civil infrastructure, though peak shutdown or handover weeks can stretch hours. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1793283675576
  },
  {
    "id": 166,
    "authorId": "seed-emp-acciona-20",
    "kind": "employee",
    "subject": "acciona",
    "rating": 4,
    "displayName": "Wesley Herman · Lyon, France",
    "body": "Technical standards on 500 kV transmission grids, renewable energy, and civil infrastructure are high, while cross-department approvals occasionally move slowly. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1759155496975
  },
  {
    "id": 167,
    "authorId": "seed-emp-acciona-21",
    "kind": "employee",
    "subject": "acciona",
    "rating": 4.5,
    "displayName": "Spencer Gould · Seoul, South Korea",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1791733078315
  },
  {
    "id": 168,
    "authorId": "seed-emp-acciona-22",
    "kind": "employee",
    "subject": "acciona",
    "rating": 5,
    "displayName": "Roman Burgess · Rotterdam, Netherlands",
    "body": "Working on 500 kV transmission grids, renewable energy, and civil infrastructure gives engineers genuine ownership of technical decisions and site QA. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1788318439938
  },
  {
    "id": 169,
    "authorId": "seed-emp-acciona-23",
    "kind": "employee",
    "subject": "acciona",
    "rating": 4.5,
    "displayName": "Kenneth Garner · Dubai, UAE",
    "body": "Working on 500 kV transmission grids, renewable energy, and civil infrastructure gives engineers genuine ownership of technical decisions and site QA. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1757364043169
  },
  {
    "id": 170,
    "authorId": "seed-emp-acciona-24",
    "kind": "employee",
    "subject": "acciona",
    "rating": 3.5,
    "displayName": "Regina Kirby · Sydney, Australia",
    "body": "Technical standards on 500 kV transmission grids, renewable energy, and civil infrastructure are high, while cross-department approvals occasionally move slowly. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1758828030248
  },
  {
    "id": 171,
    "authorId": "seed-emp-acciona-25",
    "kind": "employee",
    "subject": "acciona",
    "rating": 4.5,
    "displayName": "Tomas Holbrook · Limassol, Cyprus",
    "body": "Project managers back field teams on 500 kV transmission grids, renewable energy, and civil infrastructure, keeping safety and schedule priorities aligned. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1759541025594
  },
  {
    "id": 172,
    "authorId": "seed-emp-acciona-26",
    "kind": "employee",
    "subject": "acciona",
    "rating": 4.5,
    "displayName": "Juan Gomez · Al Ruwais, UAE",
    "body": "Strong mentorship and structured BIM/field coordination make 500 kV transmission grids, renewable energy, and civil infrastructure rewarding to deliver. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1774966547788
  },
  {
    "id": 173,
    "authorId": "seed-emp-tecnicas-reunidas-1",
    "kind": "employee",
    "subject": "tecnicas-reunidas",
    "rating": 4,
    "displayName": "Ravi Iyer · Hyderabad, India",
    "body": "Technical standards on petrochemical complexes, low-carbon methanol, and refining EPC are high, while cross-department approvals occasionally move slowly. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1759119645587
  },
  {
    "id": 174,
    "authorId": "seed-emp-tecnicas-reunidas-2",
    "kind": "employee",
    "subject": "tecnicas-reunidas",
    "rating": 4.5,
    "displayName": "Tarun Yadav · Gandhinagar, India",
    "body": "Strong mentorship and structured BIM/field coordination make petrochemical complexes, low-carbon methanol, and refining EPC rewarding to deliver. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1787207363926
  },
  {
    "id": 175,
    "authorId": "seed-emp-tecnicas-reunidas-3",
    "kind": "employee",
    "subject": "tecnicas-reunidas",
    "rating": 5,
    "displayName": "Susan Gonzales · Houston, USA",
    "body": "Strong mentorship and structured BIM/field coordination make petrochemical complexes, low-carbon methanol, and refining EPC rewarding to deliver. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1757051624107
  },
  {
    "id": 176,
    "authorId": "seed-emp-tecnicas-reunidas-4",
    "kind": "employee",
    "subject": "tecnicas-reunidas",
    "rating": 5,
    "displayName": "Alex Camacho · Abu Dhabi, UAE",
    "body": "Project managers back field teams on petrochemical complexes, low-carbon methanol, and refining EPC, keeping safety and schedule priorities aligned. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1794966245594
  },
  {
    "id": 177,
    "authorId": "seed-emp-tecnicas-reunidas-5",
    "kind": "employee",
    "subject": "tecnicas-reunidas",
    "rating": 4,
    "displayName": "Deborah Cameron · Lyon, France",
    "body": "Technical standards on petrochemical complexes, low-carbon methanol, and refining EPC are high, while cross-department approvals occasionally move slowly. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1777862167454
  },
  {
    "id": 178,
    "authorId": "seed-emp-tecnicas-reunidas-6",
    "kind": "employee",
    "subject": "tecnicas-reunidas",
    "rating": 4.5,
    "displayName": "Kirsten Hurst · Rotterdam, Netherlands",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1780080798660
  },
  {
    "id": 179,
    "authorId": "seed-emp-tecnicas-reunidas-7",
    "kind": "employee",
    "subject": "tecnicas-reunidas",
    "rating": 4,
    "displayName": "Nancy Campbell · Gliwice, Poland",
    "body": "Technical standards on petrochemical complexes, low-carbon methanol, and refining EPC are high, while cross-department approvals occasionally move slowly. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1792613461062
  },
  {
    "id": 180,
    "authorId": "seed-emp-tecnicas-reunidas-8",
    "kind": "employee",
    "subject": "tecnicas-reunidas",
    "rating": 5,
    "displayName": "Madison Armstrong · Sydney, Australia",
    "body": "Strong mentorship and structured BIM/field coordination make petrochemical complexes, low-carbon methanol, and refining EPC rewarding to deliver. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1789054480243
  },
  {
    "id": 181,
    "authorId": "seed-emp-tecnicas-reunidas-9",
    "kind": "employee",
    "subject": "tecnicas-reunidas",
    "rating": 5,
    "displayName": "Terrence Cohen · Rotterdam, Netherlands",
    "body": "Working on petrochemical complexes, low-carbon methanol, and refining EPC gives engineers genuine ownership of technical decisions and site QA. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1784578015495
  },
  {
    "id": 182,
    "authorId": "seed-emp-tecnicas-reunidas-10",
    "kind": "employee",
    "subject": "tecnicas-reunidas",
    "rating": 4.5,
    "displayName": "Shannon Ferguson · Rome, Italy",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1779568977518
  },
  {
    "id": 183,
    "authorId": "seed-emp-tecnicas-reunidas-11",
    "kind": "employee",
    "subject": "tecnicas-reunidas",
    "rating": 4.5,
    "displayName": "Rodrigo Berg · Chicago, USA",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1788641675234
  },
  {
    "id": 184,
    "authorId": "seed-emp-tecnicas-reunidas-12",
    "kind": "employee",
    "subject": "tecnicas-reunidas",
    "rating": 4.5,
    "displayName": "Shawn Howell · Denver, USA",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1769764059410
  },
  {
    "id": 185,
    "authorId": "seed-emp-tecnicas-reunidas-13",
    "kind": "employee",
    "subject": "tecnicas-reunidas",
    "rating": 4,
    "displayName": "Camila Gonzales · Warsaw, Poland",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1795292088514
  },
  {
    "id": 186,
    "authorId": "seed-emp-tecnicas-reunidas-14",
    "kind": "employee",
    "subject": "tecnicas-reunidas",
    "rating": 4,
    "displayName": "Tobias Johnson · Warsaw, Poland",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1767587207943
  },
  {
    "id": 187,
    "authorId": "seed-emp-tecnicas-reunidas-15",
    "kind": "employee",
    "subject": "tecnicas-reunidas",
    "rating": 5,
    "displayName": "Garrett Cross · Maputo, Mozambique",
    "body": "Strong mentorship and structured BIM/field coordination make petrochemical complexes, low-carbon methanol, and refining EPC rewarding to deliver. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1777961826622
  },
  {
    "id": 188,
    "authorId": "seed-emp-tecnicas-reunidas-16",
    "kind": "employee",
    "subject": "tecnicas-reunidas",
    "rating": 4.5,
    "displayName": "Seth Hester · Maputo, Mozambique",
    "body": "Strong mentorship and structured BIM/field coordination make petrochemical complexes, low-carbon methanol, and refining EPC rewarding to deliver. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1759714407583
  },
  {
    "id": 189,
    "authorId": "seed-emp-tecnicas-reunidas-17",
    "kind": "employee",
    "subject": "tecnicas-reunidas",
    "rating": 4,
    "displayName": "Benjamin Espinoza · Dallas, USA",
    "body": "Technical standards on petrochemical complexes, low-carbon methanol, and refining EPC are high, while cross-department approvals occasionally move slowly. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1760524488877
  },
  {
    "id": 190,
    "authorId": "seed-emp-tecnicas-reunidas-18",
    "kind": "employee",
    "subject": "tecnicas-reunidas",
    "rating": 4.5,
    "displayName": "Sophie Gutierrez · Warsaw, Poland",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1759375402932
  },
  {
    "id": 191,
    "authorId": "seed-emp-tecnicas-reunidas-19",
    "kind": "employee",
    "subject": "tecnicas-reunidas",
    "rating": 5,
    "displayName": "Jake Ferrari · Gliwice, Poland",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1764914718010
  },
  {
    "id": 192,
    "authorId": "seed-emp-tecnicas-reunidas-20",
    "kind": "employee",
    "subject": "tecnicas-reunidas",
    "rating": 5,
    "displayName": "Gareth Escobar · Houston, USA",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1770411483217
  },
  {
    "id": 193,
    "authorId": "seed-emp-tecnicas-reunidas-21",
    "kind": "employee",
    "subject": "tecnicas-reunidas",
    "rating": 4,
    "displayName": "Theodore Gray · Abu Dhabi, UAE",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1788596122128
  },
  {
    "id": 194,
    "authorId": "seed-emp-tecnicas-reunidas-22",
    "kind": "employee",
    "subject": "tecnicas-reunidas",
    "rating": 4,
    "displayName": "Jerome Jones · Washington, USA",
    "body": "Good exposure to large-scale petrochemical complexes, low-carbon methanol, and refining EPC, though peak shutdown or handover weeks can stretch hours. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1779954180317
  },
  {
    "id": 195,
    "authorId": "seed-emp-tecnicas-reunidas-23",
    "kind": "employee",
    "subject": "tecnicas-reunidas",
    "rating": 3,
    "displayName": "Hugo Beck · Rome, Italy",
    "body": "Strong engineering peers on site, though tight client deadlines sometimes compressed weekend rest. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1769614949086
  },
  {
    "id": 196,
    "authorId": "seed-emp-tecnicas-reunidas-24",
    "kind": "employee",
    "subject": "tecnicas-reunidas",
    "rating": 2.5,
    "displayName": "Madison Cruz · Dammam, Saudi Arabia",
    "body": "Valuable experience in petrochemical complexes, low-carbon methanol, and refining EPC, but shift handovers and resource planning needed tighter balance. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1767989906184
  },
  {
    "id": 197,
    "authorId": "seed-emp-mcdermott-1",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 5,
    "displayName": "Yusuf Brady · Sydney, Australia",
    "body": "Working on offshore platforms, modular topsides, and subsea EPCIC gives engineers genuine ownership of technical decisions and site QA. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1775802472697
  },
  {
    "id": 198,
    "authorId": "seed-emp-mcdermott-2",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 4.5,
    "displayName": "Walter Higgins · Denver, USA",
    "body": "Working on offshore platforms, modular topsides, and subsea EPCIC gives engineers genuine ownership of technical decisions and site QA. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1757650756755
  },
  {
    "id": 199,
    "authorId": "seed-emp-mcdermott-3",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 4.5,
    "displayName": "Elliott Dolan · Singapore",
    "body": "Working on offshore platforms, modular topsides, and subsea EPCIC gives engineers genuine ownership of technical decisions and site QA. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1761316547171
  },
  {
    "id": 200,
    "authorId": "seed-emp-mcdermott-4",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 4,
    "displayName": "Roman Dunn · Port Arthur, USA",
    "body": "Technical standards on offshore platforms, modular topsides, and subsea EPCIC are high, while cross-department approvals occasionally move slowly. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1784847185733
  },
  {
    "id": 201,
    "authorId": "seed-emp-mcdermott-5",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 4.5,
    "displayName": "Katherine Henry · Seattle, USA",
    "body": "Strong mentorship and structured BIM/field coordination make offshore platforms, modular topsides, and subsea EPCIC rewarding to deliver. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1765375739058
  },
  {
    "id": 202,
    "authorId": "seed-emp-mcdermott-6",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 5,
    "displayName": "Diego Grimes · Manchester, UK",
    "body": "Project managers back field teams on offshore platforms, modular topsides, and subsea EPCIC, keeping safety and schedule priorities aligned. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1760719533501
  },
  {
    "id": 203,
    "authorId": "seed-emp-mcdermott-7",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 4,
    "displayName": "Stephanie Hurley · Maputo, Mozambique",
    "body": "Good exposure to large-scale offshore platforms, modular topsides, and subsea EPCIC, though peak shutdown or handover weeks can stretch hours. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1773236370934
  },
  {
    "id": 204,
    "authorId": "seed-emp-mcdermott-8",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 5,
    "displayName": "Hugo Faulkner · Melbourne, Australia",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1767003535061
  },
  {
    "id": 205,
    "authorId": "seed-emp-mcdermott-9",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 5,
    "displayName": "Natalie Clarke · Amsterdam, Netherlands",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1776244915814
  },
  {
    "id": 206,
    "authorId": "seed-emp-mcdermott-10",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 5,
    "displayName": "Charlotte Chen · Houston, USA",
    "body": "Strong mentorship and structured BIM/field coordination make offshore platforms, modular topsides, and subsea EPCIC rewarding to deliver. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1765148893079
  },
  {
    "id": 207,
    "authorId": "seed-emp-mcdermott-11",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 4,
    "displayName": "Cynthia Adler · Amsterdam, Netherlands",
    "body": "Technical standards on offshore platforms, modular topsides, and subsea EPCIC are high, while cross-department approvals occasionally move slowly. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1766382434141
  },
  {
    "id": 208,
    "authorId": "seed-emp-mcdermott-12",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 4,
    "displayName": "Trevor Hawkins · Osaka, Japan",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1764314815933
  },
  {
    "id": 209,
    "authorId": "seed-emp-mcdermott-13",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 4.5,
    "displayName": "Gilbert Clayton · Limassol, Cyprus",
    "body": "Strong mentorship and structured BIM/field coordination make offshore platforms, modular topsides, and subsea EPCIC rewarding to deliver. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1795735679830
  },
  {
    "id": 210,
    "authorId": "seed-emp-mcdermott-14",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 4.5,
    "displayName": "Jared Dennis · Lyon, France",
    "body": "Working on offshore platforms, modular topsides, and subsea EPCIC gives engineers genuine ownership of technical decisions and site QA. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1795597655187
  },
  {
    "id": 211,
    "authorId": "seed-emp-mcdermott-15",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 4.5,
    "displayName": "Deborah Doyle · Melbourne, Australia",
    "body": "Working on offshore platforms, modular topsides, and subsea EPCIC gives engineers genuine ownership of technical decisions and site QA. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1778703323713
  },
  {
    "id": 212,
    "authorId": "seed-emp-mcdermott-16",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 5,
    "displayName": "Evelyn Fox · Sydney, Australia",
    "body": "Working on offshore platforms, modular topsides, and subsea EPCIC gives engineers genuine ownership of technical decisions and site QA. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1757160586245
  },
  {
    "id": 213,
    "authorId": "seed-emp-mcdermott-17",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 5,
    "displayName": "Jasmine Jensen · Gliwice, Poland",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1769934512017
  },
  {
    "id": 214,
    "authorId": "seed-emp-mcdermott-18",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 4,
    "displayName": "Javier Huber · Melbourne, Australia",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1783099439824
  },
  {
    "id": 215,
    "authorId": "seed-emp-mcdermott-19",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 4.5,
    "displayName": "Vanessa Davies · Lyon, France",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1769123082063
  },
  {
    "id": 216,
    "authorId": "seed-emp-mcdermott-20",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 4.5,
    "displayName": "Gregory George · Rome, Italy",
    "body": "Working on offshore platforms, modular topsides, and subsea EPCIC gives engineers genuine ownership of technical decisions and site QA. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1794757912159
  },
  {
    "id": 217,
    "authorId": "seed-emp-mcdermott-21",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 4,
    "displayName": "Juan Daniels · Milan, Italy",
    "body": "Technical standards on offshore platforms, modular topsides, and subsea EPCIC are high, while cross-department approvals occasionally move slowly. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1761835400964
  },
  {
    "id": 218,
    "authorId": "seed-emp-mcdermott-22",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 4.5,
    "displayName": "Albert Gray · Madrid, Spain",
    "body": "Working on offshore platforms, modular topsides, and subsea EPCIC gives engineers genuine ownership of technical decisions and site QA. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1772975539116
  },
  {
    "id": 219,
    "authorId": "seed-emp-mcdermott-23",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 4.5,
    "displayName": "Sofia Hopkins · Sydney, Australia",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1758744071588
  },
  {
    "id": 220,
    "authorId": "seed-emp-mcdermott-24",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 4,
    "displayName": "Tracey Jones · Maputo, Mozambique",
    "body": "Good exposure to large-scale offshore platforms, modular topsides, and subsea EPCIC, though peak shutdown or handover weeks can stretch hours. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1787440694417
  },
  {
    "id": 221,
    "authorId": "seed-emp-mcdermott-25",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 4.5,
    "displayName": "Fiona Emerson · Rome, Italy",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1767037904259
  },
  {
    "id": 222,
    "authorId": "seed-emp-mcdermott-26",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 4.5,
    "displayName": "Chloe Daniels · Amsterdam, Netherlands",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1770094622269
  },
  {
    "id": 223,
    "authorId": "seed-emp-mcdermott-27",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 4.5,
    "displayName": "Richard Brewer · Sydney, Australia",
    "body": "Strong mentorship and structured BIM/field coordination make offshore platforms, modular topsides, and subsea EPCIC rewarding to deliver. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1793748413211
  },
  {
    "id": 224,
    "authorId": "seed-emp-mcdermott-28",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 4.5,
    "displayName": "Helen Harris · Washington, USA",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1789783191523
  },
  {
    "id": 225,
    "authorId": "seed-emp-mcdermott-29",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 3,
    "displayName": "Spencer Burgess · Dallas, USA",
    "body": "Strong engineering peers on site, though tight client deadlines sometimes compressed weekend rest. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1760199969706
  },
  {
    "id": 226,
    "authorId": "seed-emp-mcdermott-30",
    "kind": "employee",
    "subject": "mcdermott",
    "rating": 4,
    "displayName": "Marc Hunter · Al Ruwais, UAE",
    "body": "Good exposure to large-scale offshore platforms, modular topsides, and subsea EPCIC, though peak shutdown or handover weeks can stretch hours. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1795165038647
  },
  {
    "id": 227,
    "authorId": "seed-emp-technip-energies-1",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 4.5,
    "displayName": "Carlos Brady · Denver, USA",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1777673782467
  },
  {
    "id": 228,
    "authorId": "seed-emp-technip-energies-2",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 4,
    "displayName": "Xavier Heath · London, UK",
    "body": "Technical standards on FLNG vessels, cryogenic liquefaction, and energy-transition engineering are high, while cross-department approvals occasionally move slowly. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1782665568336
  },
  {
    "id": 229,
    "authorId": "seed-emp-technip-energies-3",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 5,
    "displayName": "Monica Drake · Osaka, Japan",
    "body": "Strong mentorship and structured BIM/field coordination make FLNG vessels, cryogenic liquefaction, and energy-transition engineering rewarding to deliver. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1784729900508
  },
  {
    "id": 230,
    "authorId": "seed-emp-technip-energies-4",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 5,
    "displayName": "Adriana Brennan · Dubai, UAE",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1789428493286
  },
  {
    "id": 231,
    "authorId": "seed-emp-technip-energies-5",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 4,
    "displayName": "Oliver Garrett · Madrid, Spain",
    "body": "Good exposure to large-scale FLNG vessels, cryogenic liquefaction, and energy-transition engineering, though peak shutdown or handover weeks can stretch hours. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1782640423897
  },
  {
    "id": 232,
    "authorId": "seed-emp-technip-energies-6",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 4.5,
    "displayName": "Wyatt Kline · Dallas, USA",
    "body": "Project managers back field teams on FLNG vessels, cryogenic liquefaction, and energy-transition engineering, keeping safety and schedule priorities aligned. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1762744359245
  },
  {
    "id": 233,
    "authorId": "seed-emp-technip-energies-7",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 5,
    "displayName": "Wayne Cabrera · London, UK",
    "body": "Project managers back field teams on FLNG vessels, cryogenic liquefaction, and energy-transition engineering, keeping safety and schedule priorities aligned. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1762359021916
  },
  {
    "id": 234,
    "authorId": "seed-emp-technip-energies-8",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 5,
    "displayName": "Victor Greer · Paris, France",
    "body": "Strong mentorship and structured BIM/field coordination make FLNG vessels, cryogenic liquefaction, and energy-transition engineering rewarding to deliver. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1780098212022
  },
  {
    "id": 235,
    "authorId": "seed-emp-technip-energies-9",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 5,
    "displayName": "Owen Hampton · Abu Dhabi, UAE",
    "body": "Project managers back field teams on FLNG vessels, cryogenic liquefaction, and energy-transition engineering, keeping safety and schedule priorities aligned. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1791048336846
  },
  {
    "id": 236,
    "authorId": "seed-emp-technip-energies-10",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 5,
    "displayName": "Caroline Abbott · Washington, USA",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1780327264916
  },
  {
    "id": 237,
    "authorId": "seed-emp-technip-energies-11",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 5,
    "displayName": "Brandon Joseph · Singapore",
    "body": "Working on FLNG vessels, cryogenic liquefaction, and energy-transition engineering gives engineers genuine ownership of technical decisions and site QA. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1778195927754
  },
  {
    "id": 238,
    "authorId": "seed-emp-technip-energies-12",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 5,
    "displayName": "Matteo Jones · Katowice, Poland",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1780348626984
  },
  {
    "id": 239,
    "authorId": "seed-emp-technip-energies-13",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 4.5,
    "displayName": "Caleb Gutierrez · Louisville, USA",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1782272458558
  },
  {
    "id": 240,
    "authorId": "seed-emp-technip-energies-14",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 4,
    "displayName": "Noah Hurley · Dammam, Saudi Arabia",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1756945739603
  },
  {
    "id": 241,
    "authorId": "seed-emp-technip-energies-15",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 5,
    "displayName": "Paolo Harper · Abu Dhabi, UAE",
    "body": "Project managers back field teams on FLNG vessels, cryogenic liquefaction, and energy-transition engineering, keeping safety and schedule priorities aligned. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1759984709251
  },
  {
    "id": 242,
    "authorId": "seed-emp-technip-energies-16",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 5,
    "displayName": "Wyatt Hopkins · Dubai, UAE",
    "body": "Project managers back field teams on FLNG vessels, cryogenic liquefaction, and energy-transition engineering, keeping safety and schedule priorities aligned. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1761557618649
  },
  {
    "id": 243,
    "authorId": "seed-emp-technip-energies-17",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 4,
    "displayName": "Harold Greer · Lyon, France",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1766334790725
  },
  {
    "id": 244,
    "authorId": "seed-emp-technip-energies-18",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 5,
    "displayName": "Maria Bowen · Osaka, Japan",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1773415031087
  },
  {
    "id": 245,
    "authorId": "seed-emp-technip-energies-19",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 5,
    "displayName": "Elliott Conway · Melbourne, Australia",
    "body": "Strong mentorship and structured BIM/field coordination make FLNG vessels, cryogenic liquefaction, and energy-transition engineering rewarding to deliver. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1776564642545
  },
  {
    "id": 246,
    "authorId": "seed-emp-technip-energies-20",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 5,
    "displayName": "Harry Bennett · Seoul, South Korea",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1778857862110
  },
  {
    "id": 247,
    "authorId": "seed-emp-technip-energies-21",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 4,
    "displayName": "Jesus Jensen · Gliwice, Poland",
    "body": "Technical standards on FLNG vessels, cryogenic liquefaction, and energy-transition engineering are high, while cross-department approvals occasionally move slowly. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1794585834468
  },
  {
    "id": 248,
    "authorId": "seed-emp-technip-energies-22",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 4,
    "displayName": "Joan Holder · Melbourne, Australia",
    "body": "Technical standards on FLNG vessels, cryogenic liquefaction, and energy-transition engineering are high, while cross-department approvals occasionally move slowly. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1776030094241
  },
  {
    "id": 249,
    "authorId": "seed-emp-technip-energies-23",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 4.5,
    "displayName": "Wendy Haley · Singapore",
    "body": "Strong mentorship and structured BIM/field coordination make FLNG vessels, cryogenic liquefaction, and energy-transition engineering rewarding to deliver. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1787180656958
  },
  {
    "id": 250,
    "authorId": "seed-emp-technip-energies-24",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 4,
    "displayName": "Shirley Harris · Manchester, UK",
    "body": "Technical standards on FLNG vessels, cryogenic liquefaction, and energy-transition engineering are high, while cross-department approvals occasionally move slowly. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1776605846532
  },
  {
    "id": 251,
    "authorId": "seed-emp-technip-energies-25",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 3.5,
    "displayName": "Martha Coleman · Denver, USA",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1791020980413
  },
  {
    "id": 252,
    "authorId": "seed-emp-technip-energies-26",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 4,
    "displayName": "Colin Bishop · Paris, France",
    "body": "Good exposure to large-scale FLNG vessels, cryogenic liquefaction, and energy-transition engineering, though peak shutdown or handover weeks can stretch hours. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1793583281658
  },
  {
    "id": 253,
    "authorId": "seed-emp-technip-energies-27",
    "kind": "employee",
    "subject": "technip-energies",
    "rating": 2.5,
    "displayName": "Garrett Jones · Milan, Italy",
    "body": "Strong engineering peers on site, though tight client deadlines sometimes compressed weekend rest. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1763451901506
  },
  {
    "id": 254,
    "authorId": "seed-emp-samsung-ea-1",
    "kind": "employee",
    "subject": "samsung-ea",
    "rating": 4,
    "displayName": "Rashmi Saxena · Surat, India",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1773473576259
  },
  {
    "id": 255,
    "authorId": "seed-emp-samsung-ea-2",
    "kind": "employee",
    "subject": "samsung-ea",
    "rating": 4.5,
    "displayName": "Akhil Dutta · Jamnagar, India",
    "body": "Strong mentorship and structured BIM/field coordination make gas processing plants, petrochemical EPC, and modular fabrication rewarding to deliver. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1796099717423
  },
  {
    "id": 256,
    "authorId": "seed-emp-samsung-ea-3",
    "kind": "employee",
    "subject": "samsung-ea",
    "rating": 4.5,
    "displayName": "Ibrahim Glover · Manchester, UK",
    "body": "Working on gas processing plants, petrochemical EPC, and modular fabrication gives engineers genuine ownership of technical decisions and site QA. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1793151481500
  },
  {
    "id": 257,
    "authorId": "seed-emp-samsung-ea-4",
    "kind": "employee",
    "subject": "samsung-ea",
    "rating": 4.5,
    "displayName": "Adriana Glass · Maputo, Mozambique",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1760068641270
  },
  {
    "id": 258,
    "authorId": "seed-emp-samsung-ea-5",
    "kind": "employee",
    "subject": "samsung-ea",
    "rating": 4,
    "displayName": "Shawn Beck · Dubai, UAE",
    "body": "Technical standards on gas processing plants, petrochemical EPC, and modular fabrication are high, while cross-department approvals occasionally move slowly. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1767428212327
  },
  {
    "id": 259,
    "authorId": "seed-emp-samsung-ea-6",
    "kind": "employee",
    "subject": "samsung-ea",
    "rating": 5,
    "displayName": "Stacey Costa · Port Arthur, USA",
    "body": "Project managers back field teams on gas processing plants, petrochemical EPC, and modular fabrication, keeping safety and schedule priorities aligned. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1787586680497
  },
  {
    "id": 260,
    "authorId": "seed-emp-samsung-ea-7",
    "kind": "employee",
    "subject": "samsung-ea",
    "rating": 4.5,
    "displayName": "Emma Dolan · Manchester, UK",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1785761660439
  },
  {
    "id": 261,
    "authorId": "seed-emp-samsung-ea-8",
    "kind": "employee",
    "subject": "samsung-ea",
    "rating": 4.5,
    "displayName": "Howard Hart · Maputo, Mozambique",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1776221918003
  },
  {
    "id": 262,
    "authorId": "seed-emp-samsung-ea-9",
    "kind": "employee",
    "subject": "samsung-ea",
    "rating": 4.5,
    "displayName": "Jack Estrada · Dallas, USA",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1783071145998
  },
  {
    "id": 263,
    "authorId": "seed-emp-samsung-ea-10",
    "kind": "employee",
    "subject": "samsung-ea",
    "rating": 5,
    "displayName": "Lucas Hicks · Warsaw, Poland",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1763975186441
  },
  {
    "id": 264,
    "authorId": "seed-emp-samsung-ea-11",
    "kind": "employee",
    "subject": "samsung-ea",
    "rating": 4,
    "displayName": "Harry Chavez · Dallas, USA",
    "body": "Technical standards on gas processing plants, petrochemical EPC, and modular fabrication are high, while cross-department approvals occasionally move slowly. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1781215661281
  },
  {
    "id": 265,
    "authorId": "seed-emp-samsung-ea-12",
    "kind": "employee",
    "subject": "samsung-ea",
    "rating": 4,
    "displayName": "Annika Byrne · Osaka, Japan",
    "body": "Technical standards on gas processing plants, petrochemical EPC, and modular fabrication are high, while cross-department approvals occasionally move slowly. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1769472662345
  },
  {
    "id": 266,
    "authorId": "seed-emp-samsung-ea-13",
    "kind": "employee",
    "subject": "samsung-ea",
    "rating": 5,
    "displayName": "Rebecca Kelley · Rome, Italy",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1776695456378
  },
  {
    "id": 267,
    "authorId": "seed-emp-samsung-ea-14",
    "kind": "employee",
    "subject": "samsung-ea",
    "rating": 5,
    "displayName": "Cristina Hoffman · Gliwice, Poland",
    "body": "Strong mentorship and structured BIM/field coordination make gas processing plants, petrochemical EPC, and modular fabrication rewarding to deliver. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1776180414161
  },
  {
    "id": 268,
    "authorId": "seed-emp-samsung-ea-15",
    "kind": "employee",
    "subject": "samsung-ea",
    "rating": 4,
    "displayName": "Jeffrey Hoover · Katowice, Poland",
    "body": "Technical standards on gas processing plants, petrochemical EPC, and modular fabrication are high, while cross-department approvals occasionally move slowly. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1788670496562
  },
  {
    "id": 269,
    "authorId": "seed-emp-samsung-ea-16",
    "kind": "employee",
    "subject": "samsung-ea",
    "rating": 4,
    "displayName": "Samantha Gould · Osaka, Japan",
    "body": "Good exposure to large-scale gas processing plants, petrochemical EPC, and modular fabrication, though peak shutdown or handover weeks can stretch hours. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1767179644592
  },
  {
    "id": 270,
    "authorId": "seed-emp-samsung-ea-17",
    "kind": "employee",
    "subject": "samsung-ea",
    "rating": 4.5,
    "displayName": "Ruth Everett · Warsaw, Poland",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1788563624253
  },
  {
    "id": 271,
    "authorId": "seed-emp-samsung-ea-18",
    "kind": "employee",
    "subject": "samsung-ea",
    "rating": 4,
    "displayName": "Ashley Koch · Louisville, USA",
    "body": "Good exposure to large-scale gas processing plants, petrochemical EPC, and modular fabrication, though peak shutdown or handover weeks can stretch hours. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1788241185434
  },
  {
    "id": 272,
    "authorId": "seed-emp-samsung-ea-19",
    "kind": "employee",
    "subject": "samsung-ea",
    "rating": 5,
    "displayName": "Leslie Flynn · Milan, Italy",
    "body": "Strong mentorship and structured BIM/field coordination make gas processing plants, petrochemical EPC, and modular fabrication rewarding to deliver. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1763622617601
  },
  {
    "id": 273,
    "authorId": "seed-emp-samsung-ea-20",
    "kind": "employee",
    "subject": "samsung-ea",
    "rating": 4,
    "displayName": "Alicia Johnson · Atlanta, USA",
    "body": "Technical standards on gas processing plants, petrochemical EPC, and modular fabrication are high, while cross-department approvals occasionally move slowly. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1791420942469
  },
  {
    "id": 274,
    "authorId": "seed-emp-samsung-ea-21",
    "kind": "employee",
    "subject": "samsung-ea",
    "rating": 4,
    "displayName": "Mariana Holmes · New York, USA",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1762747246448
  },
  {
    "id": 275,
    "authorId": "seed-emp-samsung-ea-22",
    "kind": "employee",
    "subject": "samsung-ea",
    "rating": 4.5,
    "displayName": "Pedro Hood · Barcelona, Spain",
    "body": "Strong mentorship and structured BIM/field coordination make gas processing plants, petrochemical EPC, and modular fabrication rewarding to deliver. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1786952202431
  },
  {
    "id": 276,
    "authorId": "seed-emp-samsung-ea-23",
    "kind": "employee",
    "subject": "samsung-ea",
    "rating": 4.5,
    "displayName": "Santiago Hunter · Washington, USA",
    "body": "Working on gas processing plants, petrochemical EPC, and modular fabrication gives engineers genuine ownership of technical decisions and site QA. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1766819258783
  },
  {
    "id": 277,
    "authorId": "seed-emp-samsung-ea-24",
    "kind": "employee",
    "subject": "samsung-ea",
    "rating": 5,
    "displayName": "Roy Franklin · Port Arthur, USA",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1758842246900
  },
  {
    "id": 278,
    "authorId": "seed-emp-samsung-ea-25",
    "kind": "employee",
    "subject": "samsung-ea",
    "rating": 4,
    "displayName": "Isabella Cole · Rotterdam, Netherlands",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1774941777834
  },
  {
    "id": 279,
    "authorId": "seed-emp-bechtel-1",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 5,
    "displayName": "Alejandro Faulkner · New York, USA",
    "body": "Project managers back field teams on mega LNG terminals, refineries, and complex civil programmes, keeping safety and schedule priorities aligned. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1767403476815
  },
  {
    "id": 280,
    "authorId": "seed-emp-bechtel-2",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 5,
    "displayName": "Craig Burton · Gliwice, Poland",
    "body": "Project managers back field teams on mega LNG terminals, refineries, and complex civil programmes, keeping safety and schedule priorities aligned. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1767934173400
  },
  {
    "id": 281,
    "authorId": "seed-emp-bechtel-3",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 5,
    "displayName": "Howard Fleming · Milan, Italy",
    "body": "Working on mega LNG terminals, refineries, and complex civil programmes gives engineers genuine ownership of technical decisions and site QA. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1772449187790
  },
  {
    "id": 282,
    "authorId": "seed-emp-bechtel-4",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 4,
    "displayName": "Santiago Craig · Sydney, Australia",
    "body": "Good exposure to large-scale mega LNG terminals, refineries, and complex civil programmes, though peak shutdown or handover weeks can stretch hours. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1786858614611
  },
  {
    "id": 283,
    "authorId": "seed-emp-bechtel-5",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 5,
    "displayName": "Jesus Hester · Houston, USA",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1758151347351
  },
  {
    "id": 284,
    "authorId": "seed-emp-bechtel-6",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 4.5,
    "displayName": "Mohamed Carpenter · Osaka, Japan",
    "body": "Working on mega LNG terminals, refineries, and complex civil programmes gives engineers genuine ownership of technical decisions and site QA. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1770191676625
  },
  {
    "id": 285,
    "authorId": "seed-emp-bechtel-7",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 4.5,
    "displayName": "Julie Dickson · Jubail, Saudi Arabia",
    "body": "Strong mentorship and structured BIM/field coordination make mega LNG terminals, refineries, and complex civil programmes rewarding to deliver. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1772281437323
  },
  {
    "id": 286,
    "authorId": "seed-emp-bechtel-8",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 5,
    "displayName": "Randall Bernard · Katowice, Poland",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1757443677723
  },
  {
    "id": 287,
    "authorId": "seed-emp-bechtel-9",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 5,
    "displayName": "Adriana Estes · Rotterdam, Netherlands",
    "body": "Project managers back field teams on mega LNG terminals, refineries, and complex civil programmes, keeping safety and schedule priorities aligned. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1786031496262
  },
  {
    "id": 288,
    "authorId": "seed-emp-bechtel-10",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 5,
    "displayName": "Alicia Bowen · Milan, Italy",
    "body": "Working on mega LNG terminals, refineries, and complex civil programmes gives engineers genuine ownership of technical decisions and site QA. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1764429902784
  },
  {
    "id": 289,
    "authorId": "seed-emp-bechtel-11",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 4,
    "displayName": "Marie Davies · Al Ruwais, UAE",
    "body": "Technical standards on mega LNG terminals, refineries, and complex civil programmes are high, while cross-department approvals occasionally move slowly. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1778707149873
  },
  {
    "id": 290,
    "authorId": "seed-emp-bechtel-12",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 4,
    "displayName": "Stuart Ball · Lyon, France",
    "body": "Good exposure to large-scale mega LNG terminals, refineries, and complex civil programmes, though peak shutdown or handover weeks can stretch hours. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1793798247940
  },
  {
    "id": 291,
    "authorId": "seed-emp-bechtel-13",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 4,
    "displayName": "Douglas Cannon · Limassol, Cyprus",
    "body": "Technical standards on mega LNG terminals, refineries, and complex civil programmes are high, while cross-department approvals occasionally move slowly. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1793283434852
  },
  {
    "id": 292,
    "authorId": "seed-emp-bechtel-14",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 4,
    "displayName": "Stanley Friedman · Warsaw, Poland",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1793198776850
  },
  {
    "id": 293,
    "authorId": "seed-emp-bechtel-15",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 4,
    "displayName": "Wyatt Berger · Chicago, USA",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1788367648289
  },
  {
    "id": 294,
    "authorId": "seed-emp-bechtel-16",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 4,
    "displayName": "Logan Dennis · Washington, USA",
    "body": "Technical standards on mega LNG terminals, refineries, and complex civil programmes are high, while cross-department approvals occasionally move slowly. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1773224209436
  },
  {
    "id": 295,
    "authorId": "seed-emp-bechtel-17",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 4,
    "displayName": "Suzanne Franklin · Al Ruwais, UAE",
    "body": "Good exposure to large-scale mega LNG terminals, refineries, and complex civil programmes, though peak shutdown or handover weeks can stretch hours. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1758485274623
  },
  {
    "id": 296,
    "authorId": "seed-emp-bechtel-18",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 4,
    "displayName": "Michelle Eaton · Rotterdam, Netherlands",
    "body": "Technical standards on mega LNG terminals, refineries, and complex civil programmes are high, while cross-department approvals occasionally move slowly. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1787092951045
  },
  {
    "id": 297,
    "authorId": "seed-emp-bechtel-19",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 4.5,
    "displayName": "Paul Cobb · Rotterdam, Netherlands",
    "body": "Project managers back field teams on mega LNG terminals, refineries, and complex civil programmes, keeping safety and schedule priorities aligned. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1776295052961
  },
  {
    "id": 298,
    "authorId": "seed-emp-bechtel-20",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 4,
    "displayName": "Steven Garza · Dubai, UAE",
    "body": "Technical standards on mega LNG terminals, refineries, and complex civil programmes are high, while cross-department approvals occasionally move slowly. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1758239356709
  },
  {
    "id": 299,
    "authorId": "seed-emp-bechtel-21",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 5,
    "displayName": "Luis Callahan · Madrid, Spain",
    "body": "Strong mentorship and structured BIM/field coordination make mega LNG terminals, refineries, and complex civil programmes rewarding to deliver. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1793455972088
  },
  {
    "id": 300,
    "authorId": "seed-emp-bechtel-22",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 4.5,
    "displayName": "Stephen Cox · Houston, USA",
    "body": "Working on mega LNG terminals, refineries, and complex civil programmes gives engineers genuine ownership of technical decisions and site QA. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1785143579392
  },
  {
    "id": 301,
    "authorId": "seed-emp-bechtel-23",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 4.5,
    "displayName": "Kyle Foster · Maputo, Mozambique",
    "body": "Project managers back field teams on mega LNG terminals, refineries, and complex civil programmes, keeping safety and schedule priorities aligned. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1782196119876
  },
  {
    "id": 302,
    "authorId": "seed-emp-bechtel-24",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 4.5,
    "displayName": "Emma Boehm · Melbourne, Australia",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1788958933394
  },
  {
    "id": 303,
    "authorId": "seed-emp-bechtel-25",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 4,
    "displayName": "Logan Franco · Warsaw, Poland",
    "body": "Good exposure to large-scale mega LNG terminals, refineries, and complex civil programmes, though peak shutdown or handover weeks can stretch hours. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1794009258271
  },
  {
    "id": 304,
    "authorId": "seed-emp-bechtel-26",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 4.5,
    "displayName": "Mario Knowles · Milan, Italy",
    "body": "Strong mentorship and structured BIM/field coordination make mega LNG terminals, refineries, and complex civil programmes rewarding to deliver. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1789114189650
  },
  {
    "id": 305,
    "authorId": "seed-emp-bechtel-27",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 5,
    "displayName": "Shane Edwards · Barcelona, Spain",
    "body": "Strong mentorship and structured BIM/field coordination make mega LNG terminals, refineries, and complex civil programmes rewarding to deliver. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1768964133076
  },
  {
    "id": 306,
    "authorId": "seed-emp-bechtel-28",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 5,
    "displayName": "Kathleen Campos · Singapore",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1793921111053
  },
  {
    "id": 307,
    "authorId": "seed-emp-bechtel-29",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 4.5,
    "displayName": "Kristen Baker · Abu Dhabi, UAE",
    "body": "Project managers back field teams on mega LNG terminals, refineries, and complex civil programmes, keeping safety and schedule priorities aligned. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1759228326850
  },
  {
    "id": 308,
    "authorId": "seed-emp-bechtel-30",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 4,
    "displayName": "Melissa Doyle · Seattle, USA",
    "body": "Good exposure to large-scale mega LNG terminals, refineries, and complex civil programmes, though peak shutdown or handover weeks can stretch hours. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1761337655227
  },
  {
    "id": 309,
    "authorId": "seed-emp-bechtel-31",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 4.5,
    "displayName": "Austin Dean · Maputo, Mozambique",
    "body": "Project managers back field teams on mega LNG terminals, refineries, and complex civil programmes, keeping safety and schedule priorities aligned. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1789894847751
  },
  {
    "id": 310,
    "authorId": "seed-emp-bechtel-32",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 4.5,
    "displayName": "Maurice Griffin · Denver, USA",
    "body": "Strong mentorship and structured BIM/field coordination make mega LNG terminals, refineries, and complex civil programmes rewarding to deliver. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1787114115723
  },
  {
    "id": 311,
    "authorId": "seed-emp-bechtel-33",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 3,
    "displayName": "Cristina Knapp · Seattle, USA",
    "body": "Valuable experience in mega LNG terminals, refineries, and complex civil programmes, but shift handovers and resource planning needed tighter balance. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1761205520476
  },
  {
    "id": 312,
    "authorId": "seed-emp-bechtel-34",
    "kind": "employee",
    "subject": "bechtel",
    "rating": 2.5,
    "displayName": "Declan Estrada · Paris, France",
    "body": "Valuable experience in mega LNG terminals, refineries, and complex civil programmes, but shift handovers and resource planning needed tighter balance. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1789528085272
  },
  {
    "id": 313,
    "authorId": "seed-emp-saipem-1",
    "kind": "employee",
    "subject": "saipem",
    "rating": 5,
    "displayName": "Alicia Adler · Houston, USA",
    "body": "Working on deepwater pipelaying, subsea tie-backs, and offshore engineering gives engineers genuine ownership of technical decisions and site QA. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1787829626185
  },
  {
    "id": 314,
    "authorId": "seed-emp-saipem-2",
    "kind": "employee",
    "subject": "saipem",
    "rating": 4.5,
    "displayName": "Madhav Modi · Kolkata, India",
    "body": "Project managers back field teams on deepwater pipelaying, subsea tie-backs, and offshore engineering, keeping safety and schedule priorities aligned. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1763870678469
  },
  {
    "id": 315,
    "authorId": "seed-emp-saipem-3",
    "kind": "employee",
    "subject": "saipem",
    "rating": 4.5,
    "displayName": "Allison Guerra · Washington, USA",
    "body": "Strong mentorship and structured BIM/field coordination make deepwater pipelaying, subsea tie-backs, and offshore engineering rewarding to deliver. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1757869538258
  },
  {
    "id": 316,
    "authorId": "seed-emp-saipem-4",
    "kind": "employee",
    "subject": "saipem",
    "rating": 4.5,
    "displayName": "Guillermo Baldwin · Maputo, Mozambique",
    "body": "Strong mentorship and structured BIM/field coordination make deepwater pipelaying, subsea tie-backs, and offshore engineering rewarding to deliver. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1775091965465
  },
  {
    "id": 317,
    "authorId": "seed-emp-saipem-5",
    "kind": "employee",
    "subject": "saipem",
    "rating": 4,
    "displayName": "Henrik Hewitt · Chicago, USA",
    "body": "Good exposure to large-scale deepwater pipelaying, subsea tie-backs, and offshore engineering, though peak shutdown or handover weeks can stretch hours. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1770202108612
  },
  {
    "id": 318,
    "authorId": "seed-emp-saipem-6",
    "kind": "employee",
    "subject": "saipem",
    "rating": 4.5,
    "displayName": "Stacey Gomez · Seoul, South Korea",
    "body": "Strong mentorship and structured BIM/field coordination make deepwater pipelaying, subsea tie-backs, and offshore engineering rewarding to deliver. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1779880010582
  },
  {
    "id": 319,
    "authorId": "seed-emp-saipem-7",
    "kind": "employee",
    "subject": "saipem",
    "rating": 4.5,
    "displayName": "Andrew Alvarez · Amsterdam, Netherlands",
    "body": "Working on deepwater pipelaying, subsea tie-backs, and offshore engineering gives engineers genuine ownership of technical decisions and site QA. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1759886963927
  },
  {
    "id": 320,
    "authorId": "seed-emp-saipem-8",
    "kind": "employee",
    "subject": "saipem",
    "rating": 4.5,
    "displayName": "Tariq Cruz · Milan, Italy",
    "body": "Project managers back field teams on deepwater pipelaying, subsea tie-backs, and offshore engineering, keeping safety and schedule priorities aligned. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1760461359841
  },
  {
    "id": 321,
    "authorId": "seed-emp-saipem-9",
    "kind": "employee",
    "subject": "saipem",
    "rating": 4,
    "displayName": "Richard Knowles · Manchester, UK",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1780185183318
  },
  {
    "id": 322,
    "authorId": "seed-emp-saipem-10",
    "kind": "employee",
    "subject": "saipem",
    "rating": 5,
    "displayName": "Damian Dunn · Katowice, Poland",
    "body": "Project managers back field teams on deepwater pipelaying, subsea tie-backs, and offshore engineering, keeping safety and schedule priorities aligned. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1784932149141
  },
  {
    "id": 323,
    "authorId": "seed-emp-saipem-11",
    "kind": "employee",
    "subject": "saipem",
    "rating": 5,
    "displayName": "Joseph Fletcher · Osaka, Japan",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1787108931123
  },
  {
    "id": 324,
    "authorId": "seed-emp-saipem-12",
    "kind": "employee",
    "subject": "saipem",
    "rating": 4,
    "displayName": "Roman Humphrey · Jubail, Saudi Arabia",
    "body": "Technical standards on deepwater pipelaying, subsea tie-backs, and offshore engineering are high, while cross-department approvals occasionally move slowly. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1784791163644
  },
  {
    "id": 325,
    "authorId": "seed-emp-saipem-13",
    "kind": "employee",
    "subject": "saipem",
    "rating": 5,
    "displayName": "Yasmine Alvarez · Limassol, Cyprus",
    "body": "Working on deepwater pipelaying, subsea tie-backs, and offshore engineering gives engineers genuine ownership of technical decisions and site QA. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1780679581761
  },
  {
    "id": 326,
    "authorId": "seed-emp-saipem-14",
    "kind": "employee",
    "subject": "saipem",
    "rating": 4.5,
    "displayName": "Trevor Klein · Seoul, South Korea",
    "body": "Working on deepwater pipelaying, subsea tie-backs, and offshore engineering gives engineers genuine ownership of technical decisions and site QA. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1759253339092
  },
  {
    "id": 327,
    "authorId": "seed-emp-saipem-15",
    "kind": "employee",
    "subject": "saipem",
    "rating": 4,
    "displayName": "Ryan Davenport · Seoul, South Korea",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1774637719955
  },
  {
    "id": 328,
    "authorId": "seed-emp-saipem-16",
    "kind": "employee",
    "subject": "saipem",
    "rating": 4,
    "displayName": "Theresa Ferrari · Osaka, Japan",
    "body": "Technical standards on deepwater pipelaying, subsea tie-backs, and offshore engineering are high, while cross-department approvals occasionally move slowly. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1762115527553
  },
  {
    "id": 329,
    "authorId": "seed-emp-saipem-17",
    "kind": "employee",
    "subject": "saipem",
    "rating": 5,
    "displayName": "Trevor Goodwin · Denver, USA",
    "body": "Project managers back field teams on deepwater pipelaying, subsea tie-backs, and offshore engineering, keeping safety and schedule priorities aligned. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1774710361565
  },
  {
    "id": 330,
    "authorId": "seed-emp-saipem-18",
    "kind": "employee",
    "subject": "saipem",
    "rating": 5,
    "displayName": "Joseph Baldwin · Amsterdam, Netherlands",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1789983709765
  },
  {
    "id": 331,
    "authorId": "seed-emp-saipem-19",
    "kind": "employee",
    "subject": "saipem",
    "rating": 4.5,
    "displayName": "Sofia Howard · Amsterdam, Netherlands",
    "body": "Project managers back field teams on deepwater pipelaying, subsea tie-backs, and offshore engineering, keeping safety and schedule priorities aligned. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1771562148756
  },
  {
    "id": 332,
    "authorId": "seed-emp-saipem-20",
    "kind": "employee",
    "subject": "saipem",
    "rating": 5,
    "displayName": "Ralph Kidd · Al Ruwais, UAE",
    "body": "Strong mentorship and structured BIM/field coordination make deepwater pipelaying, subsea tie-backs, and offshore engineering rewarding to deliver. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1760975874370
  },
  {
    "id": 333,
    "authorId": "seed-emp-saipem-21",
    "kind": "employee",
    "subject": "saipem",
    "rating": 4.5,
    "displayName": "Martin Henderson · Seattle, USA",
    "body": "Project managers back field teams on deepwater pipelaying, subsea tie-backs, and offshore engineering, keeping safety and schedule priorities aligned. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1789584069254
  },
  {
    "id": 334,
    "authorId": "seed-emp-saipem-22",
    "kind": "employee",
    "subject": "saipem",
    "rating": 4.5,
    "displayName": "George Holloway · Rome, Italy",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1760915775960
  },
  {
    "id": 335,
    "authorId": "seed-emp-saipem-23",
    "kind": "employee",
    "subject": "saipem",
    "rating": 5,
    "displayName": "Kurt Gardner · Louisville, USA",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1778732444683
  },
  {
    "id": 336,
    "authorId": "seed-emp-saipem-24",
    "kind": "employee",
    "subject": "saipem",
    "rating": 4,
    "displayName": "Andrew Bonner · Louisville, USA",
    "body": "Technical standards on deepwater pipelaying, subsea tie-backs, and offshore engineering are high, while cross-department approvals occasionally move slowly. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1765593720152
  },
  {
    "id": 337,
    "authorId": "seed-emp-saipem-25",
    "kind": "employee",
    "subject": "saipem",
    "rating": 4,
    "displayName": "Kelly Huber · Limassol, Cyprus",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1769954746457
  },
  {
    "id": 338,
    "authorId": "seed-emp-saipem-26",
    "kind": "employee",
    "subject": "saipem",
    "rating": 4,
    "displayName": "Elena Duffy · Chicago, USA",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1767491178878
  },
  {
    "id": 339,
    "authorId": "seed-emp-saipem-27",
    "kind": "employee",
    "subject": "saipem",
    "rating": 3.5,
    "displayName": "Alejandro Castillo · Tokyo, Japan",
    "body": "Good exposure to large-scale deepwater pipelaying, subsea tie-backs, and offshore engineering, though peak shutdown or handover weeks can stretch hours. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1779057637999
  },
  {
    "id": 340,
    "authorId": "seed-emp-saipem-28",
    "kind": "employee",
    "subject": "saipem",
    "rating": 4,
    "displayName": "Jasmine Gibbs · Katowice, Poland",
    "body": "Technical standards on deepwater pipelaying, subsea tie-backs, and offshore engineering are high, while cross-department approvals occasionally move slowly. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1772194338753
  },
  {
    "id": 341,
    "authorId": "seed-emp-saipem-29",
    "kind": "employee",
    "subject": "saipem",
    "rating": 2.5,
    "displayName": "Robert Holland · Jubail, Saudi Arabia",
    "body": "Valuable experience in deepwater pipelaying, subsea tie-backs, and offshore engineering, but shift handovers and resource planning needed tighter balance. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1761260673132
  },
  {
    "id": 342,
    "authorId": "seed-emp-larsen-toubro-1",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 5,
    "displayName": "Gayatri Choudhary · New Delhi, India",
    "body": "Project managers back field teams on national highways, deep-draft ports, metro rail, and heavy civil EPC, keeping safety and schedule priorities aligned. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1756958674666
  },
  {
    "id": 343,
    "authorId": "seed-emp-larsen-toubro-2",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 4,
    "displayName": "Kiran Gokhale · Kochi, India",
    "body": "Good exposure to large-scale national highways, deep-draft ports, metro rail, and heavy civil EPC, though peak shutdown or handover weeks can stretch hours. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1781631238813
  },
  {
    "id": 344,
    "authorId": "seed-emp-larsen-toubro-3",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 4.5,
    "displayName": "Pankaj Ghosh · Kochi, India",
    "body": "Strong mentorship and structured BIM/field coordination make national highways, deep-draft ports, metro rail, and heavy civil EPC rewarding to deliver. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1756888786276
  },
  {
    "id": 345,
    "authorId": "seed-emp-larsen-toubro-4",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 5,
    "displayName": "Vinay Tiwari · Kolkata, India",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1794330731446
  },
  {
    "id": 346,
    "authorId": "seed-emp-larsen-toubro-5",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 4.5,
    "displayName": "Arvind Deshpande · Jaipur, India",
    "body": "Strong mentorship and structured BIM/field coordination make national highways, deep-draft ports, metro rail, and heavy civil EPC rewarding to deliver. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1765546620053
  },
  {
    "id": 347,
    "authorId": "seed-emp-larsen-toubro-6",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 4.5,
    "displayName": "Priya Mishra · Kochi, India",
    "body": "Strong mentorship and structured BIM/field coordination make national highways, deep-draft ports, metro rail, and heavy civil EPC rewarding to deliver. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1774510295686
  },
  {
    "id": 348,
    "authorId": "seed-emp-larsen-toubro-7",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 5,
    "displayName": "Santosh Bhatia · Chennai, India",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1778398920656
  },
  {
    "id": 349,
    "authorId": "seed-emp-larsen-toubro-8",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 5,
    "displayName": "Nitin Pillai · Vadodara, India",
    "body": "Working on national highways, deep-draft ports, metro rail, and heavy civil EPC gives engineers genuine ownership of technical decisions and site QA. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1768380950794
  },
  {
    "id": 350,
    "authorId": "seed-emp-larsen-toubro-9",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 4,
    "displayName": "Ashwin Bhattacharya · Nagpur, India",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1768921591219
  },
  {
    "id": 351,
    "authorId": "seed-emp-larsen-toubro-10",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 4.5,
    "displayName": "Kavita Patel · Jamnagar, India",
    "body": "Project managers back field teams on national highways, deep-draft ports, metro rail, and heavy civil EPC, keeping safety and schedule priorities aligned. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1776229223431
  },
  {
    "id": 352,
    "authorId": "seed-emp-larsen-toubro-11",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 5,
    "displayName": "Sneha Goswami · Vadodara, India",
    "body": "Working on national highways, deep-draft ports, metro rail, and heavy civil EPC gives engineers genuine ownership of technical decisions and site QA. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1788109124926
  },
  {
    "id": 353,
    "authorId": "seed-emp-larsen-toubro-12",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 4,
    "displayName": "Pallavi Mukherjee · Dholera, India",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1784202962012
  },
  {
    "id": 354,
    "authorId": "seed-emp-larsen-toubro-13",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 5,
    "displayName": "Siddharth Jain · Jaipur, India",
    "body": "Working on national highways, deep-draft ports, metro rail, and heavy civil EPC gives engineers genuine ownership of technical decisions and site QA. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1792134024503
  },
  {
    "id": 355,
    "authorId": "seed-emp-larsen-toubro-14",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 5,
    "displayName": "Pankaj Kumar · Gurugram, India",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1770926814610
  },
  {
    "id": 356,
    "authorId": "seed-emp-larsen-toubro-15",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 5,
    "displayName": "Anirudh Yadav · Kolkata, India",
    "body": "Working on national highways, deep-draft ports, metro rail, and heavy civil EPC gives engineers genuine ownership of technical decisions and site QA. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1761156007339
  },
  {
    "id": 357,
    "authorId": "seed-emp-larsen-toubro-16",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 5,
    "displayName": "Vikram Narang · Jamnagar, India",
    "body": "Strong mentorship and structured BIM/field coordination make national highways, deep-draft ports, metro rail, and heavy civil EPC rewarding to deliver. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1774282919623
  },
  {
    "id": 358,
    "authorId": "seed-emp-larsen-toubro-17",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 4,
    "displayName": "Pallavi Modi · Ahmedabad, India",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1759435087844
  },
  {
    "id": 359,
    "authorId": "seed-emp-larsen-toubro-18",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 5,
    "displayName": "Rohan Choudhary · Jaipur, India",
    "body": "Strong mentorship and structured BIM/field coordination make national highways, deep-draft ports, metro rail, and heavy civil EPC rewarding to deliver. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1779827263692
  },
  {
    "id": 360,
    "authorId": "seed-emp-larsen-toubro-19",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 4.5,
    "displayName": "Pradeep Upadhyay · Pune, India",
    "body": "Project managers back field teams on national highways, deep-draft ports, metro rail, and heavy civil EPC, keeping safety and schedule priorities aligned. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1772494583427
  },
  {
    "id": 361,
    "authorId": "seed-emp-larsen-toubro-20",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 4,
    "displayName": "Deepak Purohit · Bengaluru, India",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1775693399395
  },
  {
    "id": 362,
    "authorId": "seed-emp-larsen-toubro-21",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 4,
    "displayName": "Pallavi Goswami · Chennai, India",
    "body": "Good exposure to large-scale national highways, deep-draft ports, metro rail, and heavy civil EPC, though peak shutdown or handover weeks can stretch hours. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1774944041371
  },
  {
    "id": 363,
    "authorId": "seed-emp-larsen-toubro-22",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 4.5,
    "displayName": "Neeraj Saxena · Indore, India",
    "body": "Strong mentorship and structured BIM/field coordination make national highways, deep-draft ports, metro rail, and heavy civil EPC rewarding to deliver. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1793987521848
  },
  {
    "id": 364,
    "authorId": "seed-emp-larsen-toubro-23",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 4.5,
    "displayName": "Neeraj Raghavan · Hyderabad, India",
    "body": "Strong mentorship and structured BIM/field coordination make national highways, deep-draft ports, metro rail, and heavy civil EPC rewarding to deliver. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1784032647765
  },
  {
    "id": 365,
    "authorId": "seed-emp-larsen-toubro-24",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 5,
    "displayName": "Naveen Tiwari · Chennai, India",
    "body": "Strong mentorship and structured BIM/field coordination make national highways, deep-draft ports, metro rail, and heavy civil EPC rewarding to deliver. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1789530452033
  },
  {
    "id": 366,
    "authorId": "seed-emp-larsen-toubro-25",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 4.5,
    "displayName": "Alicia Baldwin · Al Ruwais, UAE",
    "body": "Strong mentorship and structured BIM/field coordination make national highways, deep-draft ports, metro rail, and heavy civil EPC rewarding to deliver. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1788262141879
  },
  {
    "id": 367,
    "authorId": "seed-emp-larsen-toubro-26",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 4,
    "displayName": "Yasmine Horn · Dallas, USA",
    "body": "Good exposure to large-scale national highways, deep-draft ports, metro rail, and heavy civil EPC, though peak shutdown or handover weeks can stretch hours. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1776813923160
  },
  {
    "id": 368,
    "authorId": "seed-emp-larsen-toubro-27",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 4.5,
    "displayName": "Nathan Dalton · Singapore",
    "body": "Project managers back field teams on national highways, deep-draft ports, metro rail, and heavy civil EPC, keeping safety and schedule priorities aligned. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1773177276375
  },
  {
    "id": 369,
    "authorId": "seed-emp-larsen-toubro-28",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 5,
    "displayName": "Warren Harrington · Sydney, Australia",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1794234092106
  },
  {
    "id": 370,
    "authorId": "seed-emp-larsen-toubro-29",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 5,
    "displayName": "Mohamed Conway · Dallas, USA",
    "body": "Strong mentorship and structured BIM/field coordination make national highways, deep-draft ports, metro rail, and heavy civil EPC rewarding to deliver. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1766378502647
  },
  {
    "id": 371,
    "authorId": "seed-emp-larsen-toubro-30",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 4.5,
    "displayName": "Holly Jefferson · Atlanta, USA",
    "body": "Strong mentorship and structured BIM/field coordination make national highways, deep-draft ports, metro rail, and heavy civil EPC rewarding to deliver. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1782023873482
  },
  {
    "id": 372,
    "authorId": "seed-emp-larsen-toubro-31",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 4.5,
    "displayName": "Sofia Juarez · Chicago, USA",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1783936016836
  },
  {
    "id": 373,
    "authorId": "seed-emp-larsen-toubro-32",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 5,
    "displayName": "Garrett Burns · New York, USA",
    "body": "Project managers back field teams on national highways, deep-draft ports, metro rail, and heavy civil EPC, keeping safety and schedule priorities aligned. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1757794965797
  },
  {
    "id": 374,
    "authorId": "seed-emp-larsen-toubro-33",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 3.5,
    "displayName": "Luis Cole · Katowice, Poland",
    "body": "Technical standards on national highways, deep-draft ports, metro rail, and heavy civil EPC are high, while cross-department approvals occasionally move slowly. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1791349591304
  },
  {
    "id": 375,
    "authorId": "seed-emp-larsen-toubro-34",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 4.5,
    "displayName": "Marcus Foster · Paris, France",
    "body": "Project managers back field teams on national highways, deep-draft ports, metro rail, and heavy civil EPC, keeping safety and schedule priorities aligned. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1776081479164
  },
  {
    "id": 376,
    "authorId": "seed-emp-larsen-toubro-35",
    "kind": "employee",
    "subject": "larsen-toubro",
    "rating": 4,
    "displayName": "Keith Anderson · Limassol, Cyprus",
    "body": "Technical standards on national highways, deep-draft ports, metro rail, and heavy civil EPC are high, while cross-department approvals occasionally move slowly. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1771652378585
  },
  {
    "id": 377,
    "authorId": "seed-emp-psp-projects-1",
    "kind": "employee",
    "subject": "psp-projects",
    "rating": 4,
    "displayName": "Pradeep Modi · Surat, India",
    "body": "Good exposure to large-scale smart-city commercial towers, institutional campuses, and precast builds, though peak shutdown or handover weeks can stretch hours. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1780876521360
  },
  {
    "id": 378,
    "authorId": "seed-emp-psp-projects-2",
    "kind": "employee",
    "subject": "psp-projects",
    "rating": 4,
    "displayName": "Sachin Mahajan · Navi Mumbai, India",
    "body": "Technical standards on smart-city commercial towers, institutional campuses, and precast builds are high, while cross-department approvals occasionally move slowly. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1767136360899
  },
  {
    "id": 379,
    "authorId": "seed-emp-psp-projects-3",
    "kind": "employee",
    "subject": "psp-projects",
    "rating": 5,
    "displayName": "Neha Shah · Gandhinagar, India",
    "body": "Strong mentorship and structured BIM/field coordination make smart-city commercial towers, institutional campuses, and precast builds rewarding to deliver. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1793688688592
  },
  {
    "id": 380,
    "authorId": "seed-emp-psp-projects-4",
    "kind": "employee",
    "subject": "psp-projects",
    "rating": 5,
    "displayName": "Gaurav Verma · Jaipur, India",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1779097112429
  },
  {
    "id": 381,
    "authorId": "seed-emp-psp-projects-5",
    "kind": "employee",
    "subject": "psp-projects",
    "rating": 4.5,
    "displayName": "Prashant Deshmukh · Gurugram, India",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1770459533968
  },
  {
    "id": 382,
    "authorId": "seed-emp-psp-projects-6",
    "kind": "employee",
    "subject": "psp-projects",
    "rating": 4,
    "displayName": "Swati Nair · Gurugram, India",
    "body": "Good exposure to large-scale smart-city commercial towers, institutional campuses, and precast builds, though peak shutdown or handover weeks can stretch hours. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1782802701606
  },
  {
    "id": 383,
    "authorId": "seed-emp-psp-projects-7",
    "kind": "employee",
    "subject": "psp-projects",
    "rating": 4,
    "displayName": "Shalini Raghavan · Kolkata, India",
    "body": "Technical standards on smart-city commercial towers, institutional campuses, and precast builds are high, while cross-department approvals occasionally move slowly. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1795796965082
  },
  {
    "id": 384,
    "authorId": "seed-emp-psp-projects-8",
    "kind": "employee",
    "subject": "psp-projects",
    "rating": 5,
    "displayName": "Ramesh Reddy · Gandhinagar, India",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1762007858165
  },
  {
    "id": 385,
    "authorId": "seed-emp-psp-projects-9",
    "kind": "employee",
    "subject": "psp-projects",
    "rating": 5,
    "displayName": "Meera Varma · Mumbai, India",
    "body": "Working on smart-city commercial towers, institutional campuses, and precast builds gives engineers genuine ownership of technical decisions and site QA. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1770615040830
  },
  {
    "id": 386,
    "authorId": "seed-emp-psp-projects-10",
    "kind": "employee",
    "subject": "psp-projects",
    "rating": 4.5,
    "displayName": "Amitabh Shinde · Mumbai, India",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1777716723082
  },
  {
    "id": 387,
    "authorId": "seed-emp-psp-projects-11",
    "kind": "employee",
    "subject": "psp-projects",
    "rating": 4.5,
    "displayName": "Nitin Gandhi · Bhopal, India",
    "body": "Strong mentorship and structured BIM/field coordination make smart-city commercial towers, institutional campuses, and precast builds rewarding to deliver. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1780707719710
  },
  {
    "id": 388,
    "authorId": "seed-emp-psp-projects-12",
    "kind": "employee",
    "subject": "psp-projects",
    "rating": 4.5,
    "displayName": "Karthik Iyer · New Delhi, India",
    "body": "Project managers back field teams on smart-city commercial towers, institutional campuses, and precast builds, keeping safety and schedule priorities aligned. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1792069880696
  },
  {
    "id": 389,
    "authorId": "seed-emp-psp-projects-13",
    "kind": "employee",
    "subject": "psp-projects",
    "rating": 4,
    "displayName": "Aarav Kumar · Dholera, India",
    "body": "Good exposure to large-scale smart-city commercial towers, institutional campuses, and precast builds, though peak shutdown or handover weeks can stretch hours. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1757337341781
  },
  {
    "id": 390,
    "authorId": "seed-emp-psp-projects-14",
    "kind": "employee",
    "subject": "psp-projects",
    "rating": 5,
    "displayName": "Harish Varma · Bhopal, India",
    "body": "Project managers back field teams on smart-city commercial towers, institutional campuses, and precast builds, keeping safety and schedule priorities aligned. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1788974624343
  },
  {
    "id": 391,
    "authorId": "seed-emp-psp-projects-15",
    "kind": "employee",
    "subject": "psp-projects",
    "rating": 4.5,
    "displayName": "Meera Das · Navi Mumbai, India",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1760938061456
  },
  {
    "id": 392,
    "authorId": "seed-emp-psp-projects-16",
    "kind": "employee",
    "subject": "psp-projects",
    "rating": 4.5,
    "displayName": "Neha Zaveri · Hyderabad, India",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1782165916871
  },
  {
    "id": 393,
    "authorId": "seed-emp-psp-projects-17",
    "kind": "employee",
    "subject": "psp-projects",
    "rating": 5,
    "displayName": "Madeline Frank · Limassol, Cyprus",
    "body": "Project managers back field teams on smart-city commercial towers, institutional campuses, and precast builds, keeping safety and schedule priorities aligned. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1782738498659
  },
  {
    "id": 394,
    "authorId": "seed-emp-psp-projects-18",
    "kind": "employee",
    "subject": "psp-projects",
    "rating": 5,
    "displayName": "Laura Beck · Jubail, Saudi Arabia",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1781844889415
  },
  {
    "id": 395,
    "authorId": "seed-emp-psp-projects-19",
    "kind": "employee",
    "subject": "psp-projects",
    "rating": 4.5,
    "displayName": "Jocelyn French · Paris, France",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1780506024101
  },
  {
    "id": 396,
    "authorId": "seed-emp-psp-projects-20",
    "kind": "employee",
    "subject": "psp-projects",
    "rating": 5,
    "displayName": "Jamie Fitzgerald · Atlanta, USA",
    "body": "Working on smart-city commercial towers, institutional campuses, and precast builds gives engineers genuine ownership of technical decisions and site QA. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1794788022554
  },
  {
    "id": 397,
    "authorId": "seed-emp-psp-projects-21",
    "kind": "employee",
    "subject": "psp-projects",
    "rating": 4.5,
    "displayName": "Marcel Bernard · Milan, Italy",
    "body": "Working on smart-city commercial towers, institutional campuses, and precast builds gives engineers genuine ownership of technical decisions and site QA. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1767773553006
  },
  {
    "id": 398,
    "authorId": "seed-emp-psp-projects-22",
    "kind": "employee",
    "subject": "psp-projects",
    "rating": 4,
    "displayName": "Aaron Cross · Abu Dhabi, UAE",
    "body": "Good exposure to large-scale smart-city commercial towers, institutional campuses, and precast builds, though peak shutdown or handover weeks can stretch hours. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1778339402956
  },
  {
    "id": 399,
    "authorId": "seed-emp-psp-projects-23",
    "kind": "employee",
    "subject": "psp-projects",
    "rating": 4.5,
    "displayName": "Julie Boone · Denver, USA",
    "body": "Project managers back field teams on smart-city commercial towers, institutional campuses, and precast builds, keeping safety and schedule priorities aligned. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1791639814242
  },
  {
    "id": 400,
    "authorId": "seed-emp-psp-projects-24",
    "kind": "employee",
    "subject": "psp-projects",
    "rating": 4.5,
    "displayName": "Marcel Friedman · Dammam, Saudi Arabia",
    "body": "Strong mentorship and structured BIM/field coordination make smart-city commercial towers, institutional campuses, and precast builds rewarding to deliver. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1779617996188
  },
  {
    "id": 401,
    "authorId": "seed-emp-itd-cementation-1",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 5,
    "displayName": "Pankaj Kapoor · Jaipur, India",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1764841444146
  },
  {
    "id": 402,
    "authorId": "seed-emp-itd-cementation-2",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 5,
    "displayName": "Akhil Chatterjee · Gandhinagar, India",
    "body": "Project managers back field teams on marine piling, breakwaters, underground metros, and port foundations, keeping safety and schedule priorities aligned. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1787668608884
  },
  {
    "id": 403,
    "authorId": "seed-emp-itd-cementation-3",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 5,
    "displayName": "Sachin Rastogi · Hyderabad, India",
    "body": "Working on marine piling, breakwaters, underground metros, and port foundations gives engineers genuine ownership of technical decisions and site QA. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1769430260050
  },
  {
    "id": 404,
    "authorId": "seed-emp-itd-cementation-4",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 5,
    "displayName": "Nandini Jha · Navi Mumbai, India",
    "body": "Working on marine piling, breakwaters, underground metros, and port foundations gives engineers genuine ownership of technical decisions and site QA. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1769058355621
  },
  {
    "id": 405,
    "authorId": "seed-emp-itd-cementation-5",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 5,
    "displayName": "Nisha Dalal · Dholera, India",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1766032852629
  },
  {
    "id": 406,
    "authorId": "seed-emp-itd-cementation-6",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 4.5,
    "displayName": "Kiran Roy · Bhopal, India",
    "body": "Strong mentorship and structured BIM/field coordination make marine piling, breakwaters, underground metros, and port foundations rewarding to deliver. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1779799624838
  },
  {
    "id": 407,
    "authorId": "seed-emp-itd-cementation-7",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 4,
    "displayName": "Akhil Banerjee · Jamnagar, India",
    "body": "Technical standards on marine piling, breakwaters, underground metros, and port foundations are high, while cross-department approvals occasionally move slowly. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1787076574226
  },
  {
    "id": 408,
    "authorId": "seed-emp-itd-cementation-8",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 4.5,
    "displayName": "Ananya Purohit · Dholera, India",
    "body": "Strong mentorship and structured BIM/field coordination make marine piling, breakwaters, underground metros, and port foundations rewarding to deliver. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1765432081896
  },
  {
    "id": 409,
    "authorId": "seed-emp-itd-cementation-9",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 5,
    "displayName": "Shalini Das · Vadodara, India",
    "body": "Strong mentorship and structured BIM/field coordination make marine piling, breakwaters, underground metros, and port foundations rewarding to deliver. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1789638183791
  },
  {
    "id": 410,
    "authorId": "seed-emp-itd-cementation-10",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 4.5,
    "displayName": "Manish Trivedi · Chennai, India",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1777797283386
  },
  {
    "id": 411,
    "authorId": "seed-emp-itd-cementation-11",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 4.5,
    "displayName": "Aarav Joshi · Gurugram, India",
    "body": "Project managers back field teams on marine piling, breakwaters, underground metros, and port foundations, keeping safety and schedule priorities aligned. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1761116268015
  },
  {
    "id": 412,
    "authorId": "seed-emp-itd-cementation-12",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 4.5,
    "displayName": "Asha Kulkarni · Noida, India",
    "body": "Strong mentorship and structured BIM/field coordination make marine piling, breakwaters, underground metros, and port foundations rewarding to deliver. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1758156541269
  },
  {
    "id": 413,
    "authorId": "seed-emp-itd-cementation-13",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 5,
    "displayName": "Ishaan Sinha · Bhopal, India",
    "body": "Strong mentorship and structured BIM/field coordination make marine piling, breakwaters, underground metros, and port foundations rewarding to deliver. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1761561485858
  },
  {
    "id": 414,
    "authorId": "seed-emp-itd-cementation-14",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 5,
    "displayName": "Vidya Naidu · Gurugram, India",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1765359539558
  },
  {
    "id": 415,
    "authorId": "seed-emp-itd-cementation-15",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 5,
    "displayName": "Nikhil Kumar · Gandhinagar, India",
    "body": "Working on marine piling, breakwaters, underground metros, and port foundations gives engineers genuine ownership of technical decisions and site QA. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1786328184011
  },
  {
    "id": 416,
    "authorId": "seed-emp-itd-cementation-16",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 4.5,
    "displayName": "Shalini Shinde · Navi Mumbai, India",
    "body": "Project managers back field teams on marine piling, breakwaters, underground metros, and port foundations, keeping safety and schedule priorities aligned. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1762963855276
  },
  {
    "id": 417,
    "authorId": "seed-emp-itd-cementation-17",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 4.5,
    "displayName": "Aarav Chawla · Noida, India",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1760529267253
  },
  {
    "id": 418,
    "authorId": "seed-emp-itd-cementation-18",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 4.5,
    "displayName": "Priya Kadam · Kolkata, India",
    "body": "Project managers back field teams on marine piling, breakwaters, underground metros, and port foundations, keeping safety and schedule priorities aligned. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1784685776430
  },
  {
    "id": 419,
    "authorId": "seed-emp-itd-cementation-19",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 4.5,
    "displayName": "Cristina Fernandez · Paris, France",
    "body": "Strong mentorship and structured BIM/field coordination make marine piling, breakwaters, underground metros, and port foundations rewarding to deliver. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1760320999973
  },
  {
    "id": 420,
    "authorId": "seed-emp-itd-cementation-20",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 5,
    "displayName": "Helena Beltran · Warsaw, Poland",
    "body": "Strong mentorship and structured BIM/field coordination make marine piling, breakwaters, underground metros, and port foundations rewarding to deliver. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1782476684134
  },
  {
    "id": 421,
    "authorId": "seed-emp-itd-cementation-21",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 5,
    "displayName": "Omar Dominguez · Seattle, USA",
    "body": "Strong mentorship and structured BIM/field coordination make marine piling, breakwaters, underground metros, and port foundations rewarding to deliver. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1757163160917
  },
  {
    "id": 422,
    "authorId": "seed-emp-itd-cementation-22",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 5,
    "displayName": "Shane Hood · Milan, Italy",
    "body": "Working on marine piling, breakwaters, underground metros, and port foundations gives engineers genuine ownership of technical decisions and site QA. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1794368667342
  },
  {
    "id": 423,
    "authorId": "seed-emp-itd-cementation-23",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 4.5,
    "displayName": "William Dominguez · Lyon, France",
    "body": "Strong mentorship and structured BIM/field coordination make marine piling, breakwaters, underground metros, and port foundations rewarding to deliver. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1765488483049
  },
  {
    "id": 424,
    "authorId": "seed-emp-itd-cementation-24",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 4,
    "displayName": "Sophia Douglas · Dubai, UAE",
    "body": "Good exposure to large-scale marine piling, breakwaters, underground metros, and port foundations, though peak shutdown or handover weeks can stretch hours. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1782459906033
  },
  {
    "id": 425,
    "authorId": "seed-emp-itd-cementation-25",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 4,
    "displayName": "Adam Conway · London, UK",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1795075669580
  },
  {
    "id": 426,
    "authorId": "seed-emp-itd-cementation-26",
    "kind": "employee",
    "subject": "itd-cementation",
    "rating": 4,
    "displayName": "Harrison Hunter · Dubai, UAE",
    "body": "Good exposure to large-scale marine piling, breakwaters, underground metros, and port foundations, though peak shutdown or handover weeks can stretch hours. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1788936110319
  },
  {
    "id": 427,
    "authorId": "seed-emp-j-kumar-1",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 4.5,
    "displayName": "Vivek Panchal · Indore, India",
    "body": "Project managers back field teams on elevated expressways, urban flyovers, and segmental bridge corridors, keeping safety and schedule priorities aligned. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1773696483804
  },
  {
    "id": 428,
    "authorId": "seed-emp-j-kumar-2",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 5,
    "displayName": "Rakesh Shetty · Kochi, India",
    "body": "Project managers back field teams on elevated expressways, urban flyovers, and segmental bridge corridors, keeping safety and schedule priorities aligned. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1771124062956
  },
  {
    "id": 429,
    "authorId": "seed-emp-j-kumar-3",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 4.5,
    "displayName": "Dinesh Menon · Palghar, India",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1783992783332
  },
  {
    "id": 430,
    "authorId": "seed-emp-j-kumar-4",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 5,
    "displayName": "Vaibhav Sen · Sanand, India",
    "body": "Working on elevated expressways, urban flyovers, and segmental bridge corridors gives engineers genuine ownership of technical decisions and site QA. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1769435437220
  },
  {
    "id": 431,
    "authorId": "seed-emp-j-kumar-5",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 4,
    "displayName": "Rajesh Goswami · Visakhapatnam, India",
    "body": "Good exposure to large-scale elevated expressways, urban flyovers, and segmental bridge corridors, though peak shutdown or handover weeks can stretch hours. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1769116387624
  },
  {
    "id": 432,
    "authorId": "seed-emp-j-kumar-6",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 5,
    "displayName": "Pranav Shah · Mumbai, India",
    "body": "Strong mentorship and structured BIM/field coordination make elevated expressways, urban flyovers, and segmental bridge corridors rewarding to deliver. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1760981938962
  },
  {
    "id": 433,
    "authorId": "seed-emp-j-kumar-7",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 4.5,
    "displayName": "Manish Kadam · Kochi, India",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1768165437114
  },
  {
    "id": 434,
    "authorId": "seed-emp-j-kumar-8",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 5,
    "displayName": "Prashant Narang · Chennai, India",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1765841856270
  },
  {
    "id": 435,
    "authorId": "seed-emp-j-kumar-9",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 4.5,
    "displayName": "Arvind Mukherjee · Ahmedabad, India",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1770491732609
  },
  {
    "id": 436,
    "authorId": "seed-emp-j-kumar-10",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 4.5,
    "displayName": "Arvind Vyas · Palghar, India",
    "body": "Working on elevated expressways, urban flyovers, and segmental bridge corridors gives engineers genuine ownership of technical decisions and site QA. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1785774503568
  },
  {
    "id": 437,
    "authorId": "seed-emp-j-kumar-11",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 4.5,
    "displayName": "Nisha Chawla · Jaipur, India",
    "body": "Working on elevated expressways, urban flyovers, and segmental bridge corridors gives engineers genuine ownership of technical decisions and site QA. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1794819562606
  },
  {
    "id": 438,
    "authorId": "seed-emp-j-kumar-12",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 4.5,
    "displayName": "Nisha Roy · Gurugram, India",
    "body": "Strong mentorship and structured BIM/field coordination make elevated expressways, urban flyovers, and segmental bridge corridors rewarding to deliver. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1767116032082
  },
  {
    "id": 439,
    "authorId": "seed-emp-j-kumar-13",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 4.5,
    "displayName": "Mukesh Shetty · Gurugram, India",
    "body": "Project managers back field teams on elevated expressways, urban flyovers, and segmental bridge corridors, keeping safety and schedule priorities aligned. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1757955024644
  },
  {
    "id": 440,
    "authorId": "seed-emp-j-kumar-14",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 5,
    "displayName": "Tanvi Naidu · Dholera, India",
    "body": "Working on elevated expressways, urban flyovers, and segmental bridge corridors gives engineers genuine ownership of technical decisions and site QA. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1778947122733
  },
  {
    "id": 441,
    "authorId": "seed-emp-j-kumar-15",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 4,
    "displayName": "Pradeep Tiwari · Chennai, India",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1791343592690
  },
  {
    "id": 442,
    "authorId": "seed-emp-j-kumar-16",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 5,
    "displayName": "Madhav Shinde · Pune, India",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1760816444713
  },
  {
    "id": 443,
    "authorId": "seed-emp-j-kumar-17",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 4,
    "displayName": "Rajesh Agarwal · Visakhapatnam, India",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1786839362017
  },
  {
    "id": 444,
    "authorId": "seed-emp-j-kumar-18",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 5,
    "displayName": "Pooja Iyer · Mumbai, India",
    "body": "Strong mentorship and structured BIM/field coordination make elevated expressways, urban flyovers, and segmental bridge corridors rewarding to deliver. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1773939932815
  },
  {
    "id": 445,
    "authorId": "seed-emp-j-kumar-19",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 5,
    "displayName": "Rahul Kulkarni · Noida, India",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1788566630477
  },
  {
    "id": 446,
    "authorId": "seed-emp-j-kumar-20",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 5,
    "displayName": "Joanna Harrington · Denver, USA",
    "body": "Site leadership invests in proper tooling, crane planning, and clear daily shift handovers. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1767029998594
  },
  {
    "id": 447,
    "authorId": "seed-emp-j-kumar-21",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 4.5,
    "displayName": "Sarah Harmon · Barcelona, Spain",
    "body": "Strong mentorship and structured BIM/field coordination make elevated expressways, urban flyovers, and segmental bridge corridors rewarding to deliver. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1792248256069
  },
  {
    "id": 448,
    "authorId": "seed-emp-j-kumar-22",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 5,
    "displayName": "Ingrid Burns · Barcelona, Spain",
    "body": "Strong mentorship and structured BIM/field coordination make elevated expressways, urban flyovers, and segmental bridge corridors rewarding to deliver. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1788284857224
  },
  {
    "id": 449,
    "authorId": "seed-emp-j-kumar-23",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 4,
    "displayName": "Tracey Duffy · Limassol, Cyprus",
    "body": "Solid compensation and safety culture, with normal travel demands expected on mega-projects. Subcontractor coordination meetings stay focused on practical field solutions.",
    "updatedAt": 1759861087305
  },
  {
    "id": 450,
    "authorId": "seed-emp-j-kumar-24",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 4,
    "displayName": "Ross Craig · Maputo, Mozambique",
    "body": "Technical standards on elevated expressways, urban flyovers, and segmental bridge corridors are high, while cross-department approvals occasionally move slowly. Internal mobility between regional project packages is well supported.",
    "updatedAt": 1787151979477
  },
  {
    "id": 451,
    "authorId": "seed-emp-j-kumar-25",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 5,
    "displayName": "Brandon Alvarez · Limassol, Cyprus",
    "body": "Working on elevated expressways, urban flyovers, and segmental bridge corridors gives engineers genuine ownership of technical decisions and site QA. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1785596188899
  },
  {
    "id": 452,
    "authorId": "seed-emp-j-kumar-26",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 4,
    "displayName": "Kelly Foster · Melbourne, Australia",
    "body": "Good exposure to large-scale elevated expressways, urban flyovers, and segmental bridge corridors, though peak shutdown or handover weeks can stretch hours. Safety leadership empowers any crew member to pause work if conditions look unsafe.",
    "updatedAt": 1796057385521
  },
  {
    "id": 453,
    "authorId": "seed-emp-j-kumar-27",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 3,
    "displayName": "Enrique Irwin · Rome, Italy",
    "body": "Valuable experience in elevated expressways, urban flyovers, and segmental bridge corridors, but shift handovers and resource planning needed tighter balance. Documentation and lessons-learned reviews help new engineers ramp up quickly.",
    "updatedAt": 1759640689573
  },
  {
    "id": 454,
    "authorId": "seed-emp-j-kumar-28",
    "kind": "employee",
    "subject": "j-kumar",
    "rating": 4.5,
    "displayName": "Benjamin Chase · Dallas, USA",
    "body": "Working on elevated expressways, urban flyovers, and segmental bridge corridors gives engineers genuine ownership of technical decisions and site QA. QA/QC checklists and toolbox talks are taken seriously at every level.",
    "updatedAt": 1789450284462
  },
  {
    "id": 455,
    "authorId": "seed-cust-tata-semiconductor-dholera-1",
    "kind": "customer",
    "subject": "tata-semiconductor-dholera",
    "rating": 5,
    "displayName": "Aditya Ghosh · Mumbai, India",
    "body": "Deliverables for sub-fab waffle slab vibration control cleared third-party inspection on the first pass. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1788691472115
  },
  {
    "id": 456,
    "authorId": "seed-cust-tata-semiconductor-dholera-2",
    "kind": "customer",
    "subject": "tata-semiconductor-dholera",
    "rating": 4.5,
    "displayName": "Sandeep Sahoo · Kochi, India",
    "body": "Field execution on heavy crane logistics across the 28-hectare fab footprint met our engineering tolerances without major rework. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1793547014089
  },
  {
    "id": 457,
    "authorId": "seed-cust-tata-semiconductor-dholera-3",
    "kind": "customer",
    "subject": "tata-semiconductor-dholera",
    "rating": 4,
    "displayName": "Nisha Mehta · Indore, India",
    "body": "Contractor teams managed sub-fab waffle slab vibration control reliably once early procurement bottlenecks were cleared. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1774972217935
  },
  {
    "id": 458,
    "authorId": "seed-cust-tata-semiconductor-dholera-4",
    "kind": "customer",
    "subject": "tata-semiconductor-dholera",
    "rating": 5,
    "displayName": "Harish Vyas · Indore, India",
    "body": "Project controls around structural steel erection tolerances and QA sign-offs kept milestones transparent for client stakeholders. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1791853136053
  },
  {
    "id": 459,
    "authorId": "seed-cust-tata-semiconductor-dholera-5",
    "kind": "customer",
    "subject": "tata-semiconductor-dholera",
    "rating": 5,
    "displayName": "Akhil Sharma · Sanand, India",
    "body": "Coordination during structural steel erection tolerances and QA sign-offs stood out compared to similar-scale builds in Dholera, Gujarat. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1757134515870
  },
  {
    "id": 460,
    "authorId": "seed-cust-tata-semiconductor-dholera-6",
    "kind": "customer",
    "subject": "tata-semiconductor-dholera",
    "rating": 4,
    "displayName": "Sandeep Mahajan · Indore, India",
    "body": "Documentation for structural steel erection tolerances and QA sign-offs was thorough, even when site access windows tightened. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1767489973067
  },
  {
    "id": 461,
    "authorId": "seed-cust-tata-semiconductor-dholera-7",
    "kind": "customer",
    "subject": "tata-semiconductor-dholera",
    "rating": 5,
    "displayName": "Vikram Venkataraman · Dholera, India",
    "body": "Project controls around heavy crane logistics across the 28-hectare fab footprint kept milestones transparent for client stakeholders. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1793404580678
  },
  {
    "id": 462,
    "authorId": "seed-cust-tata-semiconductor-dholera-8",
    "kind": "customer",
    "subject": "tata-semiconductor-dholera",
    "rating": 5,
    "displayName": "Arjun Rao · Navi Mumbai, India",
    "body": "Coordination during Dholera SIR monsoon drainage and soil stabilization stood out compared to similar-scale builds in Dholera, Gujarat. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1779365313831
  },
  {
    "id": 463,
    "authorId": "seed-cust-tata-semiconductor-dholera-9",
    "kind": "customer",
    "subject": "tata-semiconductor-dholera",
    "rating": 5,
    "displayName": "Arvind Purohit · Visakhapatnam, India",
    "body": "Deliverables for heavy crane logistics across the 28-hectare fab footprint cleared third-party inspection on the first pass. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1756921622769
  },
  {
    "id": 464,
    "authorId": "seed-cust-tata-semiconductor-dholera-10",
    "kind": "customer",
    "subject": "tata-semiconductor-dholera",
    "rating": 5,
    "displayName": "Priya Rastogi · Palghar, India",
    "body": "Coordination during heavy crane logistics across the 28-hectare fab footprint stood out compared to similar-scale builds in Dholera, Gujarat. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1773195673184
  },
  {
    "id": 465,
    "authorId": "seed-cust-tata-semiconductor-dholera-11",
    "kind": "customer",
    "subject": "tata-semiconductor-dholera",
    "rating": 5,
    "displayName": "Ravi Purohit · Bhopal, India",
    "body": "Commissioning teams handled sub-fab waffle slab vibration control with strong QA documentation and safety discipline. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1758804157867
  },
  {
    "id": 466,
    "authorId": "seed-cust-tata-semiconductor-dholera-12",
    "kind": "customer",
    "subject": "tata-semiconductor-dholera",
    "rating": 4.5,
    "displayName": "Jerome Fuentes · Limassol, Cyprus",
    "body": "Field execution on chemical delivery yard containment and fire-life safety systems met our engineering tolerances without major rework. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1765643898347
  },
  {
    "id": 467,
    "authorId": "seed-cust-tata-semiconductor-dholera-13",
    "kind": "customer",
    "subject": "tata-semiconductor-dholera",
    "rating": 5,
    "displayName": "Lucia Fry · Atlanta, USA",
    "body": "Field execution on chemical delivery yard containment and fire-life safety systems met our engineering tolerances without major rework. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1763370231396
  },
  {
    "id": 468,
    "authorId": "seed-cust-tata-semiconductor-dholera-14",
    "kind": "customer",
    "subject": "tata-semiconductor-dholera",
    "rating": 4,
    "displayName": "Ronald Colon · Madrid, Spain",
    "body": "Technical quality on heavy crane logistics across the 28-hectare fab footprint met specification, with minor weather-related float adjustments. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1782535839675
  },
  {
    "id": 469,
    "authorId": "seed-cust-tata-semiconductor-dholera-15",
    "kind": "customer",
    "subject": "tata-semiconductor-dholera",
    "rating": 4.5,
    "displayName": "Nicole Glover · Rome, Italy",
    "body": "Commissioning teams handled Tata Projects and Clark Construction interface management with strong QA documentation and safety discipline. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1757455183407
  },
  {
    "id": 470,
    "authorId": "seed-cust-tata-semiconductor-dholera-16",
    "kind": "customer",
    "subject": "tata-semiconductor-dholera",
    "rating": 3,
    "displayName": "Mariana Bowman · Amsterdam, Netherlands",
    "body": "Supply-chain lead times impacted heavy crane logistics across the 28-hectare fab footprint, creating noticeable pressure during peak site mobilization. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1767726990608
  },
  {
    "id": 471,
    "authorId": "seed-cust-tata-semiconductor-dholera-17",
    "kind": "customer",
    "subject": "tata-semiconductor-dholera",
    "rating": 4,
    "displayName": "Helena Crawford · Lyon, France",
    "body": "Contractor teams managed Tata Projects and Clark Construction interface management reliably once early procurement bottlenecks were cleared. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1787075135251
  },
  {
    "id": 472,
    "authorId": "seed-cust-agratas-gigafactory-sanand-1",
    "kind": "customer",
    "subject": "agratas-gigafactory-sanand",
    "rating": 5,
    "displayName": "Pankaj Rastogi · Indore, India",
    "body": "Coordination during 24,000-tonne structural steel frame erection stood out compared to similar-scale builds in Sanand, Gujarat. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1794631883281
  },
  {
    "id": 473,
    "authorId": "seed-cust-agratas-gigafactory-sanand-2",
    "kind": "customer",
    "subject": "agratas-gigafactory-sanand",
    "rating": 5,
    "displayName": "Pooja Jha · New Delhi, India",
    "body": "Field execution on cell formation hall floor flatness and heavy equipment pads met our engineering tolerances without major rework. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1789585686102
  },
  {
    "id": 474,
    "authorId": "seed-cust-agratas-gigafactory-sanand-3",
    "kind": "customer",
    "subject": "agratas-gigafactory-sanand",
    "rating": 4.5,
    "displayName": "Nisha Subramanian · Jaipur, India",
    "body": "Field execution on schedule recovery across the 105,000 m² Phase 1 footprint met our engineering tolerances without major rework. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1772493737026
  },
  {
    "id": 475,
    "authorId": "seed-cust-agratas-gigafactory-sanand-4",
    "kind": "customer",
    "subject": "agratas-gigafactory-sanand",
    "rating": 4.5,
    "displayName": "Naveen Kadam · Gandhinagar, India",
    "body": "Coordination during EPC coordination between Tata Projects and structural trades stood out compared to similar-scale builds in Sanand, Gujarat. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1786812254376
  },
  {
    "id": 476,
    "authorId": "seed-cust-agratas-gigafactory-sanand-5",
    "kind": "customer",
    "subject": "agratas-gigafactory-sanand",
    "rating": 5,
    "displayName": "Vidya Gokhale · Sanand, India",
    "body": "Commissioning teams handled schedule recovery across the 105,000 m² Phase 1 footprint with strong QA documentation and safety discipline. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1763693507408
  },
  {
    "id": 477,
    "authorId": "seed-cust-agratas-gigafactory-sanand-6",
    "kind": "customer",
    "subject": "agratas-gigafactory-sanand",
    "rating": 5,
    "displayName": "Vaibhav Agarwal · Vadodara, India",
    "body": "Coordination during dry-room dehumidification envelope and vapor barriers stood out compared to similar-scale builds in Sanand, Gujarat. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1788911474903
  },
  {
    "id": 478,
    "authorId": "seed-cust-agratas-gigafactory-sanand-7",
    "kind": "customer",
    "subject": "agratas-gigafactory-sanand",
    "rating": 4.5,
    "displayName": "Ishaan Joshi · Bengaluru, India",
    "body": "Coordination during dry-room dehumidification envelope and vapor barriers stood out compared to similar-scale builds in Sanand, Gujarat. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1794360324666
  },
  {
    "id": 479,
    "authorId": "seed-cust-agratas-gigafactory-sanand-8",
    "kind": "customer",
    "subject": "agratas-gigafactory-sanand",
    "rating": 4,
    "displayName": "Kalyani Dutta · Indore, India",
    "body": "Technical quality on cell formation hall floor flatness and heavy equipment pads met specification, with minor weather-related float adjustments. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1787590327997
  },
  {
    "id": 480,
    "authorId": "seed-cust-agratas-gigafactory-sanand-9",
    "kind": "customer",
    "subject": "agratas-gigafactory-sanand",
    "rating": 4,
    "displayName": "Arvind Bhatia · Indore, India",
    "body": "Technical quality on schedule recovery across the 105,000 m² Phase 1 footprint met specification, with minor weather-related float adjustments. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1762842405746
  },
  {
    "id": 481,
    "authorId": "seed-cust-agratas-gigafactory-sanand-10",
    "kind": "customer",
    "subject": "agratas-gigafactory-sanand",
    "rating": 5,
    "displayName": "Trevor Dunn · Seattle, USA",
    "body": "Project controls around Sanand industrial park utility corridor tie-ins kept milestones transparent for client stakeholders. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1788407261866
  },
  {
    "id": 482,
    "authorId": "seed-cust-agratas-gigafactory-sanand-11",
    "kind": "customer",
    "subject": "agratas-gigafactory-sanand",
    "rating": 5,
    "displayName": "Roland French · Dallas, USA",
    "body": "Commissioning teams handled electrolyte storage containment and hazard zoning with strong QA documentation and safety discipline. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1764014714921
  },
  {
    "id": 483,
    "authorId": "seed-cust-agratas-gigafactory-sanand-12",
    "kind": "customer",
    "subject": "agratas-gigafactory-sanand",
    "rating": 4.5,
    "displayName": "Sophie Clark · Sydney, Australia",
    "body": "Commissioning teams handled 24,000-tonne structural steel frame erection with strong QA documentation and safety discipline. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1764672471877
  },
  {
    "id": 484,
    "authorId": "seed-cust-agratas-gigafactory-sanand-13",
    "kind": "customer",
    "subject": "agratas-gigafactory-sanand",
    "rating": 4,
    "displayName": "Karl Diaz · Katowice, Poland",
    "body": "Documentation for 24,000-tonne structural steel frame erection was thorough, even when site access windows tightened. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1773043888740
  },
  {
    "id": 485,
    "authorId": "seed-cust-agratas-gigafactory-sanand-14",
    "kind": "customer",
    "subject": "agratas-gigafactory-sanand",
    "rating": 3.5,
    "displayName": "Tyler Holt · Dallas, USA",
    "body": "Overall delivery of schedule recovery across the 105,000 m² Phase 1 footprint was solid, though interface handoffs in Sanand, Gujarat took extra review cycles. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1781221642062
  },
  {
    "id": 486,
    "authorId": "seed-cust-jamnagar-refinery-expansion-1",
    "kind": "customer",
    "subject": "jamnagar-refinery-expansion",
    "rating": 4.5,
    "displayName": "Rakesh Chauhan · Vadodara, India",
    "body": "Commissioning teams handled heavy vessel rigging and modular piperack installation with strong QA documentation and safety discipline. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1758325329484
  },
  {
    "id": 487,
    "authorId": "seed-cust-jamnagar-refinery-expansion-2",
    "kind": "customer",
    "subject": "jamnagar-refinery-expansion",
    "rating": 4,
    "displayName": "Meera Malhotra · Vadodara, India",
    "body": "Technical quality on heavy vessel rigging and modular piperack installation met specification, with minor weather-related float adjustments. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1782694368807
  },
  {
    "id": 488,
    "authorId": "seed-cust-jamnagar-refinery-expansion-3",
    "kind": "customer",
    "subject": "jamnagar-refinery-expansion",
    "rating": 5,
    "displayName": "Nandini Chatterjee · Navi Mumbai, India",
    "body": "Coordination during petrochemical turnaround safety and permit-to-work discipline stood out compared to similar-scale builds in Jamnagar, Gujarat. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1790999137221
  },
  {
    "id": 489,
    "authorId": "seed-cust-jamnagar-refinery-expansion-4",
    "kind": "customer",
    "subject": "jamnagar-refinery-expansion",
    "rating": 4,
    "displayName": "Mukesh Jha · Surat, India",
    "body": "Technical quality on coke gasification and paraxylene unit civil foundations met specification, with minor weather-related float adjustments. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1787621630683
  },
  {
    "id": 490,
    "authorId": "seed-cust-jamnagar-refinery-expansion-5",
    "kind": "customer",
    "subject": "jamnagar-refinery-expansion",
    "rating": 4.5,
    "displayName": "Prashant Subramanian · Visakhapatnam, India",
    "body": "Deliverables for petrochemical turnaround safety and permit-to-work discipline cleared third-party inspection on the first pass. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1772867446467
  },
  {
    "id": 491,
    "authorId": "seed-cust-jamnagar-refinery-expansion-6",
    "kind": "customer",
    "subject": "jamnagar-refinery-expansion",
    "rating": 5,
    "displayName": "Rajesh Kapoor · Mumbai, India",
    "body": "Field execution on coke gasification and paraxylene unit civil foundations met our engineering tolerances without major rework. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1782106801260
  },
  {
    "id": 492,
    "authorId": "seed-cust-jamnagar-refinery-expansion-7",
    "kind": "customer",
    "subject": "jamnagar-refinery-expansion",
    "rating": 4.5,
    "displayName": "Priya Goswami · Visakhapatnam, India",
    "body": "Commissioning teams handled coke gasification and paraxylene unit civil foundations with strong QA documentation and safety discipline. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1760230754051
  },
  {
    "id": 493,
    "authorId": "seed-cust-jamnagar-refinery-expansion-8",
    "kind": "customer",
    "subject": "jamnagar-refinery-expansion",
    "rating": 4.5,
    "displayName": "Kunal Bhattacharya · Visakhapatnam, India",
    "body": "Field execution on desalination and seawater cooling intake interfaces met our engineering tolerances without major rework. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1767461427247
  },
  {
    "id": 494,
    "authorId": "seed-cust-jamnagar-refinery-expansion-9",
    "kind": "customer",
    "subject": "jamnagar-refinery-expansion",
    "rating": 5,
    "displayName": "Karthik Das · Chennai, India",
    "body": "Project controls around heavy vessel rigging and modular piperack installation kept milestones transparent for client stakeholders. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1766017926380
  },
  {
    "id": 495,
    "authorId": "seed-cust-jamnagar-refinery-expansion-10",
    "kind": "customer",
    "subject": "jamnagar-refinery-expansion",
    "rating": 5,
    "displayName": "Ishaan Ghosh · Hyderabad, India",
    "body": "Deliverables for heavy vessel rigging and modular piperack installation cleared third-party inspection on the first pass. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1794697614657
  },
  {
    "id": 496,
    "authorId": "seed-cust-jamnagar-refinery-expansion-11",
    "kind": "customer",
    "subject": "jamnagar-refinery-expansion",
    "rating": 4.5,
    "displayName": "Santiago Grimes · Melbourne, Australia",
    "body": "Project controls around desalination and seawater cooling intake interfaces kept milestones transparent for client stakeholders. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1766969068320
  },
  {
    "id": 497,
    "authorId": "seed-cust-jamnagar-refinery-expansion-12",
    "kind": "customer",
    "subject": "jamnagar-refinery-expansion",
    "rating": 5,
    "displayName": "Frederick Davis · Tokyo, Japan",
    "body": "Deliverables for desalination and seawater cooling intake interfaces cleared third-party inspection on the first pass. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1771498270500
  },
  {
    "id": 498,
    "authorId": "seed-cust-jamnagar-refinery-expansion-13",
    "kind": "customer",
    "subject": "jamnagar-refinery-expansion",
    "rating": 5,
    "displayName": "Sarah Kim · Washington, USA",
    "body": "Field execution on desalination and seawater cooling intake interfaces met our engineering tolerances without major rework. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1760136476253
  },
  {
    "id": 499,
    "authorId": "seed-cust-jamnagar-refinery-expansion-14",
    "kind": "customer",
    "subject": "jamnagar-refinery-expansion",
    "rating": 4,
    "displayName": "Nathan Huff · Washington, USA",
    "body": "Technical quality on brownfield tie-in scheduling around live refining units met specification, with minor weather-related float adjustments. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1776510546912
  },
  {
    "id": 500,
    "authorId": "seed-cust-jamnagar-refinery-expansion-15",
    "kind": "customer",
    "subject": "jamnagar-refinery-expansion",
    "rating": 4.5,
    "displayName": "Khalid Franklin · Dallas, USA",
    "body": "Coordination during brownfield tie-in scheduling around live refining units stood out compared to similar-scale builds in Jamnagar, Gujarat. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1795702866351
  },
  {
    "id": 501,
    "authorId": "seed-cust-jamnagar-refinery-expansion-16",
    "kind": "customer",
    "subject": "jamnagar-refinery-expansion",
    "rating": 3.5,
    "displayName": "Taylor Fitzgerald · Rotterdam, Netherlands",
    "body": "Documentation for petrochemical turnaround safety and permit-to-work discipline was thorough, even when site access windows tightened. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1756881018694
  },
  {
    "id": 502,
    "authorId": "seed-cust-gift-city-gujarat-1",
    "kind": "customer",
    "subject": "gift-city-gujarat",
    "rating": 4,
    "displayName": "Nitin Agarwal · Gandhinagar, India",
    "body": "Overall delivery of district cooling plant and underground utility tunnel integration was solid, though interface handoffs in GIFT City, Gujarat took extra review cycles. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1793383599489
  },
  {
    "id": 503,
    "authorId": "seed-cust-gift-city-gujarat-2",
    "kind": "customer",
    "subject": "gift-city-gujarat",
    "rating": 4.5,
    "displayName": "Gayatri Modi · Vadodara, India",
    "body": "Project controls around IFSC tower structural concrete pours and curing logs kept milestones transparent for client stakeholders. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1791300082488
  },
  {
    "id": 504,
    "authorId": "seed-cust-gift-city-gujarat-3",
    "kind": "customer",
    "subject": "gift-city-gujarat",
    "rating": 4,
    "displayName": "Vaibhav Shetty · Gandhinagar, India",
    "body": "Technical quality on district cooling plant and underground utility tunnel integration met specification, with minor weather-related float adjustments. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1772273059205
  },
  {
    "id": 505,
    "authorId": "seed-cust-gift-city-gujarat-4",
    "kind": "customer",
    "subject": "gift-city-gujarat",
    "rating": 4.5,
    "displayName": "Santosh Kapoor · Palghar, India",
    "body": "Project controls around automated solid-waste pneumatic collection interfaces kept milestones transparent for client stakeholders. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1768682672836
  },
  {
    "id": 506,
    "authorId": "seed-cust-gift-city-gujarat-5",
    "kind": "customer",
    "subject": "gift-city-gujarat",
    "rating": 5,
    "displayName": "Mihir Vyas · Jaipur, India",
    "body": "Coordination during multi-developer traffic and material-hoist coordination stood out compared to similar-scale builds in GIFT City, Gujarat. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1777928308757
  },
  {
    "id": 507,
    "authorId": "seed-cust-gift-city-gujarat-6",
    "kind": "customer",
    "subject": "gift-city-gujarat",
    "rating": 5,
    "displayName": "Ravi Shinde · Mumbai, India",
    "body": "Project controls around automated solid-waste pneumatic collection interfaces kept milestones transparent for client stakeholders. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1789029832890
  },
  {
    "id": 508,
    "authorId": "seed-cust-gift-city-gujarat-7",
    "kind": "customer",
    "subject": "gift-city-gujarat",
    "rating": 5,
    "displayName": "Kunal Panchal · Visakhapatnam, India",
    "body": "Coordination during smart grid redundancy and basement waterproofing stood out compared to similar-scale builds in GIFT City, Gujarat. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1764212388591
  },
  {
    "id": 509,
    "authorId": "seed-cust-gift-city-gujarat-8",
    "kind": "customer",
    "subject": "gift-city-gujarat",
    "rating": 4,
    "displayName": "Rakesh Venkataraman · Vadodara, India",
    "body": "Overall delivery of district cooling plant and underground utility tunnel integration was solid, though interface handoffs in GIFT City, Gujarat took extra review cycles. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1775144056106
  },
  {
    "id": 510,
    "authorId": "seed-cust-gift-city-gujarat-9",
    "kind": "customer",
    "subject": "gift-city-gujarat",
    "rating": 5,
    "displayName": "Saeed Kim · Jubail, Saudi Arabia",
    "body": "Coordination during automated solid-waste pneumatic collection interfaces stood out compared to similar-scale builds in GIFT City, Gujarat. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1768358515028
  },
  {
    "id": 511,
    "authorId": "seed-cust-gift-city-gujarat-10",
    "kind": "customer",
    "subject": "gift-city-gujarat",
    "rating": 4,
    "displayName": "Francisco Coleman · Seoul, South Korea",
    "body": "Documentation for district cooling plant and underground utility tunnel integration was thorough, even when site access windows tightened. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1761853423140
  },
  {
    "id": 512,
    "authorId": "seed-cust-gift-city-gujarat-11",
    "kind": "customer",
    "subject": "gift-city-gujarat",
    "rating": 4,
    "displayName": "Howard Brooks · Milan, Italy",
    "body": "Overall delivery of district cooling plant and underground utility tunnel integration was solid, though interface handoffs in GIFT City, Gujarat took extra review cycles. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1771986899227
  },
  {
    "id": 513,
    "authorId": "seed-cust-gift-city-gujarat-12",
    "kind": "customer",
    "subject": "gift-city-gujarat",
    "rating": 5,
    "displayName": "Clara Johnston · Abu Dhabi, UAE",
    "body": "Project controls around automated solid-waste pneumatic collection interfaces kept milestones transparent for client stakeholders. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1779692524381
  },
  {
    "id": 514,
    "authorId": "seed-cust-gift-city-gujarat-13",
    "kind": "customer",
    "subject": "gift-city-gujarat",
    "rating": 4.5,
    "displayName": "Stuart Klein · New York, USA",
    "body": "Project controls around IFSC tower structural concrete pours and curing logs kept milestones transparent for client stakeholders. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1772853895001
  },
  {
    "id": 515,
    "authorId": "seed-cust-bharatmala-pariyojana-1",
    "kind": "customer",
    "subject": "bharatmala-pariyojana",
    "rating": 4.5,
    "displayName": "Sachin Gandhi · Pune, India",
    "body": "Project controls around continuous slip-form PQC concrete paving quality kept milestones transparent for client stakeholders. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1783452897373
  },
  {
    "id": 516,
    "authorId": "seed-cust-bharatmala-pariyojana-2",
    "kind": "customer",
    "subject": "bharatmala-pariyojana",
    "rating": 4,
    "displayName": "Divya Jha · Palghar, India",
    "body": "Overall delivery of continuous slip-form PQC concrete paving quality was solid, though interface handoffs in Pan-India Highway Corridors took extra review cycles. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1786706678314
  },
  {
    "id": 517,
    "authorId": "seed-cust-bharatmala-pariyojana-3",
    "kind": "customer",
    "subject": "bharatmala-pariyojana",
    "rating": 4.5,
    "displayName": "Ashwin Kulkarni · Hyderabad, India",
    "body": "Commissioning teams handled EPC and HAM milestone tracking across state borders with strong QA documentation and safety discipline. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1768583190857
  },
  {
    "id": 518,
    "authorId": "seed-cust-bharatmala-pariyojana-4",
    "kind": "customer",
    "subject": "bharatmala-pariyojana",
    "rating": 5,
    "displayName": "Rashmi Wagh · Palghar, India",
    "body": "Deliverables for EPC and HAM milestone tracking across state borders cleared third-party inspection on the first pass. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1774126692015
  },
  {
    "id": 519,
    "authorId": "seed-cust-bharatmala-pariyojana-5",
    "kind": "customer",
    "subject": "bharatmala-pariyojana",
    "rating": 4.5,
    "displayName": "Sanjay Bhatia · Indore, India",
    "body": "Coordination during continuous slip-form PQC concrete paving quality stood out compared to similar-scale builds in Pan-India Highway Corridors. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1768050523916
  },
  {
    "id": 520,
    "authorId": "seed-cust-bharatmala-pariyojana-6",
    "kind": "customer",
    "subject": "bharatmala-pariyojana",
    "rating": 5,
    "displayName": "Arvind Mahajan · Pune, India",
    "body": "Commissioning teams handled bridge approach settlement control and drainage culverts with strong QA documentation and safety discipline. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1756980166090
  },
  {
    "id": 521,
    "authorId": "seed-cust-bharatmala-pariyojana-7",
    "kind": "customer",
    "subject": "bharatmala-pariyojana",
    "rating": 5,
    "displayName": "Nitin Chawla · Noida, India",
    "body": "Project controls around highway safety barriers, signage, and night-shift illumination kept milestones transparent for client stakeholders. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1767614500749
  },
  {
    "id": 522,
    "authorId": "seed-cust-bharatmala-pariyojana-8",
    "kind": "customer",
    "subject": "bharatmala-pariyojana",
    "rating": 5,
    "displayName": "Gayatri Ghosh · Kolkata, India",
    "body": "Coordination during inter-corridor toll plaza and ATMS fiber ducting stood out compared to similar-scale builds in Pan-India Highway Corridors. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1785634909270
  },
  {
    "id": 523,
    "authorId": "seed-cust-bharatmala-pariyojana-9",
    "kind": "customer",
    "subject": "bharatmala-pariyojana",
    "rating": 4.5,
    "displayName": "Pranav Panchal · Ahmedabad, India",
    "body": "Project controls around inter-corridor toll plaza and ATMS fiber ducting kept milestones transparent for client stakeholders. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1763888096754
  },
  {
    "id": 524,
    "authorId": "seed-cust-bharatmala-pariyojana-10",
    "kind": "customer",
    "subject": "bharatmala-pariyojana",
    "rating": 4,
    "displayName": "Ritu Mehta · Indore, India",
    "body": "Contractor teams managed bridge approach settlement control and drainage culverts reliably once early procurement bottlenecks were cleared. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1761409825282
  },
  {
    "id": 525,
    "authorId": "seed-cust-bharatmala-pariyojana-11",
    "kind": "customer",
    "subject": "bharatmala-pariyojana",
    "rating": 5,
    "displayName": "Madhav Jha · Dholera, India",
    "body": "Project controls around inter-corridor toll plaza and ATMS fiber ducting kept milestones transparent for client stakeholders. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1784866585042
  },
  {
    "id": 526,
    "authorId": "seed-cust-bharatmala-pariyojana-12",
    "kind": "customer",
    "subject": "bharatmala-pariyojana",
    "rating": 5,
    "displayName": "Grant Erickson · Abu Dhabi, UAE",
    "body": "Coordination during EPC and HAM milestone tracking across state borders stood out compared to similar-scale builds in Pan-India Highway Corridors. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1761985069892
  },
  {
    "id": 527,
    "authorId": "seed-cust-bharatmala-pariyojana-13",
    "kind": "customer",
    "subject": "bharatmala-pariyojana",
    "rating": 4,
    "displayName": "Regina Bush · Chicago, USA",
    "body": "Documentation for highway safety barriers, signage, and night-shift illumination was thorough, even when site access windows tightened. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1789793943527
  },
  {
    "id": 528,
    "authorId": "seed-cust-bharatmala-pariyojana-14",
    "kind": "customer",
    "subject": "bharatmala-pariyojana",
    "rating": 4,
    "displayName": "Sharon Hernandez · Seattle, USA",
    "body": "Contractor teams managed bridge approach settlement control and drainage culverts reliably once early procurement bottlenecks were cleared. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1777354423541
  },
  {
    "id": 529,
    "authorId": "seed-cust-bharatmala-pariyojana-15",
    "kind": "customer",
    "subject": "bharatmala-pariyojana",
    "rating": 4.5,
    "displayName": "Pablo Fields · Abu Dhabi, UAE",
    "body": "Coordination during bridge approach settlement control and drainage culverts stood out compared to similar-scale builds in Pan-India Highway Corridors. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1771842265092
  },
  {
    "id": 530,
    "authorId": "seed-cust-bharatmala-pariyojana-16",
    "kind": "customer",
    "subject": "bharatmala-pariyojana",
    "rating": 5,
    "displayName": "Francesca Everett · Dammam, Saudi Arabia",
    "body": "Coordination during EPC and HAM milestone tracking across state borders stood out compared to similar-scale builds in Pan-India Highway Corridors. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1791144457216
  },
  {
    "id": 531,
    "authorId": "seed-cust-bharatmala-pariyojana-17",
    "kind": "customer",
    "subject": "bharatmala-pariyojana",
    "rating": 3,
    "displayName": "Roger Kidd · Washington, USA",
    "body": "Supply-chain lead times impacted highway safety barriers, signage, and night-shift illumination, creating noticeable pressure during peak site mobilization. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1788435303660
  },
  {
    "id": 532,
    "authorId": "seed-cust-bharatmala-pariyojana-18",
    "kind": "customer",
    "subject": "bharatmala-pariyojana",
    "rating": 4.5,
    "displayName": "Maya Harris · Rome, Italy",
    "body": "Coordination during elevated viaduct segmental box-girder launching stood out compared to similar-scale builds in Pan-India Highway Corridors. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1781785318795
  },
  {
    "id": 533,
    "authorId": "seed-cust-vadhavan-port-development-1",
    "kind": "customer",
    "subject": "vadhavan-port-development",
    "rating": 5,
    "displayName": "Kavita Sinha · Gurugram, India",
    "body": "Commissioning teams handled quay wall caisson casting yard and marine piling with strong QA documentation and safety discipline. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1778159245290
  },
  {
    "id": 534,
    "authorId": "seed-cust-vadhavan-port-development-2",
    "kind": "customer",
    "subject": "vadhavan-port-development",
    "rating": 4.5,
    "displayName": "Nandini Raghavan · Ahmedabad, India",
    "body": "Project controls around quay wall caisson casting yard and marine piling kept milestones transparent for client stakeholders. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1773344029033
  },
  {
    "id": 535,
    "authorId": "seed-cust-vadhavan-port-development-3",
    "kind": "customer",
    "subject": "vadhavan-port-development",
    "rating": 4.5,
    "displayName": "Alok Gokhale · Vadodara, India",
    "body": "Commissioning teams handled 20-meter deep-draft dredging and offshore reclamation sequencing with strong QA documentation and safety discipline. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1785464857335
  },
  {
    "id": 536,
    "authorId": "seed-cust-vadhavan-port-development-4",
    "kind": "customer",
    "subject": "vadhavan-port-development",
    "rating": 4.5,
    "displayName": "Sachin Pandey · New Delhi, India",
    "body": "Commissioning teams handled dedicated rail-road hinterland corridor embankment works with strong QA documentation and safety discipline. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1760408703933
  },
  {
    "id": 537,
    "authorId": "seed-cust-vadhavan-port-development-5",
    "kind": "customer",
    "subject": "vadhavan-port-development",
    "rating": 4.5,
    "displayName": "Rahul Upadhyay · Sanand, India",
    "body": "Commissioning teams handled container terminal yard sub-base compaction with strong QA documentation and safety discipline. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1762468030461
  },
  {
    "id": 538,
    "authorId": "seed-cust-vadhavan-port-development-6",
    "kind": "customer",
    "subject": "vadhavan-port-development",
    "rating": 4.5,
    "displayName": "Vikram Pradhan · Ahmedabad, India",
    "body": "Field execution on quay wall caisson casting yard and marine piling met our engineering tolerances without major rework. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1786671780781
  },
  {
    "id": 539,
    "authorId": "seed-cust-vadhavan-port-development-7",
    "kind": "customer",
    "subject": "vadhavan-port-development",
    "rating": 5,
    "displayName": "Prashant Gandhi · Palghar, India",
    "body": "Field execution on dedicated rail-road hinterland corridor embankment works met our engineering tolerances without major rework. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1786596442609
  },
  {
    "id": 540,
    "authorId": "seed-cust-vadhavan-port-development-8",
    "kind": "customer",
    "subject": "vadhavan-port-development",
    "rating": 5,
    "displayName": "Chaitanya Gokhale · Nagpur, India",
    "body": "Deliverables for breakwater armour-rock sourcing and wave-flume validation cleared third-party inspection on the first pass. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1768609958585
  },
  {
    "id": 541,
    "authorId": "seed-cust-vadhavan-port-development-9",
    "kind": "customer",
    "subject": "vadhavan-port-development",
    "rating": 5,
    "displayName": "Nikhil Nambiar · Mumbai, India",
    "body": "Coordination during 20-meter deep-draft dredging and offshore reclamation sequencing stood out compared to similar-scale builds in Vadhavan, Maharashtra. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1794595843842
  },
  {
    "id": 542,
    "authorId": "seed-cust-vadhavan-port-development-10",
    "kind": "customer",
    "subject": "vadhavan-port-development",
    "rating": 4,
    "displayName": "Stephen Barnes · Lyon, France",
    "body": "Documentation for quay wall caisson casting yard and marine piling was thorough, even when site access windows tightened. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1789094576331
  },
  {
    "id": 543,
    "authorId": "seed-cust-vadhavan-port-development-11",
    "kind": "customer",
    "subject": "vadhavan-port-development",
    "rating": 4,
    "displayName": "Rachel Kelly · Paris, France",
    "body": "Technical quality on breakwater armour-rock sourcing and wave-flume validation met specification, with minor weather-related float adjustments. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1787421551470
  },
  {
    "id": 544,
    "authorId": "seed-cust-vadhavan-port-development-12",
    "kind": "customer",
    "subject": "vadhavan-port-development",
    "rating": 4,
    "displayName": "Howard Clements · Osaka, Japan",
    "body": "Contractor teams managed container terminal yard sub-base compaction reliably once early procurement bottlenecks were cleared. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1762543608033
  },
  {
    "id": 545,
    "authorId": "seed-cust-vadhavan-port-development-13",
    "kind": "customer",
    "subject": "vadhavan-port-development",
    "rating": 4,
    "displayName": "Gianna Harding · Madrid, Spain",
    "body": "Documentation for dedicated rail-road hinterland corridor embankment works was thorough, even when site access windows tightened. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1792945019972
  },
  {
    "id": 546,
    "authorId": "seed-cust-vadhavan-port-development-14",
    "kind": "customer",
    "subject": "vadhavan-port-development",
    "rating": 5,
    "displayName": "Yusuf Holt · Melbourne, Australia",
    "body": "Commissioning teams handled breakwater armour-rock sourcing and wave-flume validation with strong QA documentation and safety discipline. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1771072110786
  },
  {
    "id": 547,
    "authorId": "seed-cust-vadhavan-port-development-15",
    "kind": "customer",
    "subject": "vadhavan-port-development",
    "rating": 4.5,
    "displayName": "Shirley Frank · Rome, Italy",
    "body": "Project controls around breakwater armour-rock sourcing and wave-flume validation kept milestones transparent for client stakeholders. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1771499233682
  },
  {
    "id": 548,
    "authorId": "seed-cust-new-terminal-one-jfk-1",
    "kind": "customer",
    "subject": "new-terminal-one-jfk",
    "rating": 4.5,
    "displayName": "Ingrid Baker · Gliwice, Poland",
    "body": "Field execution on 23-gate widebody concourse passenger flow readiness met our engineering tolerances without major rework. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1767797607581
  },
  {
    "id": 549,
    "authorId": "seed-cust-new-terminal-one-jfk-2",
    "kind": "customer",
    "subject": "new-terminal-one-jfk",
    "rating": 4.5,
    "displayName": "Tony Cooper · Rotterdam, Netherlands",
    "body": "Field execution on structural steel and AirTrain pedestrian bridge tie-ins met our engineering tolerances without major rework. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1776724515977
  },
  {
    "id": 550,
    "authorId": "seed-cust-new-terminal-one-jfk-3",
    "kind": "customer",
    "subject": "new-terminal-one-jfk",
    "rating": 5,
    "displayName": "Elizabeth Engel · Milan, Italy",
    "body": "Project controls around airside apron phasing beside live international gates kept milestones transparent for client stakeholders. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1770658655192
  },
  {
    "id": 551,
    "authorId": "seed-cust-new-terminal-one-jfk-4",
    "kind": "customer",
    "subject": "new-terminal-one-jfk",
    "rating": 5,
    "displayName": "Catherine Dunn · Port Arthur, USA",
    "body": "Coordination during Port Authority code compliance and MEP commissioning stood out compared to similar-scale builds in JFK Airport, New York. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1763518259223
  },
  {
    "id": 552,
    "authorId": "seed-cust-new-terminal-one-jfk-5",
    "kind": "customer",
    "subject": "new-terminal-one-jfk",
    "rating": 4.5,
    "displayName": "Derek Friedman · Houston, USA",
    "body": "Coordination during baggage handling system and TSA screening integration stood out compared to similar-scale builds in JFK Airport, New York. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1762257685086
  },
  {
    "id": 553,
    "authorId": "seed-cust-new-terminal-one-jfk-6",
    "kind": "customer",
    "subject": "new-terminal-one-jfk",
    "rating": 5,
    "displayName": "Nora Huber · Washington, USA",
    "body": "Field execution on 23-gate widebody concourse passenger flow readiness met our engineering tolerances without major rework. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1769886942131
  },
  {
    "id": 554,
    "authorId": "seed-cust-new-terminal-one-jfk-7",
    "kind": "customer",
    "subject": "new-terminal-one-jfk",
    "rating": 5,
    "displayName": "Evan Bishop · Tokyo, Japan",
    "body": "Field execution on 23-gate widebody concourse passenger flow readiness met our engineering tolerances without major rework. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1771313596937
  },
  {
    "id": 555,
    "authorId": "seed-cust-new-terminal-one-jfk-8",
    "kind": "customer",
    "subject": "new-terminal-one-jfk",
    "rating": 4.5,
    "displayName": "Harry Hughes · Maputo, Mozambique",
    "body": "Commissioning teams handled airside apron phasing beside live international gates with strong QA documentation and safety discipline. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1786585060415
  },
  {
    "id": 556,
    "authorId": "seed-cust-new-terminal-one-jfk-9",
    "kind": "customer",
    "subject": "new-terminal-one-jfk",
    "rating": 5,
    "displayName": "Laura Johnston · Tokyo, Japan",
    "body": "Commissioning teams handled structural steel and AirTrain pedestrian bridge tie-ins with strong QA documentation and safety discipline. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1790143802944
  },
  {
    "id": 557,
    "authorId": "seed-cust-new-terminal-one-jfk-10",
    "kind": "customer",
    "subject": "new-terminal-one-jfk",
    "rating": 4,
    "displayName": "Dylan Harvey · Barcelona, Spain",
    "body": "Overall delivery of structural steel and AirTrain pedestrian bridge tie-ins was solid, though interface handoffs in JFK Airport, New York took extra review cycles. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1774334931506
  },
  {
    "id": 558,
    "authorId": "seed-cust-new-terminal-one-jfk-11",
    "kind": "customer",
    "subject": "new-terminal-one-jfk",
    "rating": 4,
    "displayName": "Francis Houston · Paris, France",
    "body": "Contractor teams managed 23-gate widebody concourse passenger flow readiness reliably once early procurement bottlenecks were cleared. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1776269942418
  },
  {
    "id": 559,
    "authorId": "seed-cust-new-terminal-one-jfk-12",
    "kind": "customer",
    "subject": "new-terminal-one-jfk",
    "rating": 3.5,
    "displayName": "Stuart Harrison · Seoul, South Korea",
    "body": "Technical quality on structural steel and AirTrain pedestrian bridge tie-ins met specification, with minor weather-related float adjustments. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1773706021456
  },
  {
    "id": 560,
    "authorId": "seed-cust-new-terminal-one-jfk-13",
    "kind": "customer",
    "subject": "new-terminal-one-jfk",
    "rating": 4,
    "displayName": "Mariana Austin · Tokyo, Japan",
    "body": "Technical quality on 23-gate widebody concourse passenger flow readiness met specification, with minor weather-related float adjustments. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1791725289459
  },
  {
    "id": 561,
    "authorId": "seed-cust-new-terminal-one-jfk-14",
    "kind": "customer",
    "subject": "new-terminal-one-jfk",
    "rating": 4,
    "displayName": "Christopher Bowman · Warsaw, Poland",
    "body": "Overall delivery of baggage handling system and TSA screening integration was solid, though interface handoffs in JFK Airport, New York took extra review cycles. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1776246720928
  },
  {
    "id": 562,
    "authorId": "seed-cust-new-terminal-one-jfk-15",
    "kind": "customer",
    "subject": "new-terminal-one-jfk",
    "rating": 4.5,
    "displayName": "Roland Gardner · Warsaw, Poland",
    "body": "Project controls around airside apron phasing beside live international gates kept milestones transparent for client stakeholders. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1762063430907
  },
  {
    "id": 563,
    "authorId": "seed-cust-new-terminal-one-jfk-16",
    "kind": "customer",
    "subject": "new-terminal-one-jfk",
    "rating": 3,
    "displayName": "Georgia Harper · Louisville, USA",
    "body": "Supply-chain lead times impacted Port Authority code compliance and MEP commissioning, creating noticeable pressure during peak site mobilization. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1776903066207
  },
  {
    "id": 564,
    "authorId": "seed-cust-justified-data-campus-1",
    "kind": "customer",
    "subject": "justified-data-campus",
    "rating": 5,
    "displayName": "Ronald Clements · Seoul, South Korea",
    "body": "Field execution on substation transformer lead-time and commissioning met our engineering tolerances without major rework. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1780298332433
  },
  {
    "id": 565,
    "authorId": "seed-cust-justified-data-campus-2",
    "kind": "customer",
    "subject": "justified-data-campus",
    "rating": 4,
    "displayName": "Johan Harding · Seoul, South Korea",
    "body": "Technical quality on prefabricated electrical skid installation and testing met specification, with minor weather-related float adjustments. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1762014786314
  },
  {
    "id": 566,
    "authorId": "seed-cust-justified-data-campus-3",
    "kind": "customer",
    "subject": "justified-data-campus",
    "rating": 4,
    "displayName": "Erica Jarvis · Denver, USA",
    "body": "Documentation for prefabricated electrical skid installation and testing was thorough, even when site access windows tightened. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1759206139073
  },
  {
    "id": 567,
    "authorId": "seed-cust-justified-data-campus-4",
    "kind": "customer",
    "subject": "justified-data-campus",
    "rating": 5,
    "displayName": "Adam Kidd · Melbourne, Australia",
    "body": "Deliverables for acoustic attenuation for backup diesel generator yards cleared third-party inspection on the first pass. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1756980016755
  },
  {
    "id": 568,
    "authorId": "seed-cust-justified-data-campus-5",
    "kind": "customer",
    "subject": "justified-data-campus",
    "rating": 4.5,
    "displayName": "Karim Brennan · Washington, USA",
    "body": "Commissioning teams handled substation transformer lead-time and commissioning with strong QA documentation and safety discipline. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1773763146992
  },
  {
    "id": 569,
    "authorId": "seed-cust-justified-data-campus-6",
    "kind": "customer",
    "subject": "justified-data-campus",
    "rating": 4,
    "displayName": "Hugh Austin · Houston, USA",
    "body": "Contractor teams managed high-density liquid-cooled server hall power distribution reliably once early procurement bottlenecks were cleared. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1760522045542
  },
  {
    "id": 570,
    "authorId": "seed-cust-justified-data-campus-7",
    "kind": "customer",
    "subject": "justified-data-campus",
    "rating": 4.5,
    "displayName": "Henry Huff · Barcelona, Spain",
    "body": "Field execution on prefabricated electrical skid installation and testing met our engineering tolerances without major rework. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1773294207574
  },
  {
    "id": 571,
    "authorId": "seed-cust-justified-data-campus-8",
    "kind": "customer",
    "subject": "justified-data-campus",
    "rating": 4.5,
    "displayName": "Dennis Herrera · New York, USA",
    "body": "Commissioning teams handled closed-loop chiller plant water efficiency with strong QA documentation and safety discipline. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1758136567754
  },
  {
    "id": 572,
    "authorId": "seed-cust-justified-data-campus-9",
    "kind": "customer",
    "subject": "justified-data-campus",
    "rating": 5,
    "displayName": "Simon Blair · Seoul, South Korea",
    "body": "Project controls around acoustic attenuation for backup diesel generator yards kept milestones transparent for client stakeholders. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1779491484077
  },
  {
    "id": 573,
    "authorId": "seed-cust-justified-data-campus-10",
    "kind": "customer",
    "subject": "justified-data-campus",
    "rating": 4,
    "displayName": "Emma Gordon · Seoul, South Korea",
    "body": "Overall delivery of high-density liquid-cooled server hall power distribution was solid, though interface handoffs in Kentucky, USA took extra review cycles. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1756948588108
  },
  {
    "id": 574,
    "authorId": "seed-cust-justified-data-campus-11",
    "kind": "customer",
    "subject": "justified-data-campus",
    "rating": 5,
    "displayName": "Judith Francis · Rotterdam, Netherlands",
    "body": "Commissioning teams handled substation transformer lead-time and commissioning with strong QA documentation and safety discipline. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1781684658210
  },
  {
    "id": 575,
    "authorId": "seed-cust-justified-data-campus-12",
    "kind": "customer",
    "subject": "justified-data-campus",
    "rating": 4.5,
    "displayName": "Emily Davies · Milan, Italy",
    "body": "Project controls around high-density liquid-cooled server hall power distribution kept milestones transparent for client stakeholders. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1770623339959
  },
  {
    "id": 576,
    "authorId": "seed-cust-justified-data-campus-13",
    "kind": "customer",
    "subject": "justified-data-campus",
    "rating": 4.5,
    "displayName": "Erin Gill · Limassol, Cyprus",
    "body": "Project controls around acoustic attenuation for backup diesel generator yards kept milestones transparent for client stakeholders. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1779609130497
  },
  {
    "id": 577,
    "authorId": "seed-cust-panattoni-fortaco-gliwice-1",
    "kind": "customer",
    "subject": "panattoni-fortaco-gliwice",
    "rating": 4,
    "displayName": "Neil Dalton · Jubail, Saudi Arabia",
    "body": "Documentation for heavy overhead crane runway girder alignment was thorough, even when site access windows tightened. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1792336560831
  },
  {
    "id": 578,
    "authorId": "seed-cust-panattoni-fortaco-gliwice-2",
    "kind": "customer",
    "subject": "panattoni-fortaco-gliwice",
    "rating": 5,
    "displayName": "Nolan Barton · Dallas, USA",
    "body": "Coordination during heavy overhead crane runway girder alignment stood out compared to similar-scale builds in Gliwice, Poland. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1779905878117
  },
  {
    "id": 579,
    "authorId": "seed-cust-panattoni-fortaco-gliwice-3",
    "kind": "customer",
    "subject": "panattoni-fortaco-gliwice",
    "rating": 5,
    "displayName": "Terry Guerrero · Houston, USA",
    "body": "Commissioning teams handled heavy overhead crane runway girder alignment with strong QA documentation and safety discipline. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1765821619165
  },
  {
    "id": 580,
    "authorId": "seed-cust-panattoni-fortaco-gliwice-4",
    "kind": "customer",
    "subject": "panattoni-fortaco-gliwice",
    "rating": 5,
    "displayName": "Henry Chen · Manchester, UK",
    "body": "Deliverables for loading dock levelers and heavy-truck apron durability cleared third-party inspection on the first pass. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1762043573302
  },
  {
    "id": 581,
    "authorId": "seed-cust-panattoni-fortaco-gliwice-5",
    "kind": "customer",
    "subject": "panattoni-fortaco-gliwice",
    "rating": 5,
    "displayName": "Cynthia Harrison · Dammam, Saudi Arabia",
    "body": "Field execution on loading dock levelers and heavy-truck apron durability met our engineering tolerances without major rework. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1770748533855
  },
  {
    "id": 582,
    "authorId": "seed-cust-panattoni-fortaco-gliwice-6",
    "kind": "customer",
    "subject": "panattoni-fortaco-gliwice",
    "rating": 4,
    "displayName": "Pedro Huffman · Tokyo, Japan",
    "body": "Overall delivery of welding-bay ventilation and compressed-air ring mains was solid, though interface handoffs in Gliwice, Poland took extra review cycles. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1776508841803
  },
  {
    "id": 583,
    "authorId": "seed-cust-panattoni-fortaco-gliwice-7",
    "kind": "customer",
    "subject": "panattoni-fortaco-gliwice",
    "rating": 5,
    "displayName": "Austin Kerr · Louisville, USA",
    "body": "Commissioning teams handled heavy overhead crane runway girder alignment with strong QA documentation and safety discipline. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1776512043380
  },
  {
    "id": 584,
    "authorId": "seed-cust-panattoni-fortaco-gliwice-8",
    "kind": "customer",
    "subject": "panattoni-fortaco-gliwice",
    "rating": 5,
    "displayName": "Marc Hall · Seattle, USA",
    "body": "Field execution on Kajima Poland schedule discipline and handover documentation met our engineering tolerances without major rework. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1783375812081
  },
  {
    "id": 585,
    "authorId": "seed-cust-panattoni-fortaco-gliwice-9",
    "kind": "customer",
    "subject": "panattoni-fortaco-gliwice",
    "rating": 4.5,
    "displayName": "Tyler Howe · Limassol, Cyprus",
    "body": "Coordination during loading dock levelers and heavy-truck apron durability stood out compared to similar-scale builds in Gliwice, Poland. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1760935146278
  },
  {
    "id": 586,
    "authorId": "seed-cust-panattoni-fortaco-gliwice-10",
    "kind": "customer",
    "subject": "panattoni-fortaco-gliwice",
    "rating": 4.5,
    "displayName": "Jamie Adams · Katowice, Poland",
    "body": "Coordination during Kajima Poland schedule discipline and handover documentation stood out compared to similar-scale builds in Gliwice, Poland. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1762575309227
  },
  {
    "id": 587,
    "authorId": "seed-cust-panattoni-fortaco-gliwice-11",
    "kind": "customer",
    "subject": "panattoni-fortaco-gliwice",
    "rating": 4.5,
    "displayName": "Dennis Hull · Sydney, Australia",
    "body": "Field execution on heavy overhead crane runway girder alignment met our engineering tolerances without major rework. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1763904794987
  },
  {
    "id": 588,
    "authorId": "seed-cust-panattoni-fortaco-gliwice-12",
    "kind": "customer",
    "subject": "panattoni-fortaco-gliwice",
    "rating": 4,
    "displayName": "Melissa Harper · Katowice, Poland",
    "body": "Documentation for Kajima Poland schedule discipline and handover documentation was thorough, even when site access windows tightened. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1760427534127
  },
  {
    "id": 589,
    "authorId": "seed-cust-panattoni-fortaco-gliwice-13",
    "kind": "customer",
    "subject": "panattoni-fortaco-gliwice",
    "rating": 4,
    "displayName": "Joseph Duncan · Sydney, Australia",
    "body": "Overall delivery of Kajima Poland schedule discipline and handover documentation was solid, though interface handoffs in Gliwice, Poland took extra review cycles. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1791884209528
  },
  {
    "id": 590,
    "authorId": "seed-cust-panattoni-fortaco-gliwice-14",
    "kind": "customer",
    "subject": "panattoni-fortaco-gliwice",
    "rating": 5,
    "displayName": "Roger Holden · Milan, Italy",
    "body": "Project controls around Kajima Poland schedule discipline and handover documentation kept milestones transparent for client stakeholders. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1779536709577
  },
  {
    "id": 591,
    "authorId": "seed-cust-panattoni-fortaco-gliwice-15",
    "kind": "customer",
    "subject": "panattoni-fortaco-gliwice",
    "rating": 4,
    "displayName": "Holly Koch · Seattle, USA",
    "body": "Contractor teams managed Kajima Poland schedule discipline and handover documentation reliably once early procurement bottlenecks were cleared. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1787772775971
  },
  {
    "id": 592,
    "authorId": "seed-cust-humelink-1",
    "kind": "customer",
    "subject": "humelink",
    "rating": 5,
    "displayName": "Fabian Barrett · Port Arthur, USA",
    "body": "Commissioning teams handled substation expansion at Bannaby, Gugaa, and Maragle with strong QA documentation and safety discipline. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1786934417934
  },
  {
    "id": 593,
    "authorId": "seed-cust-humelink-2",
    "kind": "customer",
    "subject": "humelink",
    "rating": 5,
    "displayName": "Andrea Gates · Singapore",
    "body": "Commissioning teams handled bushfire-resilient corridor clearing and environmental offsets with strong QA documentation and safety discipline. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1792137682737
  },
  {
    "id": 594,
    "authorId": "seed-cust-humelink-3",
    "kind": "customer",
    "subject": "humelink",
    "rating": 4,
    "displayName": "Todd Hall · Tokyo, Japan",
    "body": "Documentation for high-voltage conductor tensioning and sag verification was thorough, even when site access windows tightened. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1770563117374
  },
  {
    "id": 595,
    "authorId": "seed-cust-humelink-4",
    "kind": "customer",
    "subject": "humelink",
    "rating": 5,
    "displayName": "Sara Fuller · Maputo, Mozambique",
    "body": "Deliverables for substation expansion at Bannaby, Gugaa, and Maragle cleared third-party inspection on the first pass. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1775335492428
  },
  {
    "id": 596,
    "authorId": "seed-cust-humelink-5",
    "kind": "customer",
    "subject": "humelink",
    "rating": 4,
    "displayName": "Maurice Frazier · Milan, Italy",
    "body": "Technical quality on landowner access agreements and biosecurity washdowns met specification, with minor weather-related float adjustments. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1762753602705
  },
  {
    "id": 597,
    "authorId": "seed-cust-humelink-6",
    "kind": "customer",
    "subject": "humelink",
    "rating": 5,
    "displayName": "Tariq Garner · Sydney, Australia",
    "body": "Commissioning teams handled helicopter stringing logistics across regional NSW with strong QA documentation and safety discipline. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1765429504651
  },
  {
    "id": 598,
    "authorId": "seed-cust-humelink-7",
    "kind": "customer",
    "subject": "humelink",
    "rating": 4.5,
    "displayName": "Roland Holbrook · Seoul, South Korea",
    "body": "Deliverables for landowner access agreements and biosecurity washdowns cleared third-party inspection on the first pass. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1773605261440
  },
  {
    "id": 599,
    "authorId": "seed-cust-humelink-8",
    "kind": "customer",
    "subject": "humelink",
    "rating": 5,
    "displayName": "Jaime Beltran · Manchester, UK",
    "body": "Project controls around bushfire-resilient corridor clearing and environmental offsets kept milestones transparent for client stakeholders. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1764037874357
  },
  {
    "id": 600,
    "authorId": "seed-cust-humelink-9",
    "kind": "customer",
    "subject": "humelink",
    "rating": 5,
    "displayName": "Ryan Gillespie · Denver, USA",
    "body": "Coordination during substation expansion at Bannaby, Gugaa, and Maragle stood out compared to similar-scale builds in New South Wales, Australia. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1787948523464
  },
  {
    "id": 601,
    "authorId": "seed-cust-humelink-10",
    "kind": "customer",
    "subject": "humelink",
    "rating": 4.5,
    "displayName": "Erica Gilmore · Lyon, France",
    "body": "Commissioning teams handled landowner access agreements and biosecurity washdowns with strong QA documentation and safety discipline. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1784223381210
  },
  {
    "id": 602,
    "authorId": "seed-cust-humelink-11",
    "kind": "customer",
    "subject": "humelink",
    "rating": 4.5,
    "displayName": "Mark Gilbert · Osaka, Japan",
    "body": "Deliverables for landowner access agreements and biosecurity washdowns cleared third-party inspection on the first pass. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1789840376819
  },
  {
    "id": 603,
    "authorId": "seed-cust-humelink-12",
    "kind": "customer",
    "subject": "humelink",
    "rating": 4.5,
    "displayName": "Albert Hammond · Seoul, South Korea",
    "body": "Project controls around helicopter stringing logistics across regional NSW kept milestones transparent for client stakeholders. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1770070928594
  },
  {
    "id": 604,
    "authorId": "seed-cust-humelink-13",
    "kind": "customer",
    "subject": "humelink",
    "rating": 4.5,
    "displayName": "Nadia Douglas · Tokyo, Japan",
    "body": "Deliverables for high-voltage conductor tensioning and sag verification cleared third-party inspection on the first pass. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1768501014010
  },
  {
    "id": 605,
    "authorId": "seed-cust-humelink-14",
    "kind": "customer",
    "subject": "humelink",
    "rating": 5,
    "displayName": "Fiona Grant · Amsterdam, Netherlands",
    "body": "Commissioning teams handled bushfire-resilient corridor clearing and environmental offsets with strong QA documentation and safety discipline. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1786023264481
  },
  {
    "id": 606,
    "authorId": "seed-cust-humelink-15",
    "kind": "customer",
    "subject": "humelink",
    "rating": 4,
    "displayName": "Seth Bowen · Milan, Italy",
    "body": "Technical quality on landowner access agreements and biosecurity washdowns met specification, with minor weather-related float adjustments. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1788436883632
  },
  {
    "id": 607,
    "authorId": "seed-cust-humelink-16",
    "kind": "customer",
    "subject": "humelink",
    "rating": 4.5,
    "displayName": "Emily Braun · Al Ruwais, UAE",
    "body": "Commissioning teams handled high-voltage conductor tensioning and sag verification with strong QA documentation and safety discipline. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1772486641433
  },
  {
    "id": 608,
    "authorId": "seed-cust-humelink-17",
    "kind": "customer",
    "subject": "humelink",
    "rating": 4.5,
    "displayName": "Miles Fuller · Gliwice, Poland",
    "body": "Deliverables for helicopter stringing logistics across regional NSW cleared third-party inspection on the first pass. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1794377655837
  },
  {
    "id": 609,
    "authorId": "seed-cust-adnoc-upper-zakum-1",
    "kind": "customer",
    "subject": "adnoc-upper-zakum",
    "rating": 5,
    "displayName": "Dean Figueroa · Osaka, Japan",
    "body": "Field execution on artificial island modular topsides barge load-out met our engineering tolerances without major rework. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1757561980928
  },
  {
    "id": 610,
    "authorId": "seed-cust-adnoc-upper-zakum-2",
    "kind": "customer",
    "subject": "adnoc-upper-zakum",
    "rating": 5,
    "displayName": "Philip Holt · Houston, USA",
    "body": "Field execution on offshore sour-gas processing and corrosion-resistant piping met our engineering tolerances without major rework. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1761133826057
  },
  {
    "id": 611,
    "authorId": "seed-cust-adnoc-upper-zakum-3",
    "kind": "customer",
    "subject": "adnoc-upper-zakum",
    "rating": 4.5,
    "displayName": "Emma Blake · Madrid, Spain",
    "body": "Project controls around artificial island modular topsides barge load-out kept milestones transparent for client stakeholders. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1764940709628
  },
  {
    "id": 612,
    "authorId": "seed-cust-adnoc-upper-zakum-4",
    "kind": "customer",
    "subject": "adnoc-upper-zakum",
    "rating": 4,
    "displayName": "Jeremy Gould · Lyon, France",
    "body": "Overall delivery of water-injection manifold upgrades and control-room cutover was solid, though interface handoffs in Abu Dhabi, UAE took extra review cycles. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1790896307310
  },
  {
    "id": 613,
    "authorId": "seed-cust-adnoc-upper-zakum-5",
    "kind": "customer",
    "subject": "adnoc-upper-zakum",
    "rating": 5,
    "displayName": "Catherine Everett · Amsterdam, Netherlands",
    "body": "Project controls around brownfield shutdown tie-ins on central complex islands kept milestones transparent for client stakeholders. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1784580943174
  },
  {
    "id": 614,
    "authorId": "seed-cust-adnoc-upper-zakum-6",
    "kind": "customer",
    "subject": "adnoc-upper-zakum",
    "rating": 4.5,
    "displayName": "Valerie Boehm · Louisville, USA",
    "body": "Commissioning teams handled artificial island modular topsides barge load-out with strong QA documentation and safety discipline. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1779722596234
  },
  {
    "id": 615,
    "authorId": "seed-cust-adnoc-upper-zakum-7",
    "kind": "customer",
    "subject": "adnoc-upper-zakum",
    "rating": 4,
    "displayName": "Jeffrey Garrison · Dubai, UAE",
    "body": "Technical quality on brownfield shutdown tie-ins on central complex islands met specification, with minor weather-related float adjustments. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1776990403881
  },
  {
    "id": 616,
    "authorId": "seed-cust-adnoc-upper-zakum-8",
    "kind": "customer",
    "subject": "adnoc-upper-zakum",
    "rating": 5,
    "displayName": "Joseph Dalton · Madrid, Spain",
    "body": "Coordination during offshore sour-gas processing and corrosion-resistant piping stood out compared to similar-scale builds in Abu Dhabi, UAE. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1760774644108
  },
  {
    "id": 617,
    "authorId": "seed-cust-adnoc-upper-zakum-9",
    "kind": "customer",
    "subject": "adnoc-upper-zakum",
    "rating": 4,
    "displayName": "Logan Jordan · Dammam, Saudi Arabia",
    "body": "Technical quality on HSE compliance across multi-national offshore crews met specification, with minor weather-related float adjustments. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1772787871877
  },
  {
    "id": 618,
    "authorId": "seed-cust-adnoc-upper-zakum-10",
    "kind": "customer",
    "subject": "adnoc-upper-zakum",
    "rating": 5,
    "displayName": "Jean Adler · Limassol, Cyprus",
    "body": "Commissioning teams handled HSE compliance across multi-national offshore crews with strong QA documentation and safety discipline. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1780998571792
  },
  {
    "id": 619,
    "authorId": "seed-cust-adnoc-upper-zakum-11",
    "kind": "customer",
    "subject": "adnoc-upper-zakum",
    "rating": 3.5,
    "displayName": "Francis Byrne · Louisville, USA",
    "body": "Technical quality on offshore sour-gas processing and corrosion-resistant piping met specification, with minor weather-related float adjustments. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1796036521030
  },
  {
    "id": 620,
    "authorId": "seed-cust-adnoc-upper-zakum-12",
    "kind": "customer",
    "subject": "adnoc-upper-zakum",
    "rating": 4,
    "displayName": "Kristin Butler · Maputo, Mozambique",
    "body": "Contractor teams managed artificial island modular topsides barge load-out reliably once early procurement bottlenecks were cleared. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1758281000437
  },
  {
    "id": 621,
    "authorId": "seed-cust-adnoc-upper-zakum-13",
    "kind": "customer",
    "subject": "adnoc-upper-zakum",
    "rating": 4.5,
    "displayName": "Molly Chase · Seattle, USA",
    "body": "Commissioning teams handled water-injection manifold upgrades and control-room cutover with strong QA documentation and safety discipline. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1780311760483
  },
  {
    "id": 622,
    "authorId": "seed-cust-adnoc-upper-zakum-14",
    "kind": "customer",
    "subject": "adnoc-upper-zakum",
    "rating": 3,
    "displayName": "Gabriela Anderson · Seoul, South Korea",
    "body": "Supply-chain lead times impacted marine logistics and weather-window crane lifts, creating noticeable pressure during peak site mobilization. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1767277819071
  },
  {
    "id": 623,
    "authorId": "seed-cust-cronos-gas-field-1",
    "kind": "customer",
    "subject": "cronos-gas-field",
    "rating": 4,
    "displayName": "Lawrence Cox · Chicago, USA",
    "body": "Contractor teams managed deepwater subsea tie-back umbilical and flowline installation reliably once early procurement bottlenecks were cleared. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1757952142428
  },
  {
    "id": 624,
    "authorId": "seed-cust-cronos-gas-field-2",
    "kind": "customer",
    "subject": "cronos-gas-field",
    "rating": 4,
    "displayName": "Shirley George · Manchester, UK",
    "body": "Overall delivery of Eastern Mediterranean pipeline route survey and trenching was solid, though interface handoffs in Offshore Cyprus took extra review cycles. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1783420448255
  },
  {
    "id": 625,
    "authorId": "seed-cust-cronos-gas-field-3",
    "kind": "customer",
    "subject": "cronos-gas-field",
    "rating": 5,
    "displayName": "Joanna Hardin · Houston, USA",
    "body": "Field execution on deepwater subsea tie-back umbilical and flowline installation met our engineering tolerances without major rework. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1766341520069
  },
  {
    "id": 626,
    "authorId": "seed-cust-cronos-gas-field-4",
    "kind": "customer",
    "subject": "cronos-gas-field",
    "rating": 5,
    "displayName": "Stacey Evans · Jubail, Saudi Arabia",
    "body": "Coordination during subsea tree manifold testing and pressure integrity stood out compared to similar-scale builds in Offshore Cyprus. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1773633860265
  },
  {
    "id": 627,
    "authorId": "seed-cust-cronos-gas-field-5",
    "kind": "customer",
    "subject": "cronos-gas-field",
    "rating": 5,
    "displayName": "Nathan Buchanan · Seoul, South Korea",
    "body": "Deliverables for flow-assurance insulation and MEG injection lines cleared third-party inspection on the first pass. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1790551770752
  },
  {
    "id": 628,
    "authorId": "seed-cust-cronos-gas-field-6",
    "kind": "customer",
    "subject": "cronos-gas-field",
    "rating": 4.5,
    "displayName": "Javier Cortez · Warsaw, Poland",
    "body": "Field execution on Eastern Mediterranean pipeline route survey and trenching met our engineering tolerances without major rework. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1762729946952
  },
  {
    "id": 629,
    "authorId": "seed-cust-cronos-gas-field-7",
    "kind": "customer",
    "subject": "cronos-gas-field",
    "rating": 4.5,
    "displayName": "Virginia Fleming · New York, USA",
    "body": "Deliverables for offshore support vessel coordination out of Limassol cleared third-party inspection on the first pass. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1760656010437
  },
  {
    "id": 630,
    "authorId": "seed-cust-cronos-gas-field-8",
    "kind": "customer",
    "subject": "cronos-gas-field",
    "rating": 5,
    "displayName": "William Hines · Osaka, Japan",
    "body": "Coordination during subsea tree manifold testing and pressure integrity stood out compared to similar-scale builds in Offshore Cyprus. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1780706700858
  },
  {
    "id": 631,
    "authorId": "seed-cust-cronos-gas-field-9",
    "kind": "customer",
    "subject": "cronos-gas-field",
    "rating": 4,
    "displayName": "Omar Castillo · Jubail, Saudi Arabia",
    "body": "Overall delivery of subsea tree manifold testing and pressure integrity was solid, though interface handoffs in Offshore Cyprus took extra review cycles. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1764264863295
  },
  {
    "id": 632,
    "authorId": "seed-cust-cronos-gas-field-10",
    "kind": "customer",
    "subject": "cronos-gas-field",
    "rating": 4,
    "displayName": "Jane Bruce · Seoul, South Korea",
    "body": "Overall delivery of offshore support vessel coordination out of Limassol was solid, though interface handoffs in Offshore Cyprus took extra review cycles. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1779850663352
  },
  {
    "id": 633,
    "authorId": "seed-cust-cronos-gas-field-11",
    "kind": "customer",
    "subject": "cronos-gas-field",
    "rating": 4.5,
    "displayName": "Jaime Hart · Gliwice, Poland",
    "body": "Coordination during subsea tree manifold testing and pressure integrity stood out compared to similar-scale builds in Offshore Cyprus. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1772854424910
  },
  {
    "id": 634,
    "authorId": "seed-cust-cronos-gas-field-12",
    "kind": "customer",
    "subject": "cronos-gas-field",
    "rating": 5,
    "displayName": "Oscar Bush · Madrid, Spain",
    "body": "Commissioning teams handled subsea tree manifold testing and pressure integrity with strong QA documentation and safety discipline. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1781952138856
  },
  {
    "id": 635,
    "authorId": "seed-cust-cronos-gas-field-13",
    "kind": "customer",
    "subject": "cronos-gas-field",
    "rating": 4.5,
    "displayName": "Morgan Aguilar · Washington, USA",
    "body": "Coordination during Eastern Mediterranean pipeline route survey and trenching stood out compared to similar-scale builds in Offshore Cyprus. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1790277945721
  },
  {
    "id": 636,
    "authorId": "seed-cust-coral-norte-flng-1",
    "kind": "customer",
    "subject": "coral-norte-flng",
    "rating": 4.5,
    "displayName": "Fernando Grant · Singapore",
    "body": "Commissioning teams handled boil-off gas compression and offloading arm testing with strong QA documentation and safety discipline. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1767986866813
  },
  {
    "id": 637,
    "authorId": "seed-cust-coral-norte-flng-2",
    "kind": "customer",
    "subject": "coral-norte-flng",
    "rating": 4,
    "displayName": "Rodrigo Krueger · Sydney, Australia",
    "body": "Documentation for boil-off gas compression and offloading arm testing was thorough, even when site access windows tightened. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1763726722125
  },
  {
    "id": 638,
    "authorId": "seed-cust-coral-norte-flng-3",
    "kind": "customer",
    "subject": "coral-norte-flng",
    "rating": 4,
    "displayName": "Jonathan Hull · Limassol, Cyprus",
    "body": "Documentation for Rovuma Basin deepwater installation campaign planning was thorough, even when site access windows tightened. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1763201469564
  },
  {
    "id": 639,
    "authorId": "seed-cust-coral-norte-flng-4",
    "kind": "customer",
    "subject": "coral-norte-flng",
    "rating": 4,
    "displayName": "Anthony Gilbert · Seoul, South Korea",
    "body": "Overall delivery of boil-off gas compression and offloading arm testing was solid, though interface handoffs in Offshore Mozambique took extra review cycles. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1766494054400
  },
  {
    "id": 640,
    "authorId": "seed-cust-coral-norte-flng-5",
    "kind": "customer",
    "subject": "coral-norte-flng",
    "rating": 4.5,
    "displayName": "Mario Clements · Madrid, Spain",
    "body": "Field execution on boil-off gas compression and offloading arm testing met our engineering tolerances without major rework. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1771216449323
  },
  {
    "id": 641,
    "authorId": "seed-cust-coral-norte-flng-6",
    "kind": "customer",
    "subject": "coral-norte-flng",
    "rating": 4,
    "displayName": "Dylan Carter · Gliwice, Poland",
    "body": "Contractor teams managed floating LNG hull turret mooring and riser integration reliably once early procurement bottlenecks were cleared. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1792440239697
  },
  {
    "id": 642,
    "authorId": "seed-cust-coral-norte-flng-7",
    "kind": "customer",
    "subject": "coral-norte-flng",
    "rating": 4.5,
    "displayName": "Logan Diaz · Louisville, USA",
    "body": "Deliverables for offshore living-quarters and helideck safety certification cleared third-party inspection on the first pass. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1781861282640
  },
  {
    "id": 643,
    "authorId": "seed-cust-coral-norte-flng-8",
    "kind": "customer",
    "subject": "coral-norte-flng",
    "rating": 4,
    "displayName": "Lori Hahn · Sydney, Australia",
    "body": "Documentation for offshore living-quarters and helideck safety certification was thorough, even when site access windows tightened. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1787882438784
  },
  {
    "id": 644,
    "authorId": "seed-cust-coral-norte-flng-9",
    "kind": "customer",
    "subject": "coral-norte-flng",
    "rating": 4.5,
    "displayName": "Brianna Burgess · Warsaw, Poland",
    "body": "Field execution on offshore living-quarters and helideck safety certification met our engineering tolerances without major rework. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1757111585684
  },
  {
    "id": 645,
    "authorId": "seed-cust-coral-norte-flng-10",
    "kind": "customer",
    "subject": "coral-norte-flng",
    "rating": 5,
    "displayName": "Steve Crawford · Denver, USA",
    "body": "Commissioning teams handled floating LNG hull turret mooring and riser integration with strong QA documentation and safety discipline. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1782122692171
  },
  {
    "id": 646,
    "authorId": "seed-cust-coral-norte-flng-11",
    "kind": "customer",
    "subject": "coral-norte-flng",
    "rating": 4,
    "displayName": "Victor Figueroa · Abu Dhabi, UAE",
    "body": "Documentation for Rovuma Basin deepwater installation campaign planning was thorough, even when site access windows tightened. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1779544769610
  },
  {
    "id": 647,
    "authorId": "seed-cust-coral-norte-flng-12",
    "kind": "customer",
    "subject": "coral-norte-flng",
    "rating": 3.5,
    "displayName": "Evelyn Holder · Lyon, France",
    "body": "Documentation for cryogenic liquefaction module fabrication and topside lifts was thorough, even when site access windows tightened. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1759463621200
  },
  {
    "id": 648,
    "authorId": "seed-cust-coral-norte-flng-13",
    "kind": "customer",
    "subject": "coral-norte-flng",
    "rating": 4,
    "displayName": "Joseph Burgess · Dubai, UAE",
    "body": "Documentation for cryogenic liquefaction module fabrication and topside lifts was thorough, even when site access windows tightened. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1765102735795
  },
  {
    "id": 649,
    "authorId": "seed-cust-coral-norte-flng-14",
    "kind": "customer",
    "subject": "coral-norte-flng",
    "rating": 5,
    "displayName": "Kimberly Flynn · Limassol, Cyprus",
    "body": "Field execution on floating LNG hull turret mooring and riser integration met our engineering tolerances without major rework. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1783203158453
  },
  {
    "id": 650,
    "authorId": "seed-cust-coral-norte-flng-15",
    "kind": "customer",
    "subject": "coral-norte-flng",
    "rating": 5,
    "displayName": "Theodore Harding · Abu Dhabi, UAE",
    "body": "Project controls around offshore living-quarters and helideck safety certification kept milestones transparent for client stakeholders. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1783875697116
  },
  {
    "id": 651,
    "authorId": "seed-cust-coral-norte-flng-16",
    "kind": "customer",
    "subject": "coral-norte-flng",
    "rating": 4,
    "displayName": "Stanley Barker · Atlanta, USA",
    "body": "Documentation for cryogenic liquefaction module fabrication and topside lifts was thorough, even when site access windows tightened. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1781697454413
  },
  {
    "id": 652,
    "authorId": "seed-cust-taziz-methanol-1",
    "kind": "customer",
    "subject": "taziz-methanol",
    "rating": 4,
    "displayName": "Rose Flores · London, UK",
    "body": "Technical quality on low-carbon methanol synthesis loop and reformer erection met specification, with minor weather-related float adjustments. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1760732155940
  },
  {
    "id": 653,
    "authorId": "seed-cust-taziz-methanol-2",
    "kind": "customer",
    "subject": "taziz-methanol",
    "rating": 4,
    "displayName": "Aisha Gallegos · Port Arthur, USA",
    "body": "Overall delivery of Tecnicas Reunidas detailed engineering and procurement was solid, though interface handoffs in Al Ruwais, UAE took extra review cycles. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1782130391804
  },
  {
    "id": 654,
    "authorId": "seed-cust-taziz-methanol-3",
    "kind": "customer",
    "subject": "taziz-methanol",
    "rating": 5,
    "displayName": "Michael Hanson · Paris, France",
    "body": "Project controls around Tecnicas Reunidas detailed engineering and procurement kept milestones transparent for client stakeholders. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1759375714566
  },
  {
    "id": 655,
    "authorId": "seed-cust-taziz-methanol-4",
    "kind": "customer",
    "subject": "taziz-methanol",
    "rating": 5,
    "displayName": "Anthony Kramer · Atlanta, USA",
    "body": "Project controls around low-carbon methanol synthesis loop and reformer erection kept milestones transparent for client stakeholders. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1788308971235
  },
  {
    "id": 656,
    "authorId": "seed-cust-taziz-methanol-5",
    "kind": "customer",
    "subject": "taziz-methanol",
    "rating": 4,
    "displayName": "Liam Callahan · Gliwice, Poland",
    "body": "Technical quality on process-safety HAZOP closeouts and pre-commissioning met specification, with minor weather-related float adjustments. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1786966251168
  },
  {
    "id": 657,
    "authorId": "seed-cust-taziz-methanol-6",
    "kind": "customer",
    "subject": "taziz-methanol",
    "rating": 4.5,
    "displayName": "Lauren Bruce · Jubail, Saudi Arabia",
    "body": "Field execution on heavy pressure-vessel transport and foundation piling met our engineering tolerances without major rework. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1777051277986
  },
  {
    "id": 658,
    "authorId": "seed-cust-taziz-methanol-7",
    "kind": "customer",
    "subject": "taziz-methanol",
    "rating": 5,
    "displayName": "Cristina Kelly · Houston, USA",
    "body": "Project controls around process-safety HAZOP closeouts and pre-commissioning kept milestones transparent for client stakeholders. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1778438763010
  },
  {
    "id": 659,
    "authorId": "seed-cust-taziz-methanol-8",
    "kind": "customer",
    "subject": "taziz-methanol",
    "rating": 5,
    "displayName": "Joel Dalton · Amsterdam, Netherlands",
    "body": "Coordination during process-safety HAZOP closeouts and pre-commissioning stood out compared to similar-scale builds in Al Ruwais, UAE. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1781472334660
  },
  {
    "id": 660,
    "authorId": "seed-cust-taziz-methanol-9",
    "kind": "customer",
    "subject": "taziz-methanol",
    "rating": 4.5,
    "displayName": "Gerald Eaton · Al Ruwais, UAE",
    "body": "Coordination during Al Ruwais industrial zone shared jetty and pipeline tie-ins stood out compared to similar-scale builds in Al Ruwais, UAE. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1774912019863
  },
  {
    "id": 661,
    "authorId": "seed-cust-taziz-methanol-10",
    "kind": "customer",
    "subject": "taziz-methanol",
    "rating": 5,
    "displayName": "Olivia Flynn · Maputo, Mozambique",
    "body": "Project controls around heavy pressure-vessel transport and foundation piling kept milestones transparent for client stakeholders. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1774323357614
  },
  {
    "id": 662,
    "authorId": "seed-cust-taziz-methanol-11",
    "kind": "customer",
    "subject": "taziz-methanol",
    "rating": 4,
    "displayName": "Molly Butler · Jubail, Saudi Arabia",
    "body": "Technical quality on Al Ruwais industrial zone shared jetty and pipeline tie-ins met specification, with minor weather-related float adjustments. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1775703995106
  },
  {
    "id": 663,
    "authorId": "seed-cust-taziz-methanol-12",
    "kind": "customer",
    "subject": "taziz-methanol",
    "rating": 5,
    "displayName": "Michelle Barrett · Rotterdam, Netherlands",
    "body": "Coordination during Tecnicas Reunidas detailed engineering and procurement stood out compared to similar-scale builds in Al Ruwais, UAE. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1760713878669
  },
  {
    "id": 664,
    "authorId": "seed-cust-taziz-methanol-13",
    "kind": "customer",
    "subject": "taziz-methanol",
    "rating": 4,
    "displayName": "Andrew Emerson · Madrid, Spain",
    "body": "Contractor teams managed low-carbon methanol synthesis loop and reformer erection reliably once early procurement bottlenecks were cleared. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1763951435014
  },
  {
    "id": 665,
    "authorId": "seed-cust-taziz-methanol-14",
    "kind": "customer",
    "subject": "taziz-methanol",
    "rating": 5,
    "displayName": "Oliver Gonzales · Jubail, Saudi Arabia",
    "body": "Coordination during Tecnicas Reunidas detailed engineering and procurement stood out compared to similar-scale builds in Al Ruwais, UAE. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1796016881607
  },
  {
    "id": 666,
    "authorId": "seed-cust-taziz-methanol-15",
    "kind": "customer",
    "subject": "taziz-methanol",
    "rating": 4,
    "displayName": "Nolan Callahan · Barcelona, Spain",
    "body": "Technical quality on Tecnicas Reunidas detailed engineering and procurement met specification, with minor weather-related float adjustments. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1766743677723
  },
  {
    "id": 667,
    "authorId": "seed-cust-port-arthur-lng-1",
    "kind": "customer",
    "subject": "port-arthur-lng",
    "rating": 4.5,
    "displayName": "Paul Hoover · Lyon, France",
    "body": "Deliverables for Train 1 & Train 2 cryogenic heat-exchanger rigging cleared third-party inspection on the first pass. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1757534312407
  },
  {
    "id": 668,
    "authorId": "seed-cust-port-arthur-lng-2",
    "kind": "customer",
    "subject": "port-arthur-lng",
    "rating": 5,
    "displayName": "Gustavo Hyde · Amsterdam, Netherlands",
    "body": "Project controls around Train 1 & Train 2 cryogenic heat-exchanger rigging kept milestones transparent for client stakeholders. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1785258269966
  },
  {
    "id": 669,
    "authorId": "seed-cust-port-arthur-lng-3",
    "kind": "customer",
    "subject": "port-arthur-lng",
    "rating": 5,
    "displayName": "Damian Beltran · Lyon, France",
    "body": "Field execution on Sabine-Neches marine berth dredging and loading arms met our engineering tolerances without major rework. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1762319994575
  },
  {
    "id": 670,
    "authorId": "seed-cust-port-arthur-lng-4",
    "kind": "customer",
    "subject": "port-arthur-lng",
    "rating": 4.5,
    "displayName": "Sarah Black · Limassol, Cyprus",
    "body": "Coordination during Train 1 & Train 2 cryogenic heat-exchanger rigging stood out compared to similar-scale builds in Texas, USA. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1781449375815
  },
  {
    "id": 671,
    "authorId": "seed-cust-port-arthur-lng-5",
    "kind": "customer",
    "subject": "port-arthur-lng",
    "rating": 4,
    "displayName": "Miles Griffith · Manchester, UK",
    "body": "Overall delivery of Bechtel craft-labor productivity and modular piperacks was solid, though interface handoffs in Texas, USA took extra review cycles. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1793736672041
  },
  {
    "id": 672,
    "authorId": "seed-cust-port-arthur-lng-6",
    "kind": "customer",
    "subject": "port-arthur-lng",
    "rating": 4.5,
    "displayName": "Brandon Garrett · Maputo, Mozambique",
    "body": "Deliverables for Train 1 & Train 2 cryogenic heat-exchanger rigging cleared third-party inspection on the first pass. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1783566341345
  },
  {
    "id": 673,
    "authorId": "seed-cust-port-arthur-lng-7",
    "kind": "customer",
    "subject": "port-arthur-lng",
    "rating": 4.5,
    "displayName": "Vanessa Flores · Abu Dhabi, UAE",
    "body": "Project controls around Bechtel craft-labor productivity and modular piperacks kept milestones transparent for client stakeholders. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1785356637763
  },
  {
    "id": 674,
    "authorId": "seed-cust-port-arthur-lng-8",
    "kind": "customer",
    "subject": "port-arthur-lng",
    "rating": 5,
    "displayName": "Erica Hogan · Barcelona, Spain",
    "body": "Deliverables for Bechtel craft-labor productivity and modular piperacks cleared third-party inspection on the first pass. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1783941013023
  },
  {
    "id": 675,
    "authorId": "seed-cust-port-arthur-lng-9",
    "kind": "customer",
    "subject": "port-arthur-lng",
    "rating": 5,
    "displayName": "Kirsten Eaton · Louisville, USA",
    "body": "Coordination during acid-gas removal and refrigeration compressor alignment stood out compared to similar-scale builds in Texas, USA. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1766835979891
  },
  {
    "id": 676,
    "authorId": "seed-cust-port-arthur-lng-10",
    "kind": "customer",
    "subject": "port-arthur-lng",
    "rating": 5,
    "displayName": "Austin Green · Melbourne, Australia",
    "body": "Commissioning teams handled Gulf Coast storm-surge levee and pile-driven foundations with strong QA documentation and safety discipline. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1779773479824
  },
  {
    "id": 677,
    "authorId": "seed-cust-port-arthur-lng-11",
    "kind": "customer",
    "subject": "port-arthur-lng",
    "rating": 4.5,
    "displayName": "Graham Horton · New York, USA",
    "body": "Field execution on acid-gas removal and refrigeration compressor alignment met our engineering tolerances without major rework. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1787497432255
  },
  {
    "id": 678,
    "authorId": "seed-cust-port-arthur-lng-12",
    "kind": "customer",
    "subject": "port-arthur-lng",
    "rating": 4,
    "displayName": "Mark Fowler · Singapore",
    "body": "Contractor teams managed Sabine-Neches marine berth dredging and loading arms reliably once early procurement bottlenecks were cleared. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1785828573596
  },
  {
    "id": 679,
    "authorId": "seed-cust-port-arthur-lng-13",
    "kind": "customer",
    "subject": "port-arthur-lng",
    "rating": 4.5,
    "displayName": "Linda Jones · Chicago, USA",
    "body": "Coordination during Train 1 & Train 2 cryogenic heat-exchanger rigging stood out compared to similar-scale builds in Texas, USA. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1782009040982
  },
  {
    "id": 680,
    "authorId": "seed-cust-port-arthur-lng-14",
    "kind": "customer",
    "subject": "port-arthur-lng",
    "rating": 5,
    "displayName": "Ronald Henry · Gliwice, Poland",
    "body": "Project controls around Sabine-Neches marine berth dredging and loading arms kept milestones transparent for client stakeholders. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1786316739058
  },
  {
    "id": 681,
    "authorId": "seed-cust-port-arthur-lng-15",
    "kind": "customer",
    "subject": "port-arthur-lng",
    "rating": 4.5,
    "displayName": "Laura Jacobson · Dubai, UAE",
    "body": "Coordination during Train 1 & Train 2 cryogenic heat-exchanger rigging stood out compared to similar-scale builds in Texas, USA. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1791505358942
  },
  {
    "id": 682,
    "authorId": "seed-cust-port-arthur-lng-16",
    "kind": "customer",
    "subject": "port-arthur-lng",
    "rating": 4,
    "displayName": "Helena Hodges · Lyon, France",
    "body": "Technical quality on acid-gas removal and refrigeration compressor alignment met specification, with minor weather-related float adjustments. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1759654395925
  },
  {
    "id": 683,
    "authorId": "seed-cust-port-arthur-lng-17",
    "kind": "customer",
    "subject": "port-arthur-lng",
    "rating": 5,
    "displayName": "Paige Duffy · Al Ruwais, UAE",
    "body": "Project controls around Gulf Coast storm-surge levee and pile-driven foundations kept milestones transparent for client stakeholders. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1790074974917
  },
  {
    "id": 684,
    "authorId": "seed-cust-port-arthur-lng-18",
    "kind": "customer",
    "subject": "port-arthur-lng",
    "rating": 5,
    "displayName": "Allison Duncan · Louisville, USA",
    "body": "Field execution on LNG storage tank full-containment inner-wall welding met our engineering tolerances without major rework. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1775741832395
  },
  {
    "id": 685,
    "authorId": "seed-cust-uthmaniyah-gas-plant-1",
    "kind": "customer",
    "subject": "uthmaniyah-gas-plant",
    "rating": 4,
    "displayName": "Stephen Chandler · Rotterdam, Netherlands",
    "body": "Contractor teams managed sulfur-recovery unit and amine-sweetening vessel erection reliably once early procurement bottlenecks were cleared. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1766745392650
  },
  {
    "id": 686,
    "authorId": "seed-cust-uthmaniyah-gas-plant-2",
    "kind": "customer",
    "subject": "uthmaniyah-gas-plant",
    "rating": 5,
    "displayName": "Logan Berg · Osaka, Japan",
    "body": "Coordination during high-temperature desert concrete curing and shade protocols stood out compared to similar-scale builds in Eastern Province, Saudi Arabia. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1763822392315
  },
  {
    "id": 687,
    "authorId": "seed-cust-uthmaniyah-gas-plant-3",
    "kind": "customer",
    "subject": "uthmaniyah-gas-plant",
    "rating": 4,
    "displayName": "Maya Cole · Rotterdam, Netherlands",
    "body": "Technical quality on gas-compression train foundation grouting and alignment met specification, with minor weather-related float adjustments. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1762492767713
  },
  {
    "id": 688,
    "authorId": "seed-cust-uthmaniyah-gas-plant-4",
    "kind": "customer",
    "subject": "uthmaniyah-gas-plant",
    "rating": 5,
    "displayName": "Liam Alexander · Dallas, USA",
    "body": "Coordination during Samsung E&A EPC schedule tracking and vendor expediting stood out compared to similar-scale builds in Eastern Province, Saudi Arabia. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1763934804518
  },
  {
    "id": 689,
    "authorId": "seed-cust-uthmaniyah-gas-plant-5",
    "kind": "customer",
    "subject": "uthmaniyah-gas-plant",
    "rating": 4.5,
    "displayName": "George Jordan · Houston, USA",
    "body": "Coordination during Samsung E&A EPC schedule tracking and vendor expediting stood out compared to similar-scale builds in Eastern Province, Saudi Arabia. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1775947263607
  },
  {
    "id": 690,
    "authorId": "seed-cust-uthmaniyah-gas-plant-6",
    "kind": "customer",
    "subject": "uthmaniyah-gas-plant",
    "rating": 4.5,
    "displayName": "Katherine Alexander · Abu Dhabi, UAE",
    "body": "Coordination during Samsung E&A EPC schedule tracking and vendor expediting stood out compared to similar-scale builds in Eastern Province, Saudi Arabia. Site leadership responded constructively whenever design clarifications came up.",
    "updatedAt": 1769444374765
  },
  {
    "id": 691,
    "authorId": "seed-cust-uthmaniyah-gas-plant-7",
    "kind": "customer",
    "subject": "uthmaniyah-gas-plant",
    "rating": 4.5,
    "displayName": "Rosa Cole · Dammam, Saudi Arabia",
    "body": "Project controls around sulfur-recovery unit and amine-sweetening vessel erection kept milestones transparent for client stakeholders. Change-order transparency and joint walkdowns helped close punch-list items cleanly.",
    "updatedAt": 1779474531304
  },
  {
    "id": 692,
    "authorId": "seed-cust-uthmaniyah-gas-plant-8",
    "kind": "customer",
    "subject": "uthmaniyah-gas-plant",
    "rating": 4.5,
    "displayName": "Jared Hunt · Rome, Italy",
    "body": "Field execution on Samsung E&A EPC schedule tracking and vendor expediting met our engineering tolerances without major rework. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1783365910132
  },
  {
    "id": 693,
    "authorId": "seed-cust-uthmaniyah-gas-plant-9",
    "kind": "customer",
    "subject": "uthmaniyah-gas-plant",
    "rating": 5,
    "displayName": "Gavin Horne · Denver, USA",
    "body": "Deliverables for flare-header tie-in and plant-wide ESD loop checks cleared third-party inspection on the first pass. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1794759828668
  },
  {
    "id": 694,
    "authorId": "seed-cust-uthmaniyah-gas-plant-10",
    "kind": "customer",
    "subject": "uthmaniyah-gas-plant",
    "rating": 5,
    "displayName": "Madeline Brown · Tokyo, Japan",
    "body": "Deliverables for Samsung E&A EPC schedule tracking and vendor expediting cleared third-party inspection on the first pass. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1762618078871
  },
  {
    "id": 695,
    "authorId": "seed-cust-uthmaniyah-gas-plant-11",
    "kind": "customer",
    "subject": "uthmaniyah-gas-plant",
    "rating": 4.5,
    "displayName": "Louis Burns · Jubail, Saudi Arabia",
    "body": "Project controls around Samsung E&A EPC schedule tracking and vendor expediting kept milestones transparent for client stakeholders. Weekly progress dashboards and RFI turnaround times remained dependable.",
    "updatedAt": 1794015967507
  },
  {
    "id": 696,
    "authorId": "seed-cust-uthmaniyah-gas-plant-12",
    "kind": "customer",
    "subject": "uthmaniyah-gas-plant",
    "rating": 5,
    "displayName": "Nathaniel Hughes · Katowice, Poland",
    "body": "Commissioning teams handled sulfur-recovery unit and amine-sweetening vessel erection with strong QA documentation and safety discipline. Material traceability and weld/concrete test logs were well organized for handover.",
    "updatedAt": 1785863394953
  },
  {
    "id": 697,
    "authorId": "seed-cust-uthmaniyah-gas-plant-13",
    "kind": "customer",
    "subject": "uthmaniyah-gas-plant",
    "rating": 5,
    "displayName": "Nolan Gallegos · London, UK",
    "body": "Project controls around high-temperature desert concrete curing and shade protocols kept milestones transparent for client stakeholders. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1779890011979
  },
  {
    "id": 698,
    "authorId": "seed-cust-uthmaniyah-gas-plant-14",
    "kind": "customer",
    "subject": "uthmaniyah-gas-plant",
    "rating": 4.5,
    "displayName": "Elliott Collins · Al Ruwais, UAE",
    "body": "Deliverables for sulfur-recovery unit and amine-sweetening vessel erection cleared third-party inspection on the first pass. Safety briefings and permit-to-work audits were consistently enforced on site.",
    "updatedAt": 1786942841773
  }
];

export function querySeedReviews(
  kind: 'customer' | 'employee',
  subject: string,
  page: number,
  size: number,
) {
  const filtered = SEED_REVIEWS.filter(
    (r) => r.kind === kind && (!subject || r.subject === subject),
  ).sort((a, b) => b.updatedAt - a.updatedAt || b.id - a.id);

  const total = filtered.length;
  const average = total
    ? Math.round(
        (filtered.reduce((sum, r) => sum + r.rating, 0) / total) * 10,
      ) / 10
    : null;
  const breakdown: Record<number, number> = {
    5: 0,
    4.5: 0,
    4: 0,
    3.5: 0,
    3: 0,
    2.5: 0,
    2: 0,
    1: 0,
  };
  for (const r of filtered) {
    if (r.rating >= 1 && r.rating <= 5) {
      breakdown[r.rating] = (breakdown[r.rating] || 0) + 1;
    }
  }
  const items = filtered
    .slice((page - 1) * size, page * size)
    .map((r) => ({
      id: r.id,
      kind: r.kind,
      subject: r.subject,
      rating: r.rating,
      displayName: r.displayName,
      body: r.body,
      updatedAt: r.updatedAt,
      mine: 0,
    }));

  return { total, average, breakdown, items };
}
