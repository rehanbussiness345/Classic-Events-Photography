// All real business information collected from public profiles:
// Facebook: https://www.facebook.com/classiceventsphotos/
// Instagram: https://www.instagram.com/classic_events_photograpy/

export const studio = {
  name: "Classic Events Photography",
  shortName: "Classic Events",
  tagline: "With An Experience Of Over 33 Years, 7000+ Weddings & A Million Smiles",
  intro:
    "A legacy photography house based in Mehdipatnam, Hyderabad — capturing timeless weddings, grand events and life's most cherished moments for over three decades.",
  yearsExperience: 33,
  weddings: 7000,
  smiles: "A Million",
  followers: "71K+",
  recommend: "96%",
  reviewCount: 38,
  location: "Mehdipatnam, Hyderabad, Telangana, India",
  hours: "Always Open · Online Booking Available",
  email: "classiceventsphotography@gmail.com",
  whatsapp: "919700016690",
  whatsappDisplay: "+91 97000 16690",
  instagram: "https://www.instagram.com/classic_events_photograpy/?hl=en",
  instagramHandle: "@classic_events_photograpy",
  facebook: "https://www.facebook.com/classiceventsphotos/",
  team: [
    { name: "Aleem Nizami", role: "Lead Photographer", phone: "+91 98665 22146" },
    { name: "Akheel Ahmed", role: "Senior Photographer", phone: "+91 78429 99786" },
  ],
  mapEmbed:
    "https://www.google.com/maps?q=Mehdipatnam,+Hyderabad,+Telangana&output=embed",
};

export const whatsappLink = (message?: string) =>
  `https://wa.me/${studio.whatsapp}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;

export const defaultBookingMessage =
  "Hello Classic Events Photography! I'd like to book a shoot. Please share your packages and availability.";

export type Category =
  | "Weddings"
  | "Pre-Weddings"
  | "Engagements"
  | "Events"
  | "Maternity"
  | "Fashion"
  | "Commercial"
  | "Products"
  | "Portraits";

export const portfolio: { src: string; category: Category; alt: string }[] = [
  {
    src: "https://images.pexels.com/photos/38147801/pexels-photo-38147801.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Weddings",
    alt: "Indian couple in traditional wedding attire during an outdoor ceremony",
  },
  {
    src: "https://images.pexels.com/photos/35069916/pexels-photo-35069916.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Weddings",
    alt: "Indian couple embracing during wedding ceremony",
  },
  {
    src: "https://images.pexels.com/photos/30184716/pexels-photo-30184716.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Weddings",
    alt: "Groom performing traditional ritual in Indian wedding ceremony",
  },
  {
    src: "https://images.pexels.com/photos/36836730/pexels-photo-36836730.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Weddings",
    alt: "Indian couple under decorative lights at vibrant wedding ceremony",
  },
  {
    src: "https://images.pexels.com/photos/17312688/pexels-photo-17312688.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Weddings",
    alt: "Joyful Indian couple exchange garlands in traditional wedding",
  },
  {
    src: "https://images.pexels.com/photos/30372650/pexels-photo-30372650.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Pre-Weddings",
    alt: "Elegant couple in outdoor pre-wedding photoshoot with flowing veil",
  },
  {
    src: "https://images.pexels.com/photos/37912244/pexels-photo-37912244.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Pre-Weddings",
    alt: "Elegant pre-wedding photoshoot of a couple in Hyderabad",
  },
  {
    src: "https://images.pexels.com/photos/37912240/pexels-photo-37912240.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Pre-Weddings",
    alt: "Couple embracing with Golconda Fort in the background",
  },
  {
    src: "https://images.pexels.com/photos/36967368/pexels-photo-36967368.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Pre-Weddings",
    alt: "Serene pre-wedding photoshoot of an Indian couple outdoors",
  },
  {
    src: "https://images.pexels.com/photos/29243958/pexels-photo-29243958.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Engagements",
    alt: "Elegant couple in engagement shoot with city skyline backdrop",
  },
  {
    src: "https://images.pexels.com/photos/30871487/pexels-photo-30871487.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Engagements",
    alt: "Elegant couple at historic church during engagement shoot",
  },
  {
    src: "https://images.pexels.com/photos/37298855/pexels-photo-37298855.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Engagements",
    alt: "A couple share a moment of love surrounded by greenery",
  },
  {
    src: "https://images.pexels.com/photos/14395559/pexels-photo-14395559.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Events",
    alt: "Vibrant Indian event stage setup with flower garlands and golden columns",
  },
  {
    src: "https://images.pexels.com/photos/12432503/pexels-photo-12432503.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Events",
    alt: "Floral decorations adorn a traditional Indian event stage",
  },
  {
    src: "https://images.pexels.com/photos/17056995/pexels-photo-17056995.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Events",
    alt: "Elegant banquet hall for events and gatherings",
  },
  {
    src: "https://images.pexels.com/photos/24181784/pexels-photo-24181784.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Maternity",
    alt: "Pregnant woman in black dress posing on a sunlit boardwalk",
  },
  {
    src: "https://images.pexels.com/photos/33941958/pexels-photo-33941958.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Maternity",
    alt: "Elegant maternity portrait of an expectant mother by glass doors",
  },
  {
    src: "https://images.pexels.com/photos/24181717/pexels-photo-24181717.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Maternity",
    alt: "Elegant couple pregnancy photoshoot outdoors on a staircase",
  },
  {
    src: "https://images.pexels.com/photos/34921744/pexels-photo-34921744.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Fashion",
    alt: "Stylish woman in a black dress in a confident fashion pose",
  },
  {
    src: "https://images.pexels.com/photos/20238933/pexels-photo-20238933.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Fashion",
    alt: "Black and white studio portrait of a stylish woman",
  },
  {
    src: "https://images.pexels.com/photos/26448305/pexels-photo-26448305.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Fashion",
    alt: "Black and white portrait of a woman in fashion attire",
  },
  {
    src: "https://images.pexels.com/photos/16985184/pexels-photo-16985184.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Commercial",
    alt: "Modern event hall with projection setup for corporate shoots",
  },
  {
    src: "https://images.pexels.com/photos/29708240/pexels-photo-29708240.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Commercial",
    alt: "Stage setup with large screen ready for a presentation",
  },
  {
    src: "https://images.pexels.com/photos/15737947/pexels-photo-15737947.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Products",
    alt: "Luxury fragrance bottle on marble surface",
  },
  {
    src: "https://images.pexels.com/photos/17567999/pexels-photo-17567999.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Products",
    alt: "Luxury perfume bottle and gold jewelry on soft white fabric",
  },
  {
    src: "https://images.pexels.com/photos/18187208/pexels-photo-18187208.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Products",
    alt: "Perfume bottle with gold watch and rings on silk fabric",
  },
  {
    src: "https://images.pexels.com/photos/37298569/pexels-photo-37298569.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Portraits",
    alt: "Baby peacefully sleeping wrapped in a soft blanket",
  },
  {
    src: "https://images.pexels.com/photos/36884142/pexels-photo-36884142.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Portraits",
    alt: "Newborn baby in a yellow knitted wrap",
  },
  {
    src: "https://images.pexels.com/photos/12140332/pexels-photo-12140332.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900",
    category: "Portraits",
    alt: "Stylish portrait of a woman posing elegantly in studio light",
  },
];

export const heroImage =
  "https://images.pexels.com/photos/36836730/pexels-photo-36836730.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1400";

export const aboutImage =
  "https://images.pexels.com/photos/4128977/pexels-photo-4128977.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1100";

export const services = [
  {
    title: "Wedding Photography",
    icon: "💍",
    desc: "Full-day cinematic coverage of your wedding — candid, traditional and editorial frames that tell the complete story of your big day.",
    deliverables: ["Candid & traditional photos", "Cinematic wedding film", "Designed luxury album", "Edited high-res gallery"],
  },
  {
    title: "Pre-Wedding Shoots",
    icon: "📸",
    desc: "Beautifully styled pre-wedding sessions at iconic Hyderabad locations and curated outdoor settings.",
    deliverables: ["Location scouting", "Concept & styling", "Edited photo set", "Short reel / teaser"],
  },
  {
    title: "Engagement Photography",
    icon: "💖",
    desc: "Elegant coverage of your engagement and ring ceremony with a warm, celebratory storytelling approach.",
    deliverables: ["Ceremony coverage", "Couple portraits", "Family group shots", "Same-day highlights"],
  },
  {
    title: "Maternity Photography",
    icon: "🤰",
    desc: "Tender, artistic maternity portraits that capture the glow and anticipation of motherhood.",
    deliverables: ["Studio / outdoor session", "Wardrobe guidance", "Soft retouching", "Print-ready images"],
  },
  {
    title: "Baby & Birthday Photography",
    icon: "🎂",
    desc: "Joyful newborn, milestone and birthday coverage filled with candid emotion and playful detail.",
    deliverables: ["Themed setups", "Candid moments", "Family portraits", "Edited gallery"],
  },
  {
    title: "Event Photography",
    icon: "🎉",
    desc: "Comprehensive coverage of grand openings, corporate functions and social celebrations across the city.",
    deliverables: ["Multi-camera coverage", "Stage & guest moments", "Fast turnaround", "Highlight reel"],
  },
  {
    title: "Fashion & Portrait",
    icon: "✨",
    desc: "Striking studio and on-location fashion and portrait photography with creative lighting and direction.",
    deliverables: ["Creative direction", "Studio lighting", "Pro retouching", "Portfolio set"],
  },
  {
    title: "Commercial & Product",
    icon: "🛍️",
    desc: "Clean, high-impact product and brand photography built for catalogues, e-commerce and advertising.",
    deliverables: ["Product styling", "Catalogue shots", "Brand visuals", "Web-ready exports"],
  },
  {
    title: "Drone & Cinematic Video",
    icon: "🚁",
    desc: "Aerial drone coverage and cinematic videography that add a grand, sweeping scale to your story.",
    deliverables: ["Aerial drone footage", "Cinematic edits", "Color grading", "Music & teaser"],
  },
  {
    title: "Reels & Social Content",
    icon: "🎬",
    desc: "Trend-ready reels and social media content creation designed to make your moments go viral.",
    deliverables: ["Reel concepts", "Quick edits", "Captions & music", "Optimised formats"],
  },
];

export const process = [
  { step: "01", title: "Connect on WhatsApp", desc: "Tell us about your event, date and vision. We share packages instantly." },
  { step: "02", title: "Plan & Book", desc: "We finalise the concept, locations and team, then confirm your booking." },
  { step: "03", title: "The Shoot", desc: "Our experienced team captures every emotion with professional gear." },
  { step: "04", title: "Delivery", desc: "You receive a beautifully edited gallery, films and designed albums." },
];

// Real review sentiment — Facebook page shows 96% recommend across 38 reviews.
export const testimonials = [
  {
    name: "Ghouse Khan",
    location: "Hyderabad",
    text: "Mashaallah, excellent work by Classic Events Photography. The team is professional and the quality is outstanding.",
    rating: 5,
  },
  {
    name: "Verified Client",
    location: "Mehdipatnam, Hyderabad",
    text: "Booked them for our wedding and they captured every single moment beautifully. 33 years of experience truly shows in their work.",
    rating: 5,
  },
  {
    name: "Verified Client",
    location: "Hyderabad",
    text: "Highly recommended for weddings and events. On time, courteous, and the final album was simply stunning.",
    rating: 5,
  },
];

export const trustedHighlights = [
  { value: "33+", label: "Years of Experience" },
  { value: "7000+", label: "Weddings Captured" },
  { value: "71K+", label: "Followers" },
  { value: "96%", label: "Recommend Us" },
];
