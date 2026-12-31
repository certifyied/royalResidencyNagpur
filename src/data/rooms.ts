export interface RoomType {
  slug: string;
  name: string;
  tagline: string;
  rate: number;
  extraMattressRate: number;
  extraMattressWithBedRate: number;
  capacity: {
    baseGuests: number;
    maxGuests: number;
  };
  bedType: string;
  size: string;
  view: string;
  bathroom: string;
  airConditioned: boolean;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  amenities: {
    name: string;
    icon: string;
  }[];
  primaryImage: string;
  gallery: {
    src: string;
    caption: string;
  }[];
}

/* =========================================
   ROOM CHARGES
========================================= */

export const EXTRA_MATTRESS_RATE = 700;
export const EXTRA_MATTRESS_WITH_BED_RATE = 1200;
export const TAX_PERCENTAGE = 12;

/* =========================================
   BOOKING TYPE INTERFACE
========================================= */

export interface BookingTypeOption {
  slug: string;
  name: string;
  category: "room" | "venue" | "dining";
  rateLabel: string;
}

/* =========================================
   HOTEL ROOMS
========================================= */

export const HOTEL_ROOMS: RoomType[] = [
  {
    slug: "standard-ac",
    name: "Deluxe A/C Room",
    tagline: "Climate-controlled comfort minutes from Nagpur Airport",
    rate: 2500,
    extraMattressRate: EXTRA_MATTRESS_RATE,
    extraMattressWithBedRate: EXTRA_MATTRESS_WITH_BED_RATE,

    capacity: {
      baseGuests: 2,
      maxGuests: 3,
    },

    bedType: "King Bed",
    size: "270 sq.ft (25 m²)",
    view: "Manish Nagar City & Boulevard View",
    bathroom: "Glass Shower Cubicle & Modern Vanity",
    airConditioned: true,

    shortDescription:
      "Climate-controlled comfort with plush king bed, rain shower, and modern amenities.",

    fullDescription:
      "The Deluxe A/C Room combines crisp modern climate control with restful comfort. Relax on a generous king-size bed fitted with premium mattress toppers and accent pillows. Complete with a flat-screen television, complimentary high-speed Wi-Fi, and a contemporary bathroom with rain shower, it delivers effortless comfort whether traveling on business or attending celebrations in Nagpur.",

    highlights: [
      "Whisper-quiet split air-conditioning with individual remote",
      "Spacious king bed with custom headboard nightstands",
      "Flat-screen television with satellite channels",
      "En-suite bathroom with glass shower partition",
    ],

    amenities: [
      { name: "Split Air Conditioning", icon: "snowflake" },
      { name: "King-Size Bed", icon: "bed" },
      { name: "Glass Rain Shower", icon: "bath" },
      { name: "High-Speed Wi-Fi", icon: "wifi" },
      { name: "LED Television", icon: "tv" },
      { name: "In-Room Safe", icon: "shield-check" },
      { name: "Tea & Coffee Kettle", icon: "coffee" },
      { name: "24/7 Room Service", icon: "bell" },
    ],

    primaryImage: "/assets/ashoka/rooms/deluxe1.JPG",

    gallery: [
      {
        src: "/assets/ashoka/rooms/deluxe1.JPG",
        caption: "King-size bed with custom headboard lighting",
      },
      {
        src: "/assets/ashoka/rooms/deluxe.JPG",
        caption: "Wide view showing full room floorplan and accent rug",
      },
      {
        src: "/assets/ashoka/rooms/img_2570.jpg",
        caption: "Sleek bathroom with frosted glass shower enclosure",
      },
    ],
  },

  /* =========================================
     EXECUTIVE ROOM
  ========================================= */

  {
    slug: "executive-room",
    name: "Executive Room",
    tagline: "Refined aesthetic, premium warm tones, and armchair lounge",
    rate: 3500,
    extraMattressRate: EXTRA_MATTRESS_RATE,
    extraMattressWithBedRate: EXTRA_MATTRESS_WITH_BED_RATE,

    capacity: {
      baseGuests: 2,
      maxGuests: 3,
    },

    bedType: "Executive King Bed",
    size: "320 sq.ft (30 m²)",
    view: "South Nagpur Skyline View",
    bathroom: "Designer Walk-in Rain Shower & Bath Amenities",
    airConditioned: true,

    shortDescription:
      "Spacious room with king bed, handcrafted armchair lounge, and executive work desk.",

    fullDescription:
      "Designed for travelers who value refined detailing and extra room to unwind, our Executive Room boasts elegant modern accents, high ceilings, and an en-suite sitting lounge with twin armchairs. Ideal for both transit flyers, wedding attendees, and corporate executives seeking a restful haven in Manish Nagar with high-speed connectivity.",

    highlights: [
      "Executive lounge corner with solid-wood armchairs & coffee table",
      "Warm ambient lighting with brass floor lamp and bedside sconces",
      "Executive workstation with universal power sockets & fast Wi-Fi",
      "Upgraded bathroom amenities & plush luxury cotton bathrobes",
    ],

    amenities: [
      { name: "Climate Control AC", icon: "snowflake" },
      { name: "Armchair Lounge Area", icon: "armchair" },
      { name: "Executive Work Desk", icon: "laptop" },
      { name: "Premium Rain Shower", icon: "bath" },
      { name: "Smart TV with Streaming", icon: "tv" },
      { name: "Mini Bar & Fridge", icon: "wine" },
      { name: "Complimentary Bottled Water", icon: "droplet" },
      { name: "Express Laundry Service", icon: "shirt" },
    ],

    primaryImage: "/assets/ashoka/rooms/executive.JPG",

    gallery: [
      {
        src: "/assets/ashoka/rooms/executive.JPG",
        caption: "Artisanal gold and maroon detailing on king bed",
      },
      {
        src: "/assets/ashoka/rooms/executive1.JPG",
        caption:
          "Side perspective with handcrafted armchairs and brass lighting",
      },
      {
        src: "/assets/ashoka/rooms/executive2.JPG",
        caption: "Private seating corner with framed fine art prints",
      },
    ],
  },

  /* =========================================
     FAMILY ROOM
  ========================================= */

  {
    slug: "standard-non-ac",
    name: "Family Room",
    tagline: "Economical comfort in the heart of Manish Nagar, Nagpur",
    rate: 4500,
    extraMattressRate: EXTRA_MATTRESS_RATE,
    extraMattressWithBedRate: EXTRA_MATTRESS_WITH_BED_RATE,

    capacity: {
      baseGuests: 2,
      maxGuests: 4,
    },

    bedType: "Queen Bed",
    size: "240 sq.ft (22 m²)",
    view: "Manish Nagar City View",
    bathroom: "Private En-Suite with Hot Shower",
    airConditioned: true,

    shortDescription:
      "Comfortable air-conditioned city-facing room with queen bed, clean linens, and convenient proximity to Nagpur Airport.",

    fullDescription:
      "Our Standard Classic Room offers air-conditioned comfort in Manish Nagar, Nagpur. Located just 10 minutes from Dr. Babasaheb Ambedkar International Airport, this thoughtfully appointed room features a comfortable queen-size bed draped in crisp white linens, contemporary furnishings, an en-suite ceramic-tiled bathroom with continuous hot water, and a work desk.",

    highlights: [
      "Convenient Manish Nagar location just 10 mins from airport",
      "Private en-suite bathroom with 24/7 hot water supply",
      "Writing desk, vanity mirror, and intercom connection",
      "Daily housekeeping & room service on call",
    ],

    amenities: [
      { name: "Air Conditioning", icon: "snowflake" },
      { name: "En-Suite Bath", icon: "bath" },
      { name: "24/7 Hot Water", icon: "droplets" },
      { name: "High-Speed Wi-Fi", icon: "wifi" },
      { name: "Writing Desk", icon: "pen-tool" },
      { name: "Room Service", icon: "bell" },
      { name: "Daily Housekeeping", icon: "sparkles" },
      { name: "Intercom", icon: "phone" },
    ],

    primaryImage: "/assets/ashoka/rooms/familyroom3.JPG",

    gallery: [
      {
        src: "/assets/ashoka/rooms/familyroom1.JPG",
        caption: "Queen Bed with clean linens and bedside controls",
      },
      {
        src: "/assets/ashoka/rooms/familyroom2.JPG",
        caption: "Dedicated dressing vanity, writing desk, and mirror",
      },
      {
        src: "/assets/ashoka/rooms/familyroom3.JPG",
        caption: "Contemporary private bathroom with walk-in glass shower",
      },
    ],
  },
];

/* =========================================
   ROOM RATE FORMATTER
========================================= */

export const formatRoomRate = (rate: number): string => {
  return `₹${rate.toLocaleString("en-IN")} + GST`;
};

/* =========================================
   ALL BOOKING TYPES
========================================= */

export const ALL_BOOKING_TYPES: BookingTypeOption[] = [
  ...HOTEL_ROOMS.map(
    (room): BookingTypeOption => ({
      slug: room.slug,
      name: room.name,
      category: "room",
      rateLabel: `${formatRoomRate(room.rate)} / night`,
    })
  ),

  {
    slug: "grand-banquet-hall",
    name: "Grand Ashoka Banquet Hall",
    category: "venue",
    rateLabel: "150-250 Capacity Event Dais",
  },

  {
    slug: "ashoka-restaurant",
    name: "Ashoka Imperial Restaurant & Dining",
    category: "dining",
    rateLabel: "Multi-Cuisine Dining",
  },
];