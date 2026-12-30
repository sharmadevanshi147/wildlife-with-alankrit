export type HeroClip = {
  mp4: string; mobile?: string; still: string; lift?: string; seconds?: number; rate?: number; whole?: string; focus?: [phone: string, wide: string];
  frame?: number[]; wide?: { photo: string; size: [number, number]; x: number; y: string; shade: string; soft: number; top?: number; height?: number };
};

export const hero = {
  // \u00a0 is a space that never breaks, so "the wild" and "eye to eye" each stay on one line.
  title: "Meet the\u00a0wild, eye\u00a0to\u00a0eye.",
  text: "10+ years in the wild. Private and group safaris across India, planned around you.",
  /** Clips live in /public/video. While the list is empty, the hero stills are shown.
      still: the first frame, in /photos. mobile: a lighter file for phones. seconds: the longest a clip stays up (7.5 if left out). A clip always moves on before it runs out. rate: playing speed.
      focus: the part of a clip to keep in view, on phones and on wider screens. lift: moves a clip up on phones, so the text does not cover the eyes.
      whole: on phones, shows a wide clip smaller, above the text, so a big animal fits. The number moves it sideways in screen widths: 0% shows the left end, -65% the right end.
      frame: shows only a part of the picture on wide screens, [full width, full height, x, y, width, height].
      wide: gives a clip more room on wide screens, so no animal is cut off. photo: the same first frame, widened with the clip's own background.
        size: that photo's width and height. x: where the clip starts in it. y: how far down the clip is cropped, 0% to 100%. top and height: only when the photo also adds room above and below the clip. shade: a dark colour from the clip, behind the text. soft: how much of the clip's left side melts into the photo, 0 to 1. */
  clips: [
    { mp4: "/video/tiger-gaze.mp4", still: "hero-1", lift: "19%", focus: ["50% 50%", "100% 25%"], wide: { photo: "fill-gaze", size: [1000, 600], x: 424, y: "30.7%", shade: "6 18 20", soft: 0.24 } },
    { mp4: "/video/owlet.mp4", frame: [2160, 3840, 4, 1314, 2152, 1210], mobile: "/video/owlet-phone.mp4", still: "hero-3", lift: "10%", rate: 0.65, focus: ["58% 50%", "32% 50%"] },
    { mp4: "/video/elephants.mp4", mobile: "/video/elephants-phone.mp4", still: "hero-elephants", whole: "-54%", focus: ["52% 50%", "100% 37%"], wide: { photo: "fill-elephants", size: [2350, 2000], x: 430, y: "50%", top: 459, height: 1080, shade: "14 20 16", soft: 0.1 } },
    { mp4: "/video/nilgai-langur.mp4", mobile: "/video/nilgai-langur-phone.mp4", still: "hero-nilgai", focus: ["50% 50%", "100% 0%"], wide: { photo: "fill-nilgai", size: [4000, 2050], x: 2920, y: "50%", top: 130, height: 1920, shade: "16 24 10", soft: 0.16 } },
    { mp4: "/video/dwarf-kingfishers.mp4", frame: [1920, 1080, 0, 0, 1280, 720], mobile: "/video/dwarf-kingfishers-phone.mp4", still: "hero-8", lift: "8%", focus: ["50% 50%", "50% 50%"] },
    { mp4: "/video/langur.mp4", mobile: "/video/langur-phone.mp4", still: "hero-langur", lift: "10%", rate: 0.65, focus: ["50% 40%", "100% 50%"], wide: { photo: "fill-langur", size: [2500, 1500], x: 1060, y: "13.2%", shade: "30 22 20", soft: 0.055 } },
    { mp4: "/video/blue-kingfisher-hero.mp4", still: "hero-kingfisher", lift: "14%", seconds: 9, focus: ["30% 50%", "50% 50%"], wide: { photo: "fill-kingfisher", size: [2100, 1080], x: 862, y: "0%", shade: "46 30 8", soft: 0.07 } },
    { mp4: "/video/tiger-walks.mp4", mobile: "/video/tiger-walks-phone.mp4", still: "hero-4", lift: "33%", focus: ["100% 50%", "100% 50%"], wide: { photo: "fill-walks", size: [1900, 1125], x: 820, y: "74%", shade: "26 24 8", soft: 0.3 } },
    { mp4: "/video/peacock.mp4", mobile: "/video/peacock-phone.mp4", still: "hero-9", lift: "33%", focus: ["50% 50%", "50% 60%"] },
    { mp4: "/video/owlet-branch.mp4", mobile: "/video/owlet-branch-phone.mp4", still: "hero-owlet", lift: "10%", focus: ["41% 50%", "34% 50%"], wide: { photo: "fill-owlet", size: [2300, 1080], x: 380, y: "0%", shade: "6 16 6", soft: 0.1 } },
    { mp4: "/video/tiger-cubs.mp4", mobile: "/video/tiger-cubs-phone.mp4", still: "hero-cubs", lift: "12%", focus: ["62% 50%", "50% 60%"] },
  ] as HeroClip[],
  stills: ["hero-1", "hero-3", "hero-4"],
};

export const aboutTeaser = {
  title: "About Me",
  text: [
    "I'm Alankrit, and I've spent more than ten years following India's wildlife with a camera. Flamingos on the creeks near Mumbai. Falcons over Lonavala. Tigers in Ranthambore.",
    "Over these years, the forest has taught me slowly: to trust an alarm call, to read which way a track is heading, and to wait by the water when everyone else has driven on.",
    "That is what I bring on every safari. You'll know where to look, when to lift the camera, and when to put it down.",
  ],
};

export type Scene = { video?: string; photo?: string; caption?: string; wide?: boolean; ratio?: number };
/** An entry with no video or photo shows a "to come" box: {} is upright, { wide: true } is wide.
    To fill one: { video: "packing-the-jeep", caption: "...", wide: true }. With no rows at all, the section is hidden.
    video: the name of an .mp4 in /public/video, with a .webp still of the same name. photo: an id from photos.json. wide: 16:9, otherwise upright 9:16. ratio: width divided by height, for any other shape. */
export const behindTheScenes: { title: string; text: string; rows: Scene[][] } = {
  title: "Behind the scenes",
  text: "The early starts, the long waits and the bits that never make the photos.",
  rows: [
    [
      { video: "bts-drive", caption: "Chasing the last of the light" },
      { photo: "bts-tripod", caption: "One eye shut, one eye on the field" },
      { video: "bts-road", caption: "Waiting on the track, then it walks out" },
      { video: "bts-lens", caption: "Eye to the viewfinder" },
      { video: "bts-pugmarks", caption: "Fresh tracks. Someone was here first" },
    ],
    [
      { video: "bts-spotted", caption: "Look for the bird before the lens does" },
      { photo: "bts-cameras", caption: "Two cameras, just in case" },
      { video: "bts-close", caption: "The tiger on the screen, and the tiger" },
      { photo: "bts-lunch", caption: "Lunch. The camera sits down first" },
      { video: "bts-wait", caption: "The long wait for one to turn round" },
    ],
  ],
};

/** The section stays hidden until a real testimonial is added here. */
export const testimonials: { quote: string; name: string; trip: string }[] = [];

export const safariIntro = {
  title: "Book a Safari with me",
  text: "Just your family, a small group, or a whole class. Choose how you'd like to go, and we'll plan the rest on WhatsApp.",
};

export const closing = { title: "The forest is up before dawn. Join\u00a0us." };
