import type { Story } from "./types";
import type { BucketId } from "@/lib/buckets";

/**
 * Projects — final master (15 Nov 2026).
 * Published case studies. Villa projects, the Powertech headquarters office, the Choithrams supermarket and Make-up Studio use Electech project photos. CRI Insurance uses the supplied interior design concepts.
 * Further commercial office projects: add with sector "Commercial Offices" in the same shape.
 * Retail projects: add with sector "Retail & F&B" or "Retail & Beauty" in the same shape.
 * Legacy stories stay published:false (301 → /projects).
 */

export const stories: Story[] = [
  {
    title: "Dubai Hills Villa 256",
    slug: "dubai-hills-villa-256",
    subtitle:
      "Premium Villa - Integrated Electrical, Plumbing & Specialist MEP Works",
    heroImage: "",
    heroAlt: "Dubai Hills Villa 256 MEP works",
    hasVerifiedPhoto: false,
    primaryBucket: "mep",
    secondaryBuckets: ["electrical", "mechanical-plumbing"],
    location: "Golf Place 2, Dubai Hills Estate, Dubai",
    sector: "Residential Villas",
    scope:
      "Electech delivered an extensive package of electrical, plumbing and specialist MEP works for a premium villa, integrating distribution upgrades, architectural lighting, water systems and dedicated provisions for lifestyle facilities.",
    status: "Completed - MEP handover.",
    metaDescription:
      "Electech delivered electrical, plumbing and specialist MEP works for Dubai Hills Villa 256: distribution, lighting, water systems and lifestyle provisions.",
    summary:
      "Electech delivered extensive electrical, plumbing and specialist MEP installations for a premium residential villa, integrating lighting, power distribution, water systems and lifestyle facilities within the property's architectural design.",
    body: `Electech delivered extensive electrical, plumbing and specialist MEP installations for a premium residential villa, integrating lighting, power distribution, water systems and lifestyle facilities within the property's architectural design.

Works were coordinated with existing architectural finishes, followed by applicable testing, commissioning and final MEP handover documentation.`,
    highlights: [
      "DB/SMDB modifications, distribution upgrades and EV charging infrastructure.",
      "Architectural and façade lighting enhancements, landscape lighting, staircase lighting and garage floor LED lighting.",
      "Containment for ELV systems, DALI lighting control and automation infrastructure.",
      "Power and plumbing provisions for jacuzzi and sauna; power and lighting for outdoor BBQ and rooftop pergola.",
      "Power allowances for garage shutter and lift, including installation of lift lighting.",
      "Water filtration, pump and control-system enhancements, service sockets and outdoor water supply taps.",
    ],
    gallery: [],
    featured: true,
    published: true,
  },
  {
    title: "Dubai Hills Villa 39",
    slug: "dubai-hills-villa-39",
    subtitle: "Premium Residential Villa MEP Works",
    heroImage: "",
    heroAlt: "Dubai Hills Villa 39 MEP works",
    hasVerifiedPhoto: false,
    primaryBucket: "mep",
    secondaryBuckets: ["electrical", "mechanical-plumbing"],
    location: "Fairway, Dubai Hills Estate, Dubai",
    sector: "Residential Villas",
    scope:
      "Electech delivered comprehensive electrical and plumbing enhancements integrated with the villa's architectural finishes and specialist service requirements.",
    status: "Completed.",
    metaDescription:
      "Electech delivered electrical and plumbing upgrades for Dubai Hills Villa 39, coordinated with architectural finishes and specialist service requirements.",
    summary:
      "Electech successfully delivered comprehensive electrical and plumbing works, including distribution modifications, architectural and landscape lighting, concealed LED lighting, power provisions, ELV/DALI/automation containment, pump system enhancements and premium sanitaryware installations.",
    body: `Electech successfully delivered comprehensive electrical and plumbing works, including distribution modifications, architectural and landscape lighting, concealed LED lighting, power provisions, ELV/DALI/automation containment, pump system enhancements and premium sanitaryware installations.

The project was executed with careful coordination of architectural finishes, followed by testing, commissioning and final MEP handover.`,
    highlights: [
      "Distribution modifications.",
      "Architectural and landscape lighting.",
      "Concealed LED lighting.",
      "Equipment power provisions.",
      "ELV/DALI/automation containment.",
      "Pump system enhancements.",
      "Premium sanitaryware installations.",
    ],
    gallery: [],
    featured: true,
    published: true,
  },
  {
    title: "F307F Damac Hills – Private Villa",
    slug: "damac-hills-villa-f307f",
    subtitle: "Premium Residential Refurbishment | Dubai, UAE",
    heroImage: "/images/projects/damac-hills-f307f/01.jpg",
    heroAlt: "Exterior of the refurbished private villa in Damac Hills, Dubai",
    hasVerifiedPhoto: true,
    primaryBucket: "mep",
    secondaryBuckets: ["electrical", "mechanical-plumbing"],
    location: "Dubai, UAE",
    sector: "Residential Villas",
    scope:
      "Comprehensive MEP refurbishment covering electrical rewiring, lighting, HVAC, plumbing, sanitaryware, water filtration and rainwater works, followed by testing and commissioning.",
    status: "Completed.",
    metaDescription:
      "Electech delivered MEP refurbishment for a private villa in Damac Hills, Dubai: rewiring, lighting, HVAC, plumbing, sanitaryware and water filtration.",
    summary:
      "Electech delivered comprehensive MEP refurbishment works for this private villa in Damac Hills, seamlessly integrating modern building services throughout the residence.",
    body: `Electech delivered comprehensive MEP refurbishment works for this private villa in Damac Hills, seamlessly integrating modern building services throughout the residence.

The scope encompassed electrical rewiring, architectural and decorative lighting, spiral staircase lighting, chandelier and joinery LED installations, lighting sensors, DB dressing, data containment, and kitchen equipment installations. Mechanical and plumbing works included HVAC upgrades, toilet exhaust systems, steam room system installation, plumbing and drainage refurbishment, premium sanitaryware installations, a four-stage water filtration system, and rainwater works—followed by complete testing and commissioning.

The completed project reflects Electech’s commitment to technical excellence, multidisciplinary coordination, and quality craftsmanship, elevating everyday comfort, functionality, and the overall residential experience.`,
    gallery: [
      { src: "/images/projects/damac-hills-f307f/01.jpg", alt: "Wide view of the villa exterior with the entrance drive" },
      { src: "/images/projects/damac-hills-f307f/04.jpg", alt: "Double-height entrance with a tall feature wall" },
      { src: "/images/projects/damac-hills-f307f/05.jpg", alt: "Illuminated double-height feature wall" },
      { src: "/images/projects/damac-hills-f307f/06.jpg", alt: "Skylight chandelier above the entrance hall" },
      { src: "/images/projects/damac-hills-f307f/07.jpg", alt: "Formal living room with recessed lighting" },
      { src: "/images/projects/damac-hills-f307f/08.jpg", alt: "Family lounge with cove lighting" },
      { src: "/images/projects/damac-hills-f307f/09.jpg", alt: "Piano lounge with a decorative ceiling light" },
      { src: "/images/projects/damac-hills-f307f/10.jpg", alt: "Dining room with pendant lighting" },
      { src: "/images/projects/damac-hills-f307f/11.jpg", alt: "Kitchen interior with recessed and under-cabinet lighting" },
      { src: "/images/projects/damac-hills-f307f/12.jpg", alt: "Kitchen sink and joinery lighting" },
      { src: "/images/projects/damac-hills-f307f/13.jpg", alt: "Kitchen with a built-in refrigerator" },
      { src: "/images/projects/damac-hills-f307f/14.jpg", alt: "Kitchen breakfast bar" },
      { src: "/images/projects/damac-hills-f307f/15.jpg", alt: "Private cinema seating with cove lighting" },
      { src: "/images/projects/damac-hills-f307f/16.jpg", alt: "Private cinema bar" },
      { src: "/images/projects/damac-hills-f307f/17.jpg", alt: "Private cinema screen" },
      { src: "/images/projects/damac-hills-f307f/18.jpg", alt: "Private gym with window views and cove lighting" },
      { src: "/images/projects/damac-hills-f307f/19.jpg", alt: "Private gym with recessed lighting" },
      { src: "/images/projects/damac-hills-f307f/20.jpg", alt: "Glass passage beside the gym" },
      { src: "/images/projects/damac-hills-f307f/21.jpg", alt: "Executive office with a window desk" },
      { src: "/images/projects/damac-hills-f307f/22.jpg", alt: "Executive office desk and media wall" },
      { src: "/images/projects/damac-hills-f307f/23.jpg", alt: "Executive office TV wall with joinery lighting" },
      { src: "/images/projects/damac-hills-f307f/24.jpg", alt: "Master bedroom with a chandelier" },
      { src: "/images/projects/damac-hills-f307f/25.jpg", alt: "Master wardrobe corridor" },
      { src: "/images/projects/damac-hills-f307f/26.jpg", alt: "Master dressing console with feature lighting" },
      { src: "/images/projects/damac-hills-f307f/27.jpg", alt: "Master dressing room" },
      { src: "/images/projects/damac-hills-f307f/28.jpg", alt: "Bedroom with cove lighting" },
      { src: "/images/projects/damac-hills-f307f/29.jpg", alt: "Bedroom TV wall" },
      { src: "/images/projects/damac-hills-f307f/30.jpg", alt: "Bedroom with a wall-mounted television" },
      { src: "/images/projects/damac-hills-f307f/31.jpg", alt: "Bedroom interior" },
      { src: "/images/projects/damac-hills-f307f/32.jpg", alt: "Bedroom media wall" },
      { src: "/images/projects/damac-hills-f307f/33.jpg", alt: "Bedroom with cove lighting and a daybed" },
      { src: "/images/projects/damac-hills-f307f/34.jpg", alt: "Girls bedroom with decorative ceiling lights" },
      { src: "/images/projects/damac-hills-f307f/35.jpg", alt: "Front view of the girls bedroom" },
      { src: "/images/projects/damac-hills-f307f/36.jpg", alt: "Girls bedroom media wall" },
      { src: "/images/projects/damac-hills-f307f/37.jpg", alt: "Sports-themed bedroom with display joinery" },
      { src: "/images/projects/damac-hills-f307f/38.jpg", alt: "Dressing room with an island and linear lighting" },
      { src: "/images/projects/damac-hills-f307f/39.jpg", alt: "Dressing room vanity" },
      { src: "/images/projects/damac-hills-f307f/40.jpg", alt: "Wide view of the dressing room" },
      { src: "/images/projects/damac-hills-f307f/41.jpg", alt: "Main corridor with LED lighting" },
      { src: "/images/projects/damac-hills-f307f/42.jpg", alt: "Staircase with LED lighting" },
      { src: "/images/projects/damac-hills-f307f/43.jpg", alt: "Stairwell with a gold chandelier" },
      { src: "/images/projects/damac-hills-f307f/44.jpg", alt: "Gold chandelier" },
      { src: "/images/projects/damac-hills-f307f/45.jpg", alt: "Lounge with a pop-up television" },
      { src: "/images/projects/damac-hills-f307f/46.jpg", alt: "Double vanity with pendant lights" },
    ],
    galleryGroups: [
      {
        title: "Bathrooms",
        photos: [
          { src: "/images/projects/damac-hills-f307f/47.jpg", alt: "Master bathroom with sanitaryware and joinery lighting" },
          { src: "/images/projects/damac-hills-f307f/48.jpg", alt: "Steam room" },
          { src: "/images/projects/damac-hills-f307f/49.jpg", alt: "Girls bathroom" },
          { src: "/images/projects/damac-hills-f307f/50.jpg", alt: "Boys bathroom" },
          { src: "/images/projects/damac-hills-f307f/51.jpg", alt: "Kids play bathroom" },
          { src: "/images/projects/damac-hills-f307f/52.jpg", alt: "First-floor guest bathroom" },
          { src: "/images/projects/damac-hills-f307f/53.jpg", alt: "First-floor powder bathroom" },
          { src: "/images/projects/damac-hills-f307f/54.jpg", alt: "Ground-floor guest bathroom" },
          { src: "/images/projects/damac-hills-f307f/55.jpg", alt: "Ground-floor office bathroom" },
          { src: "/images/projects/damac-hills-f307f/56.jpg", alt: "Ground-floor powder bathroom" },
          { src: "/images/projects/damac-hills-f307f/57.jpg", alt: "Maid bathroom" },
        ],
      },
      {
        title: "Water Filtration",
        photos: [
          { src: "/images/projects/damac-hills-f307f/58.jpg", alt: "Outdoor enclosure for the water filtration system" },
          { src: "/images/projects/damac-hills-f307f/59.jpg", alt: "Open water filtration cabinet with filtration vessels" },
          { src: "/images/projects/damac-hills-f307f/60.jpg", alt: "Wide view of the four-stage water filtration system" },
        ],
      },
    ],
    featured: true,
    published: true,
  },
  {
    title: "Al Zahiya – Private Villa",
    slug: "al-zahiya-private-villa",
    subtitle: "Premium Residential Refurbishment | Sharjah, UAE",
    heroImage: "/images/projects/al-zahiya-villa/01-villa-exterior.jpg",
    heroAlt: "Exterior of the refurbished private villa in Al Zahiya, Sharjah",
    hasVerifiedPhoto: true,
    primaryBucket: "mep",
    secondaryBuckets: ["electrical", "mechanical-plumbing"],
    location: "Sharjah, UAE",
    sector: "Residential Villas",
    scope:
      "Comprehensive MEP refurbishment covering electrical rewiring, lighting, HVAC upgrades, plumbing, drainage and sanitaryware, followed by testing and commissioning.",
    status: "Completed.",
    metaDescription:
      "Electech delivered MEP refurbishment for a private villa in Al Zahiya, Sharjah: electrical rewiring, lighting, HVAC, plumbing, drainage and sanitaryware.",
    summary:
      "Electech delivered comprehensive MEP refurbishment works for this private villa in Al Zahiya, seamlessly integrating modern building services with refined interiors and outdoor living spaces.",
    body: `Electech delivered comprehensive MEP refurbishment works for this private villa in Al Zahiya, seamlessly integrating modern building services with refined interiors and outdoor living spaces.

The project encompassed electrical rewiring, architectural and decorative lighting installations, HVAC grille and diffuser upgrades, plumbing and drainage refurbishment, premium sanitaryware installations, outdoor gazebo air-conditioning and rainwater drainage works, followed by complete testing and commissioning.

The completed project reflects Electech’s commitment to technical excellence, multidisciplinary coordination and quality craftsmanship, enhancing everyday comfort, functionality and the overall residential experience.`,
    gallery: [
      {
        src: "/images/projects/al-zahiya-villa/01-villa-exterior.jpg",
        alt: "Exterior of the refurbished private villa in Al Zahiya, Sharjah",
      },
      {
        src: "/images/projects/al-zahiya-villa/02-interior-chandelier.jpg",
        alt: "Villa interior with a statement chandelier above the dining table",
      },
      {
        src: "/images/projects/al-zahiya-villa/03-living-room.jpg",
        alt: "Living room with recessed ceiling lighting and an air-conditioning grille",
      },
      {
        src: "/images/projects/al-zahiya-villa/04-bathroom.jpg",
        alt: "Refurbished bathrooms with backlit mirrors and premium sanitaryware",
      },
      {
        src: "/images/projects/al-zahiya-villa/05-garden-pavilion.jpg",
        alt: "Outdoor garden pavilion with an air-conditioning unit beside it",
      },
      {
        src: "/images/projects/al-zahiya-villa/06-dining-area-1.jpg",
        alt: "Dining area with decorative lighting and a timber feature wall",
      },
      {
        src: "/images/projects/al-zahiya-villa/07-dining-area-2.jpg",
        alt: "Dining area showing the chandelier, downlights and ceiling air grille",
      },
      {
        src: "/images/projects/al-zahiya-villa/08-dining-area-3.jpg",
        alt: "Wide view of the dining area with the lights on",
      },
      {
        src: "/images/projects/al-zahiya-villa/09-kitchen.jpg",
        alt: "Kitchen with under-cabinet and recessed lighting",
      },
    ],
    featured: false,
    published: true,
  },
  {
    title: "Powertech Switchgear – Headquarters Office, Ajman",
    slug: "powertech-switchgear-hq-ajman",
    subtitle: "Commercial Office HVAC & Electrical Works | Ajman, UAE",
    heroImage: "/images/projects/powertech-hq-ajman/01-reception.jpg",
    heroAlt:
      "Reception at the Powertech Switchgear headquarters office in Ajman",
    hasVerifiedPhoto: true,
    primaryBucket: "mep",
    secondaryBuckets: ["electrical", "mechanical-plumbing"],
    client: "Powertech Switchgear Industries FZC",
    mainContractor: "Visualize Interior Decoration LLC",
    location: "Ajman, UAE",
    sector: "Commercial Offices",
    scope:
      "Electech delivered HVAC and electrical works for Powertech Switchgear’s headquarters office in Ajman, including air-conditioning, distribution, lighting, power and data.",
    status: "Completed - 2026.",
    year: "2026",
    metaDescription:
      "Electech delivered HVAC and electrical works for the Powertech Switchgear headquarters office in Ajman, covering air-conditioning, lighting, power and data.",
    summary:
      "Electech successfully delivered comprehensive HVAC and electrical works for Powertech Switchgear’s headquarters in Ajman, in collaboration with Visualize Interiors.",
    body: `Electech successfully delivered comprehensive HVAC and electrical works for Powertech Switchgear’s headquarters in Ajman, in collaboration with Visualize Interiors.

The HVAC scope included SKM 5 TR air-conditioning units, copper refrigerant piping, pre-insulated ductwork, volume control dampers, linear slot and circular diffusers, and condensate drainage systems.

Electrical works encompassed distribution board installations and modifications, load scheduling, GI cable trays, power and lighting circuits, architectural lighting installations, wall sockets, floor boxes, data containment, smart switching systems and timer-controlled signage.

The project demonstrates Electech’s expertise in coordinated MEP execution, quality workmanship and the delivery of reliable engineering solutions for modern commercial workplaces.`,
    highlights: [
      "SKM 5 TR air-conditioning units, copper refrigerant piping and condensate drainage.",
      "Pre-insulated ductwork, volume control dampers, and linear slot and circular diffusers.",
      "Distribution board installations and modifications, with load scheduling.",
      "GI cable trays, power and lighting circuits, and architectural lighting.",
      "Wall sockets, floor boxes, data containment, smart switching and timer-controlled signage.",
    ],
    gallery: [
      {
        src: "/images/projects/powertech-hq-ajman/01-reception.jpg",
        alt: "Reception desk facing the illuminated Powertech Mobility wall sign",
      },
      {
        src: "/images/projects/powertech-hq-ajman/02-open-office.jpg",
        alt: "Open-plan office with white desks, red screens and linear ceiling lights",
      },
      {
        src: "/images/projects/powertech-hq-ajman/03-workstations.jpg",
        alt: "Workstation rows with red desk screens beside a glazed meeting room",
      },
      {
        src: "/images/projects/powertech-hq-ajman/04-meeting-room.jpg",
        alt: "Glazed meeting room with a conference table and pendant lights",
      },
      {
        src: "/images/projects/powertech-hq-ajman/05-office-corridor.jpg",
        alt: "Office corridor between glazed meeting rooms and the open workspace",
      },
      {
        src: "/images/projects/powertech-hq-ajman/06-meeting-room-ceiling.jpg",
        alt: "Meeting room ceiling with pendant lights, downlights and a black mesh recess",
      },
      {
        src: "/images/projects/powertech-hq-ajman/07-meeting-room-pendants.jpg",
        alt: "Three circular pendant lights suspended in the meeting room",
      },
      {
        src: "/images/projects/powertech-hq-ajman/08-exposed-ceiling-corridor.jpg",
        alt: "Corridor with exposed ductwork, a circular diffuser and pendant lights",
      },
      {
        src: "/images/projects/powertech-hq-ajman/09-circular-diffusers.jpg",
        alt: "Ceiling with circular air diffusers and a linear slot diffuser",
      },
      {
        src: "/images/projects/powertech-hq-ajman/10-linear-slot-diffuser.jpg",
        alt: "Linear slot diffuser set into a white ceiling beside a downlight",
      },
      {
        src: "/images/projects/powertech-hq-ajman/11-dual-slot-diffuser.jpg",
        alt: "Twin linear slot diffusers in a bulkhead beside a glazed partition",
      },
      {
        src: "/images/projects/powertech-hq-ajman/12-recessed-light-frame.jpg",
        alt: "Square recessed light frame with sprinklers and detectors inside it",
      },
      {
        src: "/images/projects/powertech-hq-ajman/13-slot-diffuser-detail.jpg",
        alt: "Linear slot diffuser running along a gypsum ceiling bulkhead",
      },
      {
        src: "/images/projects/powertech-hq-ajman/14-slot-diffuser-downlights.jpg",
        alt: "Linear slot diffuser beside recessed downlights in the meeting room",
      },
      {
        src: "/images/projects/powertech-hq-ajman/15-slot-diffuser-screen.jpg",
        alt: "Linear slot diffuser in the ceiling above an office display screen",
      },
      {
        src: "/images/projects/powertech-hq-ajman/16-high-level-grille.jpg",
        alt: "High-level grille and red pipework above a glazed office partition",
      },
      {
        src: "/images/projects/powertech-hq-ajman/17-ceiling-services.jpg",
        alt: "Open ceiling showing ductwork and a linear slot diffuser",
      },
      {
        src: "/images/projects/powertech-hq-ajman/18-distribution-boards.jpg",
        alt: "Wall-mounted distribution boards with galvanised cable tray and trunking",
      },
      {
        src: "/images/projects/powertech-hq-ajman/19-outdoor-condensers.jpg",
        alt: "Outdoor air-conditioning condenser units mounted on the headquarters building",
      },
    ],
    featured: true,
    published: true,
  },
  {
    title: "Choithrams Supermarket – Masakin Al Furjan",
    slug: "choithrams-supermarket-masakin-al-furjan",
    subtitle: "Turnkey MEP Fit-Out | Dubai, UAE",
    heroImage: "/images/projects/choithrams-masakin-al-furjan/01-entrance-front.jpg",
    heroAlt:
      "Entrance to the Choithrams supermarket at Masakin Al Furjan, Dubai",
    hasVerifiedPhoto: true,
    primaryBucket: "mep",
    secondaryBuckets: ["electrical", "mechanical-plumbing", "fire-protection"],
    client: "Choithrams",
    mainContractor: "Multiline Design & Contracting LLC",
    location: "Masakin Al Furjan, Block H, Al Furjan, Dubai",
    sector: "Retail & F&B",
    scope:
      "Electech delivered the complete MEP, fire and life safety, and authority approval package for the Choithrams supermarket at Masakin Al Furjan.",
    status: "Completed - final handover.",
    metaDescription:
      "Electech delivered turnkey MEP, fire and life safety works for the Choithrams supermarket in Masakin Al Furjan, with DEWA and DCD approvals.",
    summary:
      "Partnering with Multiline Design & Contracting LLC, Electech delivered the complete MEP, fire and life safety, and authority approval package for the Choithrams branch at Masakin Al Furjan, from shop drawings through commissioning and handover.",
    body: `Partnering with Multiline Design & Contracting LLC for Choithrams, Electech delivered the complete A–Z MEP, fire and life safety, and authority approval package for the Masakin Al Furjan branch.

From shop drawings and material approvals through to commissioning and final handover, the works were coordinated with multiple FM teams, landlord representatives and Dubai authorities to support uninterrupted power, balanced cooling and operational readiness for a 24/7 supermarket.

Electrical and power works covered complete power and lighting, armoured cabling, main DB and UPS DB installations, floor boxes, data containment, chiller isolators, and emergency and exit lighting.

HVAC and refrigeration support included chilled water AC units, DX units and air curtains, PI supply ducting with VCDs, droppers and round diffusers, GI extract ducting, and chiller drainage lines.

Fire and life safety works covered DCD-compliant fire alarm and fire fighting installation.

Approvals and documentation ran from shop drawings, TDS, MSRA and sample approvals through to full DEWA and DCD approvals and multi-FM coordination.`,
    highlights: [
      "Complete power and lighting works, armoured cabling, main DB and UPS DB installations, floor boxes and data containment.",
      "Chiller isolators, and emergency and exit lighting.",
      "Chilled water AC units, DX units and air curtains, with PI supply ducting, VCDs, droppers and round diffusers.",
      "GI extract ducting and chiller drainage lines.",
      "DCD-compliant fire alarm and fire fighting works.",
      "Shop drawings, TDS, MSRA and sample approvals, with full DEWA and DCD approvals and multi-FM coordination.",
    ],
    gallery: [
      {
        src: "/images/projects/choithrams-masakin-al-furjan/01-entrance-front.jpg",
        alt: "Front entrance of the Choithrams supermarket with the bilingual store sign",
      },
      {
        src: "/images/projects/choithrams-masakin-al-furjan/02-entrance-landscaping.jpg",
        alt: "Angled view of the Choithrams entrance framed by trees and flowering shrubs",
      },
      {
        src: "/images/projects/choithrams-masakin-al-furjan/03-opening-ceremony.jpg",
        alt: "Opening ceremony ribbon cutting at the Choithrams supermarket entrance",
      },
      {
        src: "/images/projects/choithrams-masakin-al-furjan/04-chilled-ceiling-services.jpg",
        alt: "Exposed ceiling services above the chilled section, with linear lights and ductwork",
      },
      {
        src: "/images/projects/choithrams-masakin-al-furjan/05-thank-you-exit.jpg",
        alt: "Thank You sign above the supermarket exit doors",
      },
      {
        src: "/images/projects/choithrams-masakin-al-furjan/06-checkout-signs.jpg",
        alt: "Illuminated checkout signs hanging beneath the exposed ceiling",
      },
      {
        src: "/images/projects/choithrams-masakin-al-furjan/07-checkout-ceiling.jpg",
        alt: "Checkout ceiling with ductwork, cable tray, cameras and linear lighting",
      },
      {
        src: "/images/projects/choithrams-masakin-al-furjan/08-ceiling-services.jpg",
        alt: "Wide view of supermarket ceiling services, diffusers and suspended equipment",
      },
      {
        src: "/images/projects/choithrams-masakin-al-furjan/09-chilled-ceiling-detail.jpg",
        alt: "Close view of ductwork, cameras and an insect killer above the chilled section",
      },
      {
        src: "/images/projects/choithrams-masakin-al-furjan/10-frozen-sign.jpg",
        alt: "Frozen section sign beneath exposed ductwork and ceiling diffusers",
      },
      {
        src: "/images/projects/choithrams-masakin-al-furjan/11-bulkhead-diffuser.jpg",
        alt: "Timber bulkhead with a circular ceiling diffuser and suspended light",
      },
      {
        src: "/images/projects/choithrams-masakin-al-furjan/12-checkout-services.jpg",
        alt: "Checkout area ceiling with ductwork, linear lights and checkout signs",
      },
      {
        src: "/images/projects/choithrams-masakin-al-furjan/13-frozen-aisle-ceiling.jpg",
        alt: "Frozen aisle ceiling with linear lighting, ductwork and cameras",
      },
      {
        src: "/images/projects/choithrams-masakin-al-furjan/14-chilled-cabinets.jpg",
        alt: "Row of glass-door chilled cabinets beneath the Chilled section sign",
      },
      {
        src: "/images/projects/choithrams-masakin-al-furjan/15-ceiling-feature.jpg",
        alt: "Decorative ceiling feature, cameras and checkout signs in the sales area",
      },
      {
        src: "/images/projects/choithrams-masakin-al-furjan/16-linear-lighting.jpg",
        alt: "Linear ceiling lights, a security camera and round air diffusers",
      },
      {
        src: "/images/projects/choithrams-masakin-al-furjan/17-service-cabinets.jpg",
        alt: "Wall of labelled electrical and service cabinets in the supermarket",
      },
      {
        src: "/images/projects/choithrams-masakin-al-furjan/18-ceiling-camera.jpg",
        alt: "Ceiling-mounted security camera beside painted ductwork",
      },
      {
        src: "/images/projects/choithrams-masakin-al-furjan/19-insect-killer.jpg",
        alt: "Suspended insect killer beneath ductwork and a linear light",
      },
      {
        src: "/images/projects/choithrams-masakin-al-furjan/20-distribution-panel.jpg",
        alt: "Wall-mounted electrical distribution panel with indicator lamps",
      },
    ],
    featured: true,
    published: true,
  },
  {
    title: "Make-up Studio – Mall of Emirates",
    slug: "makeup-studio-mall-of-emirates",
    subtitle: "Retail & Beauty MEP Fit-Out | Dubai, UAE",
    heroImage: "/images/projects/makeup-studio-mall-of-emirates/01-storefront.jpg",
    heroAlt: "Storefront of Make-up Studio at Mall of Emirates, Dubai",
    hasVerifiedPhoto: true,
    primaryBucket: "mep",
    secondaryBuckets: ["electrical", "mechanical-plumbing"],
    client: "Make-up Studio",
    mainContractor: "Arco Interiors",
    location: "Mall of Emirates, Dubai",
    sector: "Retail & Beauty",
    scope:
      "Electech delivered integrated electrical, HVAC and ELV works for the Make-up Studio cosmetics outlet at Mall of Emirates.",
    status: "Completed.",
    metaDescription:
      "Electech delivered electrical, HVAC and ELV works for Make-up Studio at Mall of Emirates, coordinated with lighting, makeup stations and retail displays.",
    summary:
      "Electech delivered integrated MEP solutions for Make-up Studio, a premium cosmetics retail outlet at Mall of Emirates, Dubai, in collaboration with Arco Interiors.",
    body: `Electech delivered integrated MEP solutions for Make-up Studio, a premium cosmetics retail outlet at Mall of Emirates, Dubai, in collaboration with Arco Interiors.

The project involved the execution of electrical, HVAC and ELV infrastructure, carefully coordinated with the studio's distinctive architectural design, theatrical lighting, illuminated makeup stations and retail displays.

Electrical works covered power distribution and general power installations, architectural, theatrical, accent and display lighting, power for illuminated signage and branding, and pop-up sockets and power provisions for the makeup stations.

The scope also included data points and connectivity infrastructure, air-conditioning and air distribution, ELV containment and associated service coordination, and integration of MEP services with specialist retail fixtures and interior finishes.`,
    highlights: [
      "Electrical power distribution and general power installations.",
      "Architectural, theatrical, accent and display lighting.",
      "Power supply for illuminated signage and branding elements.",
      "Pop-up sockets and power provisions for makeup stations.",
      "Data points and connectivity infrastructure.",
      "Air-conditioning and air distribution works.",
      "ELV containment and associated service coordination.",
      "Integration of MEP services with specialist retail fixtures and interior finishes.",
    ],
    gallery: [
      {
        src: "/images/projects/makeup-studio-mall-of-emirates/01-storefront.jpg",
        alt: "Make-up Studio storefront opening onto the Mall of Emirates concourse",
      },
      {
        src: "/images/projects/makeup-studio-mall-of-emirates/02-sales-floor.jpg",
        alt: "Sales floor with illuminated makeup stations and track lighting",
      },
      {
        src: "/images/projects/makeup-studio-mall-of-emirates/03-bath-body-wall.jpg",
        alt: "Bath and body display wall with backlit mirrors and track lighting",
      },
      {
        src: "/images/projects/makeup-studio-mall-of-emirates/04-ceiling-feature.jpg",
        alt: "Suspended white ceiling panels, track lights and circular diffusers",
      },
      {
        src: "/images/projects/makeup-studio-mall-of-emirates/05-makeup-stations.jpg",
        alt: "Illuminated makeup stations beneath the Make-up Studio wall sign",
      },
      {
        src: "/images/projects/makeup-studio-mall-of-emirates/06-rear-wall.jpg",
        alt: "Rear display wall with screens, mirrors and a circular ceiling diffuser",
      },
      {
        src: "/images/projects/makeup-studio-mall-of-emirates/07-mall-glazing.jpg",
        alt: "Store interior facing the glazed mall frontage and ceiling track lights",
      },
      {
        src: "/images/projects/makeup-studio-mall-of-emirates/08-display-tables.jpg",
        alt: "Freestanding display tables beneath theatrical ceiling lighting",
      },
      {
        src: "/images/projects/makeup-studio-mall-of-emirates/09-window-stations.jpg",
        alt: "Makeup stations beside the mall window and a digital display",
      },
      {
        src: "/images/projects/makeup-studio-mall-of-emirates/10-cash-desk.jpg",
        alt: "Cash desk facing the Make-up Studio sign and mall glazing",
      },
      {
        src: "/images/projects/makeup-studio-mall-of-emirates/11-display-wall.jpg",
        alt: "Back wall with digital screens, mirrors and product shelving",
      },
      {
        src: "/images/projects/makeup-studio-mall-of-emirates/12-ceiling-services.jpg",
        alt: "Ceiling with circular diffusers, downlights and theatrical spotlights",
      },
      {
        src: "/images/projects/makeup-studio-mall-of-emirates/13-wide-sales-floor.jpg",
        alt: "Wide view of the sales floor with product displays and ceiling lighting",
      },
      {
        src: "/images/projects/makeup-studio-mall-of-emirates/14-mall-entrance.jpg",
        alt: "Make-up Studio entrance from the Mall of Emirates corridor",
      },
    ],
    featured: true,
    published: true,
  },
  {
    title: "CRI Insurance – Commercial Office, Deira",
    slug: "cri-insurance-deira-office",
    subtitle: "Turnkey Interior Fit-Out & MEP Works | Deira, Dubai",
    heroImage: "/images/projects/cri-insurance-deira/01-open-office.jpg",
    heroAlt:
      "Design concept for the CRI Insurance open office in Deira, Dubai",
    hasVerifiedPhoto: true,
    primaryBucket: "mep",
    secondaryBuckets: ["electrical", "mechanical-plumbing"],
    client: "CRI Insurance",
    mainContractor: "Electech",
    location: "Deira, Dubai",
    sector: "Commercial Offices",
    scope:
      "Electech delivered the complete turnkey interior fit-out and MEP works for the CRI Insurance commercial office in Deira, Dubai.",
    status: "Completed.",
    metaDescription:
      "Electech completed the turnkey interior fit-out and MEP works for the CRI Insurance office in Deira, Dubai, including lighting, power, data, HVAC and ELV.",
    summary:
      "Electech completed the turnkey interior fit-out and MEP works for the CRI Insurance commercial office in Deira, Dubai, covering partitions, finishes, furniture, electrical, HVAC and ELV systems through handover.",
    body: `Electech acted as general contractor for the CRI Insurance commercial office in Deira, Dubai, and completed the turnkey interior fit-out together with the MEP works.

The interior scope covered office partitions, glazed doors, false ceilings, flooring, painting, and executive and workstation furniture. MEP works included electrical distribution, architectural lighting, power and data installations, and HVAC modifications. ELV works covered CCTV, access control and structured cabling.

The project was closed out through testing, commissioning and final handover. The images on this page are the proposed interior design concepts supplied for the office upgrade.`,
    highlights: [
      "Office partitions, glazed doors, false ceilings, flooring and painting.",
      "Executive and workstation furniture.",
      "Electrical distribution, architectural lighting, and power and data installations.",
      "HVAC modifications.",
      "CCTV, access control and structured cabling.",
      "Testing, commissioning and final project handover.",
    ],
    gallery: [
      {
        src: "/images/projects/cri-insurance-deira/01-open-office.jpg",
        alt: "Design concept of the CRI Insurance open office with workstation benches and linear lights",
      },
      {
        src: "/images/projects/cri-insurance-deira/02-executive-office.jpg",
        alt: "Design concept of the executive office with a timber desk and lounge seating",
      },
      {
        src: "/images/projects/cri-insurance-deira/03-meeting-room.jpg",
        alt: "Design concept of the meeting room with a conference table and roller blinds",
      },
      {
        src: "/images/projects/cri-insurance-deira/04-workstation-rows.jpg",
        alt: "Design concept of workstation rows facing the glazed meeting room",
      },
      {
        src: "/images/projects/cri-insurance-deira/05-open-office-reverse.jpg",
        alt: "Design concept of the open office looking toward the CRI Insurance wall sign",
      },
      {
        src: "/images/projects/cri-insurance-deira/06-workstation-bench.jpg",
        alt: "Design concept of a shared workstation bench beside a glazed partition",
      },
      {
        src: "/images/projects/cri-insurance-deira/07-pendant-lights.jpg",
        alt: "Design concept of pendant lights suspended above the workstation desks",
      },
      {
        src: "/images/projects/cri-insurance-deira/08-office-circulation.jpg",
        alt: "Design concept of office circulation around the branded column and workstations",
      },
      {
        src: "/images/projects/cri-insurance-deira/09-glass-partitions.jpg",
        alt: "Design concept of frosted glass partitions enclosing the meeting room",
      },
      {
        src: "/images/projects/cri-insurance-deira/10-executive-entrance.jpg",
        alt: "Design concept of the executive office entrance through a glass door",
      },
      {
        src: "/images/projects/cri-insurance-deira/11-executive-lounge.jpg",
        alt: "Design concept of the executive lounge with a sofa and coffee table",
      },
      {
        src: "/images/projects/cri-insurance-deira/12-executive-desk.jpg",
        alt: "Design concept of the executive desk, shelving and visitor seating",
      },
      {
        src: "/images/projects/cri-insurance-deira/13-executive-glazing.jpg",
        alt: "Design concept of the executive office seen through the glazed partition",
      },
      {
        src: "/images/projects/cri-insurance-deira/14-corridor.jpg",
        alt: "Design concept of the corridor beside the glazed executive office",
      },
      {
        src: "/images/projects/cri-insurance-deira/15-team-workstations.jpg",
        alt: "Design concept of the team workstation zone with the CRI Insurance wall sign",
      },
    ],
    featured: true,
    published: true,
  },

  // --- Template for upcoming commercial-office projects (sector: "Commercial Offices") ---
  // {
  //   title: "[Office project name]",
  //   slug: "office-project-slug",
  //   subtitle: "...",
  //   heroImage: "",
  //   heroAlt: "...",
  //   hasVerifiedPhoto: false,
  //   primaryBucket: "mep",
  //   secondaryBuckets: ["electrical", "mechanical-plumbing"],
  //   location: "Dubai",
  //   sector: "Commercial Offices",
  //   scope: "One-sentence Electech MEP scope overview.",
  //   status: "...",
  //   summary: "40–60 word summary of Electech scope only.",
  //   body: `Summary paragraph.\n\nHandover / coordination statement.`,
  //   highlights: ["..."],
  //   gallery: [],
  //   featured: false,
  //   published: false,
  // },

  // --- Legacy portfolio (published:false → 301 to /projects) ---
  {
    title: "MEP works for Al Zahiya Villa",
    slug: "mep-works-al-zahiya-villa",
    heroImage: "",
    heroAlt: "MEP works for Al Zahiya Villa",
    hasVerifiedPhoto: false,
    primaryBucket: "mep",
    secondaryBuckets: ["electrical", "mechanical-plumbing"],
    location: "Al Zahiya Villa 5-SPA-46, Sharjah",
    sector: "Residential",
    scope: "Electromechanical package for a residential villa",
    status: "Completed",
    summary:
      "Electech provided electromechanical works for a residential villa project in Al Zahiya, Sharjah.",
    body: "Electech provided electromechanical works for a residential villa project in Al Zahiya, Sharjah.",
    gallery: [],
    published: false,
    testimonial: {
      quote:
        "Electech exceeded our expectations in every way. Their attention to detail and dedication to quality were evident throughout the project. We now have a beautiful home that perfectly blends modern amenities with traditional charm.",
      author: "Property Owner",
      role: "Property Owner – Al Zahiya Villa 5-SPA-46, Sharjah",
      company: "",
      verified: false,
    },
  },
  {
    title: "MEP works for Sofitel Hotel",
    slug: "mep-works-sofitel-hotel",
    heroImage: "",
    heroAlt: "MEP works for Sofitel Hotel",
    hasVerifiedPhoto: false,
    primaryBucket: "mep",
    secondaryBuckets: ["mechanical-plumbing"],
    client: "Sofitel Hotel",
    location: "Dubai, UAE",
    sector: "Hospitality",
    scope: "Electromechanical renovation support for a hospitality property",
    status: "Completed",
    summary:
      "Electech provided electromechanical renovation support for a Sofitel Hotel property in Dubai.",
    body: "Electech provided electromechanical renovation support for a Sofitel Hotel property in Dubai.",
    gallery: [],
    published: false,
    testimonial: {
      quote:
        "The renovation of our flagship property has been a tremendous success. Electech’s dedication to excellence and innovative approach have elevated our guest experience to new heights.",
      author: "Assistant Chief Engineer",
      role: "Assistant Chief Engineer",
      company: "Sofitel Hotel",
      verified: false,
    },
  },
  {
    title: "MEP works for Amazon e-commerce office",
    slug: "mep-works-amazon-ecommerce-office",
    published: false,
    heroImage: "/images/projects/works/office-commercial-fitout-01.jpg",
    heroAlt: "Commercial office MEP fit-out",
    hasVerifiedPhoto: true,
    primaryBucket: "mep",
    secondaryBuckets: ["electrical"],
    client: "Multiline",
    location: "Dubai, UAE",
    sector: "Commercial",
    scope: "MEP works for a large e-commerce office fit-out",
    status: "Completed",
    summary:
      "Electech provided MEP works for an Amazon e-commerce office project in Dubai, delivered through Multiline.",
    body: "Electech provided MEP works for an Amazon e-commerce office project in Dubai, delivered through Multiline.",
    gallery: [],
    testimonial: {
      quote:
        "Electech’s efficient project management have created an office space that perfectly supports our operations and enhances our team’s productivity. The new workspace is not only functional but also inspiring.",
      author: "Projects Manager",
      role: "Projects Manager",
      company: "Multiline",
      verified: false,
    },
  },
  {
    title: "MEP works for Real Image headquarters",
    slug: "mep-works-real-image-headquarters",
    heroImage: "",
    heroAlt: "MEP works for Real Image headquarters",
    hasVerifiedPhoto: false,
    primaryBucket: "mep",
    secondaryBuckets: ["electrical"],
    client: "Real Image",
    location: "Dubai, UAE",
    sector: "Commercial",
    scope: "Electromechanical upgrade works for a corporate headquarters",
    status: "Completed",
    summary:
      "Electech provided electromechanical upgrade works for the Real Image corporate headquarters in Dubai.",
    body: "Electech provided electromechanical upgrade works for the Real Image corporate headquarters in Dubai.",
    gallery: [],
    published: false,
    testimonial: {
      quote:
        "Electech’s expertise and attention to detail have transformed our headquarters into a modern, efficient workspace. The feedback from our employees has been overwhelmingly positive.",
      author: "Design Head",
      role: "Design Head",
      company: "Real Image",
      verified: false,
    },
  },
  {
    title: "MEP works for Smart Salem Medical Fitness Centre",
    slug: "mep-works-smart-salem-city-walk",
    heroImage: "",
    heroAlt: "MEP works for Smart Salem Medical Fitness Centre",
    hasVerifiedPhoto: false,
    primaryBucket: "mep",
    secondaryBuckets: ["mechanical-plumbing"],
    client: "Smart Salem Medical Fitness Centre",
    location: "City Walk, Dubai",
    sector: "Healthcare",
    scope: "Electromechanical upgrade works for a healthcare facility",
    status: "Completed",
    summary:
      "Electech provided electromechanical upgrade works for Smart Salem Medical Fitness Centre at City Walk, Dubai.",
    body: "Electech provided electromechanical upgrade works for Smart Salem Medical Fitness Centre at City Walk, Dubai.",
    gallery: [],
    published: false,
    testimonial: {
      quote:
        "Electech’s professionalism and expertise were evident throughout the project. The upgraded facilities have greatly improved our patient care and operational efficiency. We highly recommend their services.",
      author: "Facility Manager",
      role: "Facility Manager",
      company: "Smart Salem Medical Fitness Centre – City Walk",
      verified: false,
    },
  },
  {
    title: "MEP works for Innovative Food Outlet",
    slug: "mep-works-innovative-food-outlet-imdaad",
    published: false,
    heroImage: "/images/projects/works/restaurant-dining-interior-01.jpg",
    heroAlt: "Food outlet project photography",
    hasVerifiedPhoto: true,
    primaryBucket: "mep",
    secondaryBuckets: ["mechanical-plumbing"],
    client: "Imdaad",
    location: "Dubai, UAE",
    sector: "Hospitality",
    scope: "MEP design and execution support for an innovative food outlet",
    status: "Completed",
    summary:
      "Electech provided MEP works for an innovative food outlet project with Imdaad in Dubai.",
    body: "Electech provided MEP works for an innovative food outlet project with Imdaad in Dubai.",
    gallery: [],
    testimonial: {
      quote:
        "Electech’s expertise and commitment to quality were instrumental in the success of our innovative food outlet project. Their attention to detail and ability to meet deadlines were impressive. We look forward to collaborating on future projects.",
      author: "Facilities Manager",
      role: "Facilities Manager (Last Exist 11 – Innovative Food Outlet)",
      company: "Imdaad",
      verified: false,
    },
  },
  {
    title: "MEP works for two-bedroom flat",
    slug: "mep-works-two-bedroom-flat",
    heroImage: "",
    heroAlt: "MEP works for two-bedroom flat",
    hasVerifiedPhoto: false,
    primaryBucket: "mechanical-plumbing",
    secondaryBuckets: ["electrical"],
    client: "Mr. Dhiraj Kumar",
    location: "Dubai, UAE",
    sector: "Residential",
    scope: "MEP works for a two-bedroom flat fit-out",
    status: "Completed",
    summary:
      "Electech provided MEP works for a two-bedroom flat project in Dubai.",
    body: "Electech provided MEP works for a two-bedroom flat project in Dubai.",
    gallery: [],
    published: false,
    testimonial: {
      quote:
        "Electech turned our flat into a dream home. Their innovative design solutions and attention to detail have made our space both beautiful and functional. We couldn’t be happier with the outcome.",
      author: "Flat Owner",
      role: "Flat Owner",
      company: "Mr. Dhiraj Kumar",
      verified: false,
    },
  },
  {
    title: "MEP works for Atelier retail store",
    slug: "mep-works-atelier-difc",
    published: false,
    heroImage: "/images/projects/works/retail-art-gallery-interior-01.jpg",
    heroAlt: "Retail MEP works photography",
    hasVerifiedPhoto: true,
    primaryBucket: "electrical",
    secondaryBuckets: ["mep"],
    client: "Atelier",
    location: "Gate Avenue, DIFC, Dubai",
    sector: "Retail",
    scope: "MEP works for a retail environment at Gate Avenue DIFC",
    status: "Completed",
    summary:
      "Electech provided MEP works for the Atelier retail project at Gate Avenue, DIFC.",
    body: "Electech provided MEP works for the Atelier retail project at Gate Avenue, DIFC.",
    gallery: [],
    testimonial: {
      quote:
        "Electech brought our vision to life with such creativity and precision. The new store design has significantly increased our foot traffic and sales. We couldn’t be happier with the results.",
      author: "Creative Director",
      role: "Creative Director",
      company: "Atelier – Gate Avenue DIFC",
      verified: false,
    },
  },
  {
    title: "MEP works for Etisalat Office, Kifaf",
    slug: "mep-works-etisalat-kifaf",
    published: false,
    heroImage: "/images/projects/works/office-etisalat-open-plan-01.jpg",
    heroAlt: "Etisalat office MEP works",
    hasVerifiedPhoto: true,
    primaryBucket: "electrical",
    secondaryBuckets: ["mep"],
    client: "Etisalat",
    location: "2nd Floor, Kifaf, Dubai",
    sector: "Commercial",
    scope: "MEP works for Etisalat office space on the 2nd floor in Kifaf",
    status: "Completed",
    summary:
      "Electech provided MEP works for the Etisalat office on the 2nd floor in Kifaf, Dubai.",
    body: "Electech provided MEP works for the Etisalat office on the 2nd floor in Kifaf, Dubai.",
    gallery: [],
    testimonial: {
      quote:
        "Electech’s expertise and attention to detail have transformed our office space into a modern, efficient workspace. The new design has significantly improved our team’s productivity and collaboration. We highly recommend their services.",
      author: "Facilities Manager",
      role: "Facilities Manager",
      company: "Etisalat",
      verified: false,
    },
  },
  {
    title: "MEP works for GTZ Shipping logistics hub",
    slug: "mep-works-gtz-shipping",
    heroImage: "",
    heroAlt: "MEP works for GTZ Shipping logistics hub",
    hasVerifiedPhoto: false,
    primaryBucket: "mep",
    secondaryBuckets: ["electrical"],
    client: "GTZ Shipping LLC",
    location: "Dubai, UAE",
    sector: "Industrial",
    scope: "Electromechanical systems for a logistics hub",
    status: "Completed",
    summary:
      "Electech provided electromechanical works for a GTZ Shipping LLC logistics hub in Dubai.",
    body: "Electech provided electromechanical works for a GTZ Shipping LLC logistics hub in Dubai.",
    gallery: [],
    published: false,
    testimonial: {
      quote:
        "Electech’s innovative solutions and meticulous execution have transformed our logistics hub into a highly efficient and sustainable facility. Their expertise has been invaluable to our operations.",
      author: "CEO",
      role: "CEO",
      company: "GTZ Shipping LLC",
      verified: false,
    },
  },
  {
    title: "MEP works for Anex Building, Hamariya Free Zone",
    slug: "mep-works-anex-building-hamariya",
    heroImage: "",
    heroAlt: "MEP works for Anex Building",
    hasVerifiedPhoto: false,
    primaryBucket: "mep",
    secondaryBuckets: ["electrical", "fire-protection"],
    // Anex Building is a location, not a client name
    location: "1st Floor, Anex Building, Hamariya Free Zone, Sharjah",
    // Sector unconfirmed (government office floor vs commercial) — omit until client confirms
    scope: "Electromechanical modernization works for a government office floor",
    status: "Completed",
    summary:
      "Electech provided electromechanical modernization works for Anex Building 1st Floor, Hamariya Free Zone, Sharjah.",
    body: "Electech provided electromechanical modernization works for Anex Building 1st Floor, Hamariya Free Zone, Sharjah.",
    gallery: [],
    published: false,
    testimonial: {
      quote:
        "Electech’s professionalism and expertise were evident throughout the project. The modernization of our office has greatly improved our operational efficiency and the overall environment. We highly recommend their services.",
      author: "Floor Manager",
      role: "Floor Manager",
      company: "Anex Building 1st Floor – Hamariya Free Zone, Sharjah",
      verified: false,
    },
  },
  {
    title: "MEP works for Ascentia office",
    slug: "mep-works-ascentia-office",
    heroImage: "",
    heroAlt: "MEP works for Ascentia office",
    hasVerifiedPhoto: false,
    primaryBucket: "mep",
    secondaryBuckets: ["electrical"],
    client: "Ascentia",
    location: "Dubai, UAE",
    sector: "Commercial",
    scope: "Electromechanical works for a commercial office revamp",
    status: "Completed",
    summary:
      "Electech provided electromechanical works for the Ascentia office project in Dubai.",
    body: "Electech provided electromechanical works for the Ascentia office project in Dubai.",
    gallery: [],
    published: false,
    testimonial: {
      quote:
        "The transformation of our office space has been remarkable. Electech’s innovative design and efficient project management have created an environment that truly enhances our team’s productivity and collaboration.",
      author: "CEO",
      role: "CEO",
      company: "Ascentia",
      verified: false,
    },
  },
];

function hasBucket(story: Story, bucket: BucketId) {
  return (
    story.primaryBucket === bucket || story.secondaryBuckets.includes(bucket)
  );
}

/** Published projects only (excludes unpublished legacy stories). */
export function getPublishedStories() {
  return stories.filter((s) => s.published !== false);
}

export function getStoryBySlug(slug: string) {
  return stories.find((s) => s.slug === slug);
}

export function getStoriesByBucket(bucket: BucketId, limit?: number) {
  const filtered = getPublishedStories().filter((s) => hasBucket(s, bucket));
  return typeof limit === "number" ? filtered.slice(0, limit) : filtered;
}

export function getFeaturedStories(limit = 3) {
  const published = getPublishedStories();
  const featured = published.filter((s) => s.featured);
  return (featured.length ? featured : published).slice(0, limit);
}

/**
 * Related projects: same sector first, then same solution bucket.
 * Avoids unrelated residential villas on commercial/office pages (and vice versa).
 */
export function getRelatedStories(story: Story, limit = 3) {
  const pool = getPublishedStories().filter((s) => s.slug !== story.slug);

  const family = (sector?: string) => {
    if (sector === "Residential" || sector === "Residential Villas") {
      return "Residential";
    }
    if (sector === "Commercial" || sector === "Commercial Offices") {
      return "Commercial";
    }
    if (
      sector === "Retail" ||
      sector === "Retail & F&B" ||
      sector === "Retail & Beauty" ||
      sector === "F&B"
    ) {
      return "Retail";
    }
    return sector;
  };

  const score = (candidate: Story) => {
    let n = 0;
    if (story.sector && candidate.sector === story.sector) n += 20;
    if (hasBucket(candidate, story.primaryBucket)) n += 5;
    for (const b of story.secondaryBuckets) {
      if (hasBucket(candidate, b)) n += 2;
    }
    const storyFamily = family(story.sector);
    const candidateFamily = family(candidate.sector);
    if (
      storyFamily &&
      storyFamily !== "Residential" &&
      candidateFamily === "Residential"
    ) {
      n -= 50;
    }
    if (
      storyFamily === "Residential" &&
      candidateFamily &&
      candidateFamily !== "Residential"
    ) {
      n -= 10;
    }
    return n;
  };

  return [...pool]
    .map((s) => ({ s, score: score(s) }))
    .filter(({ score: n }) => n > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ s }) => s);
}

export function getAdjacentStories(slug: string) {
  const published = getPublishedStories();
  const index = published.findIndex((s) => s.slug === slug);
  if (index < 0) return { prev: undefined, next: undefined };
  return {
    prev: published[index - 1],
    next: published[index + 1],
  };
}
