// Auto-generated from Asset Map.xlsx
// This file contains the business directory for Loughrea

export interface Business {
  id: number;
  name: string;
  category: string;
  icon: string;
  color: string;
  location: {
    lat: number;
    lng: number;
  };
  address: string;
}

export const CATEGORIES = [
  "Schools",
  "Churches",
  "Clinics",
  "Library",
  "Recreation Center",
  "Social Club",
  "Tourist Attractions",
  "Institutions"
] as const;

export type CategoryType = typeof CATEGORIES[number];

export const CATEGORY_CONFIG: Record<CategoryType, { icon: string; color: string }> = {
  "Schools": {
    "icon": "🏫",
    "color": "#3B82F6"
  },
  "Churches": {
    "icon": "⛪",
    "color": "#8B5CF6"
  },
  "Clinics": {
    "icon": "🏥",
    "color": "#EF4444"
  },
  "Library": {
    "icon": "📚",
    "color": "#10B981"
  },
  "Recreation Center": {
    "icon": "🏋️",
    "color": "#F59E0B"
  },
  "Social Club": {
    "icon": "👥",
    "color": "#EC4899"
  },
  "Tourist Attractions": {
    "icon": "🏛️",
    "color": "#14B8A6"
  },
  "Institutions": {
    "icon": "🏢",
    "color": "#6366F1"
  }
};

export const businesses: Business[] = [
  {
    "id": 1,
    "name": "St. Brendan's Boys National School",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19809876795969,
      "lng": -8.569629933412838
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 2,
    "name": "St. Brendan's Cathedral",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19903635376186,
      "lng": -8.56996000673066
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 3,
    "name": "Main Street Clinic",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.199302102163024,
      "lng": -8.562848295361558
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 4,
    "name": "Loughrea Library",
    "category": "Library",
    "icon": "📚",
    "color": "#10B981",
    "location": {
      "lat": 53.193734243057605,
      "lng": -8.561079823686159
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 5,
    "name": "37 Degrees Fitness",
    "category": "Recreation Center",
    "icon": "🏋️",
    "color": "#F59E0B",
    "location": {
      "lat": 53.198878819086595,
      "lng": -8.564506052551662
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 6,
    "name": "Youth Work Ireland Galway",
    "category": "Social Club",
    "icon": "👥",
    "color": "#EC4899",
    "location": {
      "lat": 53.20156537619623,
      "lng": -8.569427814975432
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 7,
    "name": "Stoney Brennan",
    "category": "Tourist Attractions",
    "icon": "🏛️",
    "color": "#14B8A6",
    "location": {
      "lat": 53.19722583242753,
      "lng": -8.563589074468151
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 8,
    "name": "St. Itas Primary School",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19906746777548,
      "lng": -8.561980267569526
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 9,
    "name": "St. Mary's Abbey",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19496295082844,
      "lng": -8.561051091478724
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 10,
    "name": "St. Brendan's Medical Centre",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19385091597317,
      "lng": -8.567422769415241
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 11,
    "name": "Small Libraries",
    "category": "Library",
    "icon": "📚",
    "color": "#10B981",
    "location": {
      "lat": 53.19773148632707,
      "lng": -8.567562506522025
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 12,
    "name": "The High Performance Unit",
    "category": "Recreation Center",
    "icon": "🏋️",
    "color": "#F59E0B",
    "location": {
      "lat": 53.192777672595554,
      "lng": -8.562016693421455
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 13,
    "name": "Theatre Groups",
    "category": "Social Club",
    "icon": "👥",
    "color": "#EC4899",
    "location": {
      "lat": 53.19413015439239,
      "lng": -8.56926062213794
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 14,
    "name": "Town Gate",
    "category": "Tourist Attractions",
    "icon": "🏛️",
    "color": "#14B8A6",
    "location": {
      "lat": 53.19490811597388,
      "lng": -8.562534873587252
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 15,
    "name": "Gaeilscoil Riabhach",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.1924766534101,
      "lng": -8.563341107017683
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 16,
    "name": "Protestant",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19566861561358,
      "lng": -8.563956954062087
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 17,
    "name": "Lakeshore Medical Centre",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19930631417882,
      "lng": -8.56107318023036
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 18,
    "name": "Family Resource Centre Library",
    "category": "Library",
    "icon": "📚",
    "color": "#10B981",
    "location": {
      "lat": 53.20068599635206,
      "lng": -8.563387278180455
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 19,
    "name": "S1 Healthy",
    "category": "Recreation Center",
    "icon": "🏋️",
    "color": "#F59E0B",
    "location": {
      "lat": 53.198776355425686,
      "lng": -8.56327735682109
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 20,
    "name": "Bravo Theatre Group",
    "category": "Social Club",
    "icon": "👥",
    "color": "#EC4899",
    "location": {
      "lat": 53.19364691626771,
      "lng": -8.567544002593994
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 21,
    "name": "Crannogs",
    "category": "Tourist Attractions",
    "icon": "🏛️",
    "color": "#14B8A6",
    "location": {
      "lat": 53.20137939263817,
      "lng": -8.562753922239612
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 22,
    "name": "Secondary Schools",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.20162409266835,
      "lng": -8.5632079897168
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 23,
    "name": "Worship Church",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19770571765816,
      "lng": -8.564111495984431
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 24,
    "name": "Veterinary",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.197540853708546,
      "lng": -8.567184196063018
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 25,
    "name": "School Libraries",
    "category": "Library",
    "icon": "📚",
    "color": "#10B981",
    "location": {
      "lat": 53.19859799041314,
      "lng": -8.569988652408766
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 26,
    "name": "Yoga",
    "category": "Recreation Center",
    "icon": "🏋️",
    "color": "#F59E0B",
    "location": {
      "lat": 53.197296921751644,
      "lng": -8.563870629054758
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 27,
    "name": "Loughrea Youth Theatre",
    "category": "Social Club",
    "icon": "👥",
    "color": "#EC4899",
    "location": {
      "lat": 53.20070569867882,
      "lng": -8.566157667275743
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 28,
    "name": "GAA Plaque",
    "category": "Tourist Attractions",
    "icon": "🏛️",
    "color": "#14B8A6",
    "location": {
      "lat": 53.19594914887443,
      "lng": -8.568588990800334
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 29,
    "name": "St. Brigid's",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.202210865562925,
      "lng": -8.567410288084682
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 30,
    "name": "Jehovah's Witness",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19939227094365,
      "lng": -8.562107220585442
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 31,
    "name": "Lakeside Veterinary Centre",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.199881718658325,
      "lng": -8.56703718129564
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 32,
    "name": "Malvina",
    "category": "Recreation Center",
    "icon": "🏋️",
    "color": "#F59E0B",
    "location": {
      "lat": 53.20219362281812,
      "lng": -8.561234479448782
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 33,
    "name": "Railway Station",
    "category": "Tourist Attractions",
    "icon": "🏛️",
    "color": "#14B8A6",
    "location": {
      "lat": 53.2012593487401,
      "lng": -8.568772743205004
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 34,
    "name": "St. Raphael's College",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19446512551157,
      "lng": -8.56395556935366
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 35,
    "name": "JW.ORG",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19288212346333,
      "lng": -8.570422972554082
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 36,
    "name": "Railway Veterinary",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19828730754757,
      "lng": -8.563174864561214
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 37,
    "name": "The Health Hub",
    "category": "Recreation Center",
    "icon": "🏋️",
    "color": "#F59E0B",
    "location": {
      "lat": 53.199170592827755,
      "lng": -8.56924050272475
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 38,
    "name": "Richard Be Burgo Castle Site",
    "category": "Tourist Attractions",
    "icon": "🏛️",
    "color": "#14B8A6",
    "location": {
      "lat": 53.19887505532134,
      "lng": -8.56339438261871
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 39,
    "name": "Pre-Schools/Creches",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19285149125386,
      "lng": -8.570307940168703
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 345,
    "name": "Other",
    "category": "Library",
    "icon": "📚",
    "color": "#10B981",
    "location": {
      "lat": 53.192583211260946,
      "lng": -8.564371481737728
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 41,
    "name": "Pet Paws Physio",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.1985183090198,
      "lng": -8.570802734517603
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 42,
    "name": "Outdoor Facilities",
    "category": "Recreation Center",
    "icon": "🏋️",
    "color": "#F59E0B",
    "location": {
      "lat": 53.20119743980941,
      "lng": -8.57023267488633
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 43,
    "name": "Potato Market",
    "category": "Tourist Attractions",
    "icon": "🏛️",
    "color": "#14B8A6",
    "location": {
      "lat": 53.195464381540276,
      "lng": -8.5665993447357
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 44,
    "name": "Mothercare Creche & Montessori",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.20222857202658,
      "lng": -8.564719484590611
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 45,
    "name": "Assembly of God Mission",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19375303545459,
      "lng": -8.569667267971122
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 46,
    "name": "Dentists",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.197041343847935,
      "lng": -8.570141045443176
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 47,
    "name": "The Walks",
    "category": "Recreation Center",
    "icon": "🏋️",
    "color": "#F59E0B",
    "location": {
      "lat": 53.20212573937196,
      "lng": -8.56159975609733
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 48,
    "name": "Religious",
    "category": "Tourist Attractions",
    "icon": "🏛️",
    "color": "#14B8A6",
    "location": {
      "lat": 53.1991538935685,
      "lng": -8.563693016655396
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 49,
    "name": "Bright Begginnings Creche & Montessori",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.20189053025579,
      "lng": -8.567968930945383
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 50,
    "name": "Loughrea Dental",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.201907291584504,
      "lng": -8.562609777889094
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 51,
    "name": "Playground and Outdoor Gym Equipment Loughrea",
    "category": "Recreation Center",
    "icon": "🏋️",
    "color": "#F59E0B",
    "location": {
      "lat": 53.19477608674856,
      "lng": -8.566688649974914
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 52,
    "name": "Clonfert Bishop House",
    "category": "Tourist Attractions",
    "icon": "🏛️",
    "color": "#14B8A6",
    "location": {
      "lat": 53.19642832882522,
      "lng": -8.570039859625522
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 53,
    "name": "Loughrea Community Pre-School",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19364560146969,
      "lng": -8.567299751529605
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 54,
    "name": "Dental Laboratory",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.196931614733266,
      "lng": -8.567017355556313
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 55,
    "name": "Corry's Field",
    "category": "Recreation Center",
    "icon": "🏋️",
    "color": "#F59E0B",
    "location": {
      "lat": 53.19932197507326,
      "lng": -8.56603998677803
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 56,
    "name": "St. Brigid's Well",
    "category": "Tourist Attractions",
    "icon": "🏛️",
    "color": "#14B8A6",
    "location": {
      "lat": 53.19456950283693,
      "lng": -8.561210278339267
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 57,
    "name": "Riverview Montessori",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19909092219733,
      "lng": -8.56361815557379
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 58,
    "name": "Seaport Dental",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.193302587119796,
      "lng": -8.56184396921463
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 59,
    "name": "Garrybreeda Playground",
    "category": "Recreation Center",
    "icon": "🏋️",
    "color": "#F59E0B",
    "location": {
      "lat": 53.19500341600748,
      "lng": -8.564993665917903
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 60,
    "name": "Clonfert Diocesan Museum",
    "category": "Tourist Attractions",
    "icon": "🏛️",
    "color": "#14B8A6",
    "location": {
      "lat": 53.19269308648044,
      "lng": -8.565466616965567
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 62,
    "name": "Opticians",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19919630585336,
      "lng": -8.564275647475688
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 260,
    "name": "Sports",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19277401016897,
      "lng": -8.561260583690878
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 64,
    "name": "Loughrea Music School",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.193760402934366,
      "lng": -8.565369716433395
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 65,
    "name": "Smith O Mahony",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.20101874568702,
      "lng": -8.568831126610192
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 66,
    "name": "Boxing gym",
    "category": "Recreation Center",
    "icon": "🏋️",
    "color": "#F59E0B",
    "location": {
      "lat": 53.198939404600985,
      "lng": -8.561447816350706
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 67,
    "name": "Monarch Brazillian Jiu-jitsu Academy",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19554064977243,
      "lng": -8.56544718699738
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 68,
    "name": "Spectacular",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19689802825656,
      "lng": -8.570696829336137
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 69,
    "name": "Tennis Court",
    "category": "Recreation Center",
    "icon": "🏋️",
    "color": "#F59E0B",
    "location": {
      "lat": 53.194744588303976,
      "lng": -8.562557614945522
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 70,
    "name": "Alison - Training & Education Headquarters.",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.198884226257306,
      "lng": -8.561765603050663
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 71,
    "name": "Beauty Clinics",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19267902510425,
      "lng": -8.569521110117272
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 72,
    "name": "Loughrea Golf Driving Range",
    "category": "Recreation Center",
    "icon": "🏋️",
    "color": "#F59E0B",
    "location": {
      "lat": 53.19479902138294,
      "lng": -8.56599020385371
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 73,
    "name": "Skincare & Beauty Clinic",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19592489090981,
      "lng": -8.562091017459446
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 74,
    "name": "GAA Pitch",
    "category": "Recreation Center",
    "icon": "🏋️",
    "color": "#F59E0B",
    "location": {
      "lat": 53.19428126499726,
      "lng": -8.562287307694396
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 75,
    "name": "Platinum Reflections",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19500457584671,
      "lng": -8.563910921353369
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 76,
    "name": "Laserderm Clinic",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.200833479171806,
      "lng": -8.568231683536343
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 77,
    "name": "Restore",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19836249335964,
      "lng": -8.567812269033578
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 79,
    "name": "The Press Play Organisation",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.202028416431254,
      "lng": -8.56507696778969
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 80,
    "name": "Physiotherapy",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.194353646269484,
      "lng": -8.567962372144029
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 81,
    "name": "AD Podiatry Physiotherapy",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19371416712377,
      "lng": -8.570825242247718
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 82,
    "name": "Economic Assets",
    "category": "Institutions",
    "icon": "📍",
    "color": "#6B7280",
    "location": {
      "lat": 53.1929001307773,
      "lng": -8.5613897977009
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 83,
    "name": "Restaurants",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.193322176609605,
      "lng": -8.564010372674312
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 84,
    "name": "Salons",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19401865405156,
      "lng": -8.565700379228531
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 85,
    "name": "Financial",
    "category": "Library",
    "icon": "📚",
    "color": "#10B981",
    "location": {
      "lat": 53.194498296282774,
      "lng": -8.56170903382169
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 86,
    "name": "Human Capital",
    "category": "Recreation Center",
    "icon": "🏋️",
    "color": "#F59E0B",
    "location": {
      "lat": 53.19428002565273,
      "lng": -8.569112453300358
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 87,
    "name": "Graveyards",
    "category": "Social Club",
    "icon": "👥",
    "color": "#EC4899",
    "location": {
      "lat": 53.195599686119905,
      "lng": -8.561333115368518
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 88,
    "name": "Markets",
    "category": "Tourist Attractions",
    "icon": "🏛️",
    "color": "#14B8A6",
    "location": {
      "lat": 53.20163676397437,
      "lng": -8.567092652694885
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 89,
    "name": "Companies",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19793643945048,
      "lng": -8.56342179249273
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 90,
    "name": "Main Restaurants",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19295388114641,
      "lng": -8.564471486020775
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 91,
    "name": "Beauty",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19552875010424,
      "lng": -8.564187022973156
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 92,
    "name": "Banks",
    "category": "Library",
    "icon": "📚",
    "color": "#10B981",
    "location": {
      "lat": 53.19890675684885,
      "lng": -8.566280513169234
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 93,
    "name": "Training",
    "category": "Recreation Center",
    "icon": "🏋️",
    "color": "#F59E0B",
    "location": {
      "lat": 53.19837794319475,
      "lng": -8.570980881348222
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 94,
    "name": "Graveyard Only",
    "category": "Social Club",
    "icon": "👥",
    "color": "#EC4899",
    "location": {
      "lat": 53.19673145265141,
      "lng": -8.562936729255105
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 95,
    "name": "Fish Market",
    "category": "Tourist Attractions",
    "icon": "🏛️",
    "color": "#14B8A6",
    "location": {
      "lat": 53.201092857369446,
      "lng": -8.564739088106883
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 96,
    "name": "Chanelle",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.193557281757144,
      "lng": -8.563855181440243
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 97,
    "name": "Il Porceto",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19466828137129,
      "lng": -8.570971144594143
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 98,
    "name": "Natural Beauty",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19976114315051,
      "lng": -8.570193877376981
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 99,
    "name": "AIB",
    "category": "Library",
    "icon": "📚",
    "color": "#10B981",
    "location": {
      "lat": 53.20021821048171,
      "lng": -8.56655075801936
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 100,
    "name": "GRETB Further Education and Training (FET) Centre",
    "category": "Recreation Center",
    "icon": "🏋️",
    "color": "#F59E0B",
    "location": {
      "lat": 53.19448657320678,
      "lng": -8.563148026753604
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 101,
    "name": "Mount Pleasant",
    "category": "Social Club",
    "icon": "👥",
    "color": "#EC4899",
    "location": {
      "lat": 53.20142000667078,
      "lng": -8.56165324686823
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 102,
    "name": "ALS Minerals",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.192574748807836,
      "lng": -8.561588830594735
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 103,
    "name": "Weavers",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19826586875319,
      "lng": -8.565090715651042
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 104,
    "name": "Chica Bella",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19683653750876,
      "lng": -8.564985881234623
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 105,
    "name": "Bank of Ireland",
    "category": "Library",
    "icon": "📚",
    "color": "#10B981",
    "location": {
      "lat": 53.19706394364668,
      "lng": -8.569729640540992
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 106,
    "name": "Alison",
    "category": "Recreation Center",
    "icon": "🏋️",
    "color": "#F59E0B",
    "location": {
      "lat": 53.19640341046979,
      "lng": -8.561677570518198
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 107,
    "name": "Garrybreeda",
    "category": "Social Club",
    "icon": "👥",
    "color": "#EC4899",
    "location": {
      "lat": 53.19623336521044,
      "lng": -8.56596671313979
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 108,
    "name": "Glanua",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.201664804084594,
      "lng": -8.56925781313705
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 109,
    "name": "Ken's",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19738980304658,
      "lng": -8.569676416207027
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 110,
    "name": "The Beauty Bee",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.20012498767598,
      "lng": -8.568573868224128
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 112,
    "name": "Advice",
    "category": "Recreation Center",
    "icon": "🏋️",
    "color": "#F59E0B",
    "location": {
      "lat": 53.20011444704719,
      "lng": -8.569173715270045
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 113,
    "name": "Connected to a Church",
    "category": "Social Club",
    "icon": "👥",
    "color": "#EC4899",
    "location": {
      "lat": 53.201206120086084,
      "lng": -8.5673552039096
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 114,
    "name": "Grocery",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19744963536242,
      "lng": -8.568529833458134
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 115,
    "name": "Amore Ristorante",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19563840478965,
      "lng": -8.569834468761403
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 116,
    "name": "Mixed Co. Boutique",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.1997791621782,
      "lng": -8.568731453661355
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 117,
    "name": "Keary Auctioneering",
    "category": "Library",
    "icon": "📚",
    "color": "#10B981",
    "location": {
      "lat": 53.195234907443236,
      "lng": -8.565159823783212
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 118,
    "name": "MABS",
    "category": "Recreation Center",
    "icon": "🏋️",
    "color": "#F59E0B",
    "location": {
      "lat": 53.19777992864116,
      "lng": -8.565307622274156
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 119,
    "name": "St. Mary's Abbey's Graveyard",
    "category": "Social Club",
    "icon": "👥",
    "color": "#EC4899",
    "location": {
      "lat": 53.19234981173535,
      "lng": -8.569255206661616
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 120,
    "name": "Aldi",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19270898937536,
      "lng": -8.562895915373971
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 121,
    "name": "Saffron Court",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.198894481979835,
      "lng": -8.56597172486448
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 122,
    "name": "Hair",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19401820523022,
      "lng": -8.567975207449102
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 123,
    "name": "Credit Union",
    "category": "Library",
    "icon": "📚",
    "color": "#10B981",
    "location": {
      "lat": 53.194254198277456,
      "lng": -8.561882870452216
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 124,
    "name": "Road Safety Authority (RSA)",
    "category": "Recreation Center",
    "icon": "🏋️",
    "color": "#F59E0B",
    "location": {
      "lat": 53.19797539488044,
      "lng": -8.570783092152176
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 125,
    "name": "Supervalu",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.1997424578727,
      "lng": -8.567583753915047
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 126,
    "name": "Eastern Tandoori",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19544312782846,
      "lng": -8.561513715791255
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 127,
    "name": "Beauty Ambition",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.1995868884734,
      "lng": -8.570737462629953
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 128,
    "name": "An Post",
    "category": "Library",
    "icon": "📚",
    "color": "#10B981",
    "location": {
      "lat": 53.19296581925945,
      "lng": -8.568915367917473
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 129,
    "name": "Eurospar",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.194100484481865,
      "lng": -8.564795920073472
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 130,
    "name": "Shanghai house",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19810444233643,
      "lng": -8.561903980868765
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 131,
    "name": "It's Umo Chuisle",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19863414014437,
      "lng": -8.564582021078616
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 132,
    "name": "Centra",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.198760309787836,
      "lng": -8.567901578537668
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 133,
    "name": "Mai Asian Street Food",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.200544606523,
      "lng": -8.56222265757561
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 134,
    "name": "Ash",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.196172077840444,
      "lng": -8.567258264946034
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 135,
    "name": "Donlon's Fruit & Veg",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19696670309947,
      "lng": -8.565183385687181
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 136,
    "name": "Fast Food",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19729282552047,
      "lng": -8.564693441998806
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 137,
    "name": "Locks of Hairs",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.198598716662524,
      "lng": -8.567194190526727
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 138,
    "name": "Loughnane's Butchers",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19256268694046,
      "lng": -8.564789765866548
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 139,
    "name": "Supermac's",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.200922304522315,
      "lng": -8.570000128079922
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 140,
    "name": "Kutz & Kreations",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19807229778702,
      "lng": -8.56929581662086
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 141,
    "name": "Pet Stores",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19415377668155,
      "lng": -8.568364722156728
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 142,
    "name": "Chicken Club",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19680548663425,
      "lng": -8.562595057365282
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 143,
    "name": "Hair Design",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19514299364652,
      "lng": -8.563071735462604
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 144,
    "name": "Petshop Discount Warehouse",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.20190432108462,
      "lng": -8.564477938650784
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 145,
    "name": "Express Pizza & Kebab",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.200928887607745,
      "lng": -8.568735318821338
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 146,
    "name": "Elevate",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19404774025396,
      "lng": -8.569402481984207
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 147,
    "name": "Wag 'n' Tail",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19655832559056,
      "lng": -8.561479660377051
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 148,
    "name": "Margarita's",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.20188487918549,
      "lng": -8.568839929826238
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 149,
    "name": "Salon 11",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19762934938785,
      "lng": -8.564934382030755
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 150,
    "name": "International",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.195619245911274,
      "lng": -8.564054000742567
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 151,
    "name": "Apache Pizza",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19377947878096,
      "lng": -8.565448537705159
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 152,
    "name": "Tanning",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.1950642976354,
      "lng": -8.563645606451558
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 153,
    "name": "Link Brazil",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.194137055485356,
      "lng": -8.56567593180465
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 154,
    "name": "Mixed - Café/Bar/Bistro",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19294519014108,
      "lng": -8.565385489116165
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 155,
    "name": "Sun Paradise",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.195638473785124,
      "lng": -8.5610100050613
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 156,
    "name": "Fresh Pol",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19578748201298,
      "lng": -8.569516307459173
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 157,
    "name": "67 Main Street",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.20018119281406,
      "lng": -8.566248809356258
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 158,
    "name": "Grooming",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.196461419695794,
      "lng": -8.564617737664394
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 159,
    "name": "Asian Arabic Food - Al Salam",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19932885088559,
      "lng": -8.56214761478245
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 160,
    "name": "Maggie Mays",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.200282710139874,
      "lng": -8.565095946876891
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 161,
    "name": "Style A Pooch",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.193988833319544,
      "lng": -8.565770709030087
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 162,
    "name": "Health Stores",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19481570574248,
      "lng": -8.566336190821316
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 163,
    "name": "Frank and Honest",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19823172863519,
      "lng": -8.561373415840766
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 164,
    "name": "The Health Store",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.1992194624598,
      "lng": -8.566514759768232
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 165,
    "name": "The Auld Triangle",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.199274177888924,
      "lng": -8.56813694627832
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 166,
    "name": "Apple Health Store",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.20092652677613,
      "lng": -8.561505055903636
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 167,
    "name": "Roots",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19908356350596,
      "lng": -8.567732848821677
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 168,
    "name": "Clothes Shop",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.200583840613945,
      "lng": -8.562307268919271
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 169,
    "name": "Cafes",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19431941636002,
      "lng": -8.56419528667704
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 170,
    "name": "Guna Deas",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19265523960646,
      "lng": -8.563321954501573
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 171,
    "name": "Coffee Junction",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19538037699806,
      "lng": -8.566703778380145
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 172,
    "name": "Styles Secrets",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.194554868869666,
      "lng": -8.569888762853157
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 173,
    "name": "Slow Roast",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19539259822069,
      "lng": -8.566437017494863
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 174,
    "name": "Love It",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.20015932653974,
      "lng": -8.5679021964693
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 175,
    "name": "Hope's Bakery",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19925884013712,
      "lng": -8.566393678506314
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 176,
    "name": "Timeless Boutique",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.197326448105414,
      "lng": -8.564469130608893
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 177,
    "name": "The Willow Café",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.201757063477096,
      "lng": -8.566858977738903
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 178,
    "name": "Martin Fahy",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19524545033707,
      "lng": -8.565552965564283
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 179,
    "name": "Chef's Café",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19313347181441,
      "lng": -8.56989084397693
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 180,
    "name": "Born",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19858105719561,
      "lng": -8.562222959327896
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 181,
    "name": "Café Rea",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.20170369807545,
      "lng": -8.563756873772567
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 182,
    "name": "Dervan's",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.195431939293776,
      "lng": -8.569536724093352
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 183,
    "name": "Café Jaz",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.2019997398745,
      "lng": -8.568308258294117
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 184,
    "name": "Toy Stores",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.192303784581206,
      "lng": -8.562615462813852
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 185,
    "name": "Public House",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.2019182610119,
      "lng": -8.56387542034411
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 186,
    "name": "World of Wonder",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19936970567185,
      "lng": -8.56991413080819
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 187,
    "name": "E. Morrisey",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19252958119779,
      "lng": -8.56902701452429
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 188,
    "name": "Toymaster",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.1957147994222,
      "lng": -8.562512614802055
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 189,
    "name": "An Sibin",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.198231965233575,
      "lng": -8.570090208588912
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 190,
    "name": "An Teach Beag",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.20081587218494,
      "lng": -8.564703716488586
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 191,
    "name": "As It Grows",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.20222677750559,
      "lng": -8.566685910948095
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 192,
    "name": "Keary's Bar",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19448008596275,
      "lng": -8.563361548420945
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 193,
    "name": "Linda's Flower Shop",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.195986228485424,
      "lng": -8.566216551988802
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 194,
    "name": "Mc Namee's",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.195888814139174,
      "lng": -8.569461240498308
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 195,
    "name": "Florabunda",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19936271145707,
      "lng": -8.56641952144863
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 196,
    "name": "Charlies",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.20171542409601,
      "lng": -8.565408999628302
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 197,
    "name": "Furniture",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19730162839022,
      "lng": -8.561201219367105
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 198,
    "name": "Madden's",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.20102157770017,
      "lng": -8.567907664040536
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 199,
    "name": "Finns Furniture",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.198056819263115,
      "lng": -8.561015585255175
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 200,
    "name": "Dawdy Renny's",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.198169324181826,
      "lng": -8.568531524491902
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 201,
    "name": "Homeworld",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.20016195203757,
      "lng": -8.561235103296324
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 202,
    "name": "Knights Inn",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19443258388523,
      "lng": -8.563865113645013
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 203,
    "name": "Loughrea Curtain & Blind Centre",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19877112267831,
      "lng": -8.563109638625109
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 204,
    "name": "Ringos Nightclub",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.194381290898214,
      "lng": -8.568139797557587
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 205,
    "name": "Seymours",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19589581724018,
      "lng": -8.570543375826805
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 206,
    "name": "Harneys",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.193615284325226,
      "lng": -8.563808620249814
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 218,
    "name": "Barbershop",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19910184801957,
      "lng": -8.56181110640421
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 208,
    "name": "Arch Bar",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.20019621350358,
      "lng": -8.566093277213156
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 209,
    "name": "Carlos Barbers",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.197262576370214,
      "lng": -8.563924936155157
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 210,
    "name": "Garret's",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.194174284622875,
      "lng": -8.565073234734287
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 211,
    "name": "Turkish Barbers",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.196190614341276,
      "lng": -8.568827725691088
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 212,
    "name": "R.T.J Barbershop",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.20165437051342,
      "lng": -8.562066344695445
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 213,
    "name": "Complex",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.195888494435366,
      "lng": -8.564953673664228
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 214,
    "name": "Ziggy's Barber",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.2017352044939,
      "lng": -8.569512940046748
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 215,
    "name": "Chris Barber",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.199188124234055,
      "lng": -8.569710031848128
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 216,
    "name": "Glynn's Barber",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19309801144657,
      "lng": -8.566669383575642
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 217,
    "name": "Arch Barbers",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.20116389684097,
      "lng": -8.561972817637095
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 219,
    "name": "Accessories/Jewellery Shop",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19860681978729,
      "lng": -8.561851998774006
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 220,
    "name": "Beatty's Jewellers & Accessories",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.196973483655206,
      "lng": -8.569710258321075
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 221,
    "name": "June's Accessories",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19861899114415,
      "lng": -8.564004616257588
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 222,
    "name": "Stationary",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19653790513853,
      "lng": -8.569650915632602
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 223,
    "name": "News 'n' Choose",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.1946525410276,
      "lng": -8.561085477961711
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 224,
    "name": "Loughrea School and Office Supplies",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19858145024748,
      "lng": -8.564974725272297
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 225,
    "name": "Broadbands",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19925299541065,
      "lng": -8.568823847094317
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 226,
    "name": "Vodafone",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19685830448765,
      "lng": -8.561433278419429
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 227,
    "name": "LightNet",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.1963915881512,
      "lng": -8.567490394149186
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 228,
    "name": "Betting Places",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19507219112762,
      "lng": -8.561639857125027
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 229,
    "name": "Paddy Power",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.20077274952361,
      "lng": -8.56604147614568
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 230,
    "name": "Boyle Sports",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19981637864152,
      "lng": -8.562616786233953
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 231,
    "name": "Bar One Racing",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19618965661354,
      "lng": -8.566233252276513
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 232,
    "name": "Fabrics",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19463639256264,
      "lng": -8.568987878982494
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 233,
    "name": "Golden Thread",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.194391993381096,
      "lng": -8.563645267572747
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 234,
    "name": "Needles 'n' Wool",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19662671773732,
      "lng": -8.57050229660503
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 235,
    "name": "Discount",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.20091362307791,
      "lng": -8.56666767961326
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 236,
    "name": "Murphy's Costcutter",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19848086597098,
      "lng": -8.565530757084398
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 237,
    "name": "Billy's",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.2009510429499,
      "lng": -8.563558976490818
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 238,
    "name": "Broderick's",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19295144592735,
      "lng": -8.563506910483303
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 239,
    "name": "Your Stop Connaughtons",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19690988742061,
      "lng": -8.568526875778016
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 240,
    "name": "O'Doherty's Newsagents",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19307386540599,
      "lng": -8.56160725586045
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 241,
    "name": "Shoes",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.20080901630909,
      "lng": -8.563354624373396
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 242,
    "name": "Paul Byrons",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19258030170712,
      "lng": -8.568134171064075
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 243,
    "name": "Tattoos",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.20081515363693,
      "lng": -8.564539962518237
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 244,
    "name": "Alpha Tattoos",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19324365882083,
      "lng": -8.565523031481124
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 245,
    "name": "Vape",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19332302855894,
      "lng": -8.567795608084406
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 246,
    "name": "Vape Express",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19714910154766,
      "lng": -8.564172501917508
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 248,
    "name": "PowerSports",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.193449183587866,
      "lng": -8.567483111491248
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 249,
    "name": "Launderettes",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19875984516588,
      "lng": -8.569188122728802
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 250,
    "name": "Launderette Clothes Cleaning",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.200767460069684,
      "lng": -8.561665089970585
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 252,
    "name": "Recruit Safe",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19296737426719,
      "lng": -8.562536962220014
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 253,
    "name": "Radio",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.199123254111775,
      "lng": -8.561154305053744
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 254,
    "name": "LCR FM",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.194103603752275,
      "lng": -8.570929785933693
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 255,
    "name": "Associations",
    "category": "Institutions",
    "icon": "📍",
    "color": "#6B7280",
    "location": {
      "lat": 53.19576130426733,
      "lng": -8.563307172279112
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 256,
    "name": "Community Groups",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.20165309225234,
      "lng": -8.569646221117962
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 257,
    "name": "Community Services",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.20204357497672,
      "lng": -8.564830572999664
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 258,
    "name": "Clothes",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.20139689014955,
      "lng": -8.562325381197397
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 261,
    "name": "NCBI",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.20097068071177,
      "lng": -8.569916885559042
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 262,
    "name": "Golf Club",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19603429608464,
      "lng": -8.566068958727072
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 263,
    "name": "St. Brendans GAA Loughrea",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19294148449239,
      "lng": -8.566824115254379
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 264,
    "name": "The Closet",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19697737680866,
      "lng": -8.563921429088225
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 265,
    "name": "Rugby Club",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.192719765451024,
      "lng": -8.567986786189158
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 266,
    "name": "Kilconieron GAA",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.196693202326806,
      "lng": -8.570717179264822
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 267,
    "name": "Vincent's - Loughrea (SVP)",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.20173530383871,
      "lng": -8.565328286165764
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 268,
    "name": "Loughrea Tennis Club",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19769373745525,
      "lng": -8.569022159144609
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 269,
    "name": "Craughwell AC",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19972133739073,
      "lng": -8.567764840048051
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 270,
    "name": "Jack and Jill",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19517479478265,
      "lng": -8.568799159124865
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 271,
    "name": "Sarsfield GAA Club",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19237696919244,
      "lng": -8.56126876002227
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 272,
    "name": "Loughrea Triathlon Festival",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.2015963660746,
      "lng": -8.570030066671722
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 273,
    "name": "Animal",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.194305302638234,
      "lng": -8.568064034488717
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 274,
    "name": "Loughrea RFC",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19717967850916,
      "lng": -8.56129011033794
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 275,
    "name": "U15 Shamrocks",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19960218082008,
      "lng": -8.56309008630359
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 276,
    "name": "Galway SPCA",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19750942206403,
      "lng": -8.567208581709412
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 277,
    "name": "Loughrea AC",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19293347334226,
      "lng": -8.56372124314945
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 278,
    "name": "Loughrea Badminton Club",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19748489263418,
      "lng": -8.56833923139545
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 279,
    "name": "Locha Riach Traditional Archery",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19848203326544,
      "lng": -8.56787587549144
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 280,
    "name": "Loughrea Ladies Golf Club",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19690382418887,
      "lng": -8.56569822914528
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 281,
    "name": "Gael na Gaillimhe",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.201739198988385,
      "lng": -8.56343900809636
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 282,
    "name": "East Galway United",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19522016801851,
      "lng": -8.561557284974683
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 283,
    "name": "Leitrim Sports & Recreational Dev Group",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19792121892634,
      "lng": -8.56599682069625
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 284,
    "name": "Loughrea Rams Soccer Club",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19478165630015,
      "lng": -8.566502493620414
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 285,
    "name": "Cemetery",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.1936293795971,
      "lng": -8.567283389264428
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 286,
    "name": "Cappatagle Camogie Club",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.20137576869001,
      "lng": -8.567898224390674
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 287,
    "name": "Mount Pleasant Cemetery",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19796773797461,
      "lng": -8.568672251584434
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 288,
    "name": "Kilnadeema Leitrim GAA",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.193681734059254,
      "lng": -8.562551764306821
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 289,
    "name": "Garrybreeda Cemetery Committee",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.201433662692494,
      "lng": -8.56244868821692
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 290,
    "name": "Seamus O Kelly Players",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19886028936053,
      "lng": -8.569467665491006
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 291,
    "name": "Hall",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.20115830805663,
      "lng": -8.564376479836007
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 297,
    "name": "Family",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.198671221792615,
      "lng": -8.569808381244798
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 293,
    "name": "Ballinakill Hall Renovation",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.196839404704484,
      "lng": -8.566339988548682
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 294,
    "name": "East Galway Family History Society",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19232650262706,
      "lng": -8.56551296808399
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 295,
    "name": "Woodford Youth Club Community Hall",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19254557774223,
      "lng": -8.562134607303923
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 296,
    "name": "Family Cares",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19636647032431,
      "lng": -8.561049108917295
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 298,
    "name": "Parent and Toddler Group",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19246550746586,
      "lng": -8.566624380806807
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 299,
    "name": "Family Resource Centre",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19300157694538,
      "lng": -8.566253611689259
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 300,
    "name": "Family Support",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.20074009719973,
      "lng": -8.567543006925222
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 301,
    "name": "Loughrea Family & Community Centre",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19829615109121,
      "lng": -8.57008047933849
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 302,
    "name": "Community",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19835604181537,
      "lng": -8.567735752974308
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 303,
    "name": "Education",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.20080418337237,
      "lng": -8.567721103369106
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 304,
    "name": "Shannonside Community Group",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19655136315899,
      "lng": -8.564272843868142
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 305,
    "name": "The Harvety Adult Education Centre",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19332356654982,
      "lng": -8.563771642138096
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 306,
    "name": "Leitrim Ballyduggan Community Centre",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.2016290547185,
      "lng": -8.566706256357037
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 307,
    "name": "Youth",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19506357742737,
      "lng": -8.56680246180236
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 308,
    "name": "Loughrea Indian Cultural Community Group",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.197563274514415,
      "lng": -8.566122550050343
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 309,
    "name": "The Project - Youth Centre",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.20036115413194,
      "lng": -8.568493051352565
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 310,
    "name": "Kilrickle Community Hall",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19815648191913,
      "lng": -8.563827947873845
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 312,
    "name": "Abbey Community Centre",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.201509948232044,
      "lng": -8.563915764062335
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 313,
    "name": "Loughrea Men's Shed",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19745719277135,
      "lng": -8.570829270592819
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 314,
    "name": "Support",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19456603237145,
      "lng": -8.566733905642227
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 315,
    "name": "Pals Autism Support Group",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.196759294253546,
      "lng": -8.561849525978
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 316,
    "name": "Loughrea Agri Support Group",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19728589981251,
      "lng": -8.56491765349388
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 317,
    "name": "Support when you need it",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.20047998553392,
      "lng": -8.568141598444688
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 318,
    "name": "Counselling",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.196665441759684,
      "lng": -8.56924521656145
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 319,
    "name": "Affordable Counselling",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.195560670976384,
      "lng": -8.564823676251194
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 320,
    "name": "Counselling for Young People",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.20216121677368,
      "lng": -8.569883697395275
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 321,
    "name": "Group",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19720676448461,
      "lng": -8.566353731284096
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 322,
    "name": "Women's Group",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.20214584327497,
      "lng": -8.565197425700404
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 323,
    "name": "Computer Group",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19472327611223,
      "lng": -8.568568665050217
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 324,
    "name": "Association",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.20218981484015,
      "lng": -8.56570795718761
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 325,
    "name": "Loughrea Anglers Association",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.195152469921666,
      "lng": -8.564080918195836
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 326,
    "name": "Kilcooley Parents Association",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19893570561436,
      "lng": -8.56351592200525
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 327,
    "name": "Loughrea",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19662411607811,
      "lng": -8.568185639621868
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 328,
    "name": "Loughrea Senior Citizens",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.198767791214486,
      "lng": -8.570445072544407
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 329,
    "name": "CASA Loughrea",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19346496767131,
      "lng": -8.568479458659057
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 330,
    "name": "Loughrea Tidy Towns",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.20028901983451,
      "lng": -8.570061691071707
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 331,
    "name": "Loughrea ICA Guild",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.20152124173757,
      "lng": -8.568271677619771
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 333,
    "name": "St. Brendan's Educational & Training Centre",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.20213264333038,
      "lng": -8.565358355441628
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 334,
    "name": "Woodford Parish Development",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19510652185907,
      "lng": -8.567611834163614
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 335,
    "name": "International Arts and Crafts Group",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19366754536256,
      "lng": -8.561322110045241
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 336,
    "name": "Failte Isteach",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19260376294172,
      "lng": -8.566573579662755
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 337,
    "name": "Low Cost Reflexology",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19959552244923,
      "lng": -8.563117540825402
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 338,
    "name": "Meals on Wheels",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.197012934548425,
      "lng": -8.568576486396609
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 339,
    "name": "Centre Facillities",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19682859784132,
      "lng": -8.56100001347573
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 340,
    "name": "Play Therapy",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.20097216029235,
      "lng": -8.56166503666793
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 341,
    "name": "Physical Assets",
    "category": "Institutions",
    "icon": "📍",
    "color": "#6B7280",
    "location": {
      "lat": 53.196278139558736,
      "lng": -8.570094017017059
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 342,
    "name": "Stations",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.197722716104444,
      "lng": -8.567900165291876
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 343,
    "name": "Public Transport",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.19861751703191,
      "lng": -8.569889812293734
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 344,
    "name": "Halls",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.195864563871204,
      "lng": -8.565406987689336
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 346,
    "name": "Loughrea Garda Station",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.19581390238393,
      "lng": -8.562855822651528
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 347,
    "name": "Bus Stops",
    "category": "Churches",
    "icon": "⛪",
    "color": "#8B5CF6",
    "location": {
      "lat": 53.195880657030166,
      "lng": -8.569327331985235
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 348,
    "name": "Temperance Hall",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.19596090199335,
      "lng": -8.561988162076789
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 349,
    "name": "Courthouse",
    "category": "Library",
    "icon": "📚",
    "color": "#10B981",
    "location": {
      "lat": 53.19649677235368,
      "lng": -8.5683912002934
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 350,
    "name": "Loughrea Fire Station",
    "category": "Schools",
    "icon": "🏫",
    "color": "#3B82F6",
    "location": {
      "lat": 53.20030837623256,
      "lng": -8.570137878893616
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 351,
    "name": "Town Hall",
    "category": "Clinics",
    "icon": "🏥",
    "color": "#EF4444",
    "location": {
      "lat": 53.198450032609635,
      "lng": -8.56599114627318
    },
    "address": "Loughrea, Co. Galway"
  },
  {
    "id": 352,
    "name": "County Council",
    "category": "Library",
    "icon": "📚",
    "color": "#10B981",
    "location": {
      "lat": 53.19681157263578,
      "lng": -8.570474415787537
    },
    "address": "Loughrea, Co. Galway"
  }
];
