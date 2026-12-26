export type SafariType = "private" | "group" | "birding" | "corporate" | "school";

export const safariTypes: { id: SafariType; name: string; line: string; detail: string; photo: string }[] = [
  {
    id: "private",
    name: "Private",
    line: "Just you and your people.",
    detail: "Your dates, your pace and the animals you most want to see. Good for couples, families and photographers who like to wait.",
    photo: "type-private",
  },
  {
    id: "group",
    name: "Group",
    line: "Share the jeep and the thrill.",
    detail: "Join a small group on set dates. Come alone or with a friend, and leave knowing everyone.",
    photo: "type-group",
  },
  {
    id: "birding",
    name: "Birding",
    line: "Early starts, long lenses.",
    detail: "Wetlands, hill forests and flamingos by boat. From a morning near Mumbai to a week in the Himalaya.",
    photo: "type-birding",
  },
  {
    id: "corporate",
    name: "Corporate",
    line: "A meeting with no signal.",
    detail: "Take the team somewhere quiet. Safaris, time outdoors and simple logistics, planned around your schedule.",
    photo: "type-corporate",
  },
  {
    id: "school",
    name: "School",
    line: "For students aged 10 and over.",
    detail: "Field days and trips that teach students to look, listen and leave nothing behind. Teachers travel with the group.",
    photo: "type-school",
  },
];

export const customise = [
  { title: "Your dates", text: "A single morning, a long weekend or a slow week." },
  { title: "Your pace", text: "Follow one tigress all day, or see as much as you can." },
  { title: "Your camera", text: "Bring any camera, or only your eyes. Ask for help with settings whenever you like." },
  { title: "Your comfort", text: "Tell us about rooms, food, children and anyone who needs a gentler day." },
];

/** What a quote covers. Edit these once the real inclusions are agreed. */
export const included = {
  note: "Every trip is different, so your quote on WhatsApp will mark each of these as included or extra before you pay anything.",
  items: ["Safari permits and jeep", "Local guide", "Photography help in the field", "Rooms", "Meals", "Travel to and from the park"],
};

/** Months are 1 to 12. "best" is the usual peak, "good" is worthwhile. */
export const seasons = [
  { name: "Big cats", good: [10, 11, 12, 1, 2, 3], best: [4, 5, 6], note: "Warm months bring animals to water. Most core zones close for the monsoon, roughly July to September." },
  { name: "Himalayan birding", good: [10, 11, 12, 1, 2], best: [3, 4, 5], note: "Spring is colourful and full of song. Winter brings birds lower down the hills." },
  { name: "Mumbai wetlands", good: [11, 4, 5], best: [12, 1, 2, 3], note: "Flamingos gather in the cooler months. Boat times follow the tide." },
  { name: "Pune and Satara", good: [10, 3], best: [11, 12, 1, 2], note: "Winter visitors fill Bhigwan. Amur falcons pass Lonavala for a short spell, usually around November and December." },
];

export const faqs = [
  { q: "Will I see a tiger?", a: "No one can promise that. What we can do is choose the right park and season, go out with people who know the forest, and give it time." },
  { q: "Do I need a camera?", a: "No. Many guests come only to watch. If you do bring one, any camera is welcome." },
  { q: "How early should I book?", a: "As early as you can. Parks limit the number of jeeps each day, and popular dates go first." },
  { q: "Can children come?", a: "Yes, on private safaris, depending on the park and their age. School trips are for students aged 10 and over. Please add ages when you enquire." },
  { q: "What should I wear?", a: "Quiet colours, closed shoes and layers. Winter mornings in an open jeep are very cold." },
  { q: "How do I pay?", a: "Not on this website. You will get a full quote on WhatsApp first, with payment and cancellation details." },
];

export const safety = [
  "Stay inside the vehicle unless your guide says otherwise.",
  "Keep voices low, and never call to or feed an animal.",
  "Follow park rules and your guide, even if it means missing a photo.",
  "Tell us about medical needs before you travel.",
  "Children travel with a parent, guardian or teacher.",
  "We ask before photographing guests. Photos of children need a parent's written consent.",
];
