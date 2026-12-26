export const hero = {
  // \u00a0 is a space that never breaks, so "the wild" and "eye to eye" each stay on one line.
  title: "Meet the\u00a0wild, eye\u00a0to\u00a0eye.",
  text: "Private and group wildlife safaris across India, planned around you.",
  /** "still" is the first frame, in /photos. Upright clips sit on the right of wide screens. "lift" moves a clip up on phones so the text does not cover the eyes. "seconds" is how long a clip stays up (7.5 if left out). "focus" is the part of a clip to keep in view, on phones and on wider screens. "zoom" enlarges a clip on phones only. "fade" is how far an upright clip fades out of black on wide screens (70% if left out). Clips live in /public/video. While empty, the hero stills are shown. */
  clips: [
    { mp4: "/video/tiger-gaze.mp4", still: "hero-1", portrait: true, lift: "19%" },
    { mp4: "/video/owlet.mp4", mobile: "/video/owlet-phone.mp4", still: "hero-3", lift: "10%", seconds: 5, focus: ["58% 50%", "32% 50%"] },
    { mp4: "/video/tiger-walks.mp4", mobile: "/video/tiger-walks-phone.mp4", still: "hero-4", portrait: true, lift: "33%", focus: ["100% 50%", "50% 74%"] },
    { mp4: "/video/tiger-track.mp4", mobile: "/video/tiger-track-phone.mp4", still: "hero-5", portrait: true, lift: "54%", zoom: 1.5, seconds: 6.6, focus: ["0% 50%", "50% 40%"], fade: "34%" },
  ] as { mp4: string; webm?: string; mobile?: string; still: string; portrait?: boolean; lift?: string; seconds?: number; focus?: [phone: string, wide: string]; fade?: string; zoom?: number }[],
  stills: ["hero-1", "hero-3", "hero-4", "hero-5"],
};

export const aboutTeaser = {
  title: "The story behind the lens",
  text: [
    "I'm Alankrit. I used to look after guests in hotels and in the air. These days my favourite guests have stripes, and not one of them has ever been on time.",
    "Blame my father. He gave me a camera, I went out to try it, and I never really came back indoors.",
    "Now I take people along. You bring the curiosity. I'll bring the patience.",
  ],
};

export type Scene = { video?: string; photo?: string; caption: string; wide?: boolean };
/** video: the name of an .mp4 in /public/video, with a .webp still of the same name. photo: an id from photos.json. wide: 16:9, otherwise upright 9:16. */
export const behindTheScenes: { title: string; text: string; rows: Scene[][] } = {
  title: "Behind the scenes",
  text: "The early starts, the long waits and the bits that never make the photo.",
  rows: [
    [
      { photo: "bts-1", caption: "Most of the job is waiting" },
      { video: "tiger-and-jeeps", caption: "When the tiger walks, everyone else stops", wide: true },
      { video: "tiger-passes", caption: "Right of way" },
    ],
    [
      { video: "tiger-looks-round", caption: "The moment it looks round" },
      { video: "peacock", caption: "The full display", wide: true },
      { photo: "bts-2", caption: "At the gate, Jhalana" },
    ],
    [
      { video: "tiger-rests", caption: "An afternoon in the grass", wide: true },
      { video: "dwarf-kingfishers", caption: "Two dwarf kingfishers, one branch", wide: true },
    ],
  ],
};

/** The section stays hidden until a real testimonial is added here. */
export const testimonials: { quote: string; name: string; trip: string }[] = [];

export const closing = { title: "The best sightings are the ones you wake up for." };
