export const hero = {
  // \u00a0 is a space that never breaks, so "the wild" and "eye to eye" each stay on one line.
  title: "Meet the\u00a0wild, eye\u00a0to\u00a0eye.",
  text: "Private and group wildlife safaris across India, planned around you.",
  /** "still" is the first frame, in /photos. Upright clips sit on the right of wide screens. "lift" moves a clip up on phones so the text does not cover the eyes. "seconds" is how long a clip stays up (7.5 if left out). "focus" is the part of a clip to keep in view, on phones and on wider screens. "zoom" enlarges a clip on phones only. "fade" is how far an upright clip fades out of black on wide screens (46% if left out). Clips live in /public/video. While empty, the hero stills are shown. */
  /* The desktop files are his original video data, only cut to length: never resized or compressed again.
     raw: an HEVC original, used where the browser can play it. mp4: used everywhere else.
     frame: the part of the picture to show, [full width, full height, x, y, width, height]. */
  clips: [
    { mp4: "/video/tiger-gaze.mp4", still: "hero-1", portrait: true, lift: "19%" },
    { mp4: "/video/owlet.mp4", raw: "/video/owlet-raw.mp4", rawCodec: "hvc1.1.6.L153.B0", frame: [2160, 3840, 4, 1314, 2152, 1210], mobile: "/video/owlet-phone.mp4", still: "hero-3", lift: "10%", seconds: 5, focus: ["58% 50%", "32% 50%"] },
    { mp4: "/video/elephants.mp4", mobile: "/video/elephants-phone.mp4", still: "hero-elephants", lift: "18%", focus: ["52% 50%", "50% 60%"] },
    { mp4: "/video/dwarf-kingfishers.mp4", frame: [1920, 1080, 0, 0, 1280, 720], mobile: "/video/dwarf-kingfishers-phone.mp4", still: "hero-8", lift: "8%", focus: ["50% 50%", "50% 50%"] },
    { mp4: "/video/langur.mp4", mobile: "/video/langur-phone.mp4", still: "hero-langur", portrait: true, lift: "10%", seconds: 4.6, focus: ["50% 40%", "50% 14%"] },
    { mp4: "/video/blue-kingfisher-hero.mp4", still: "hero-kingfisher", portrait: true, lift: "14%", seconds: 8.5, focus: ["30% 50%", "30% 50%"] },
    { mp4: "/video/tiger-walks.mp4", mobile: "/video/tiger-walks-phone.mp4", still: "hero-4", portrait: true, lift: "33%", focus: ["100% 50%", "50% 74%"] },
    { mp4: "/video/peacock.mp4", raw: "/video/peacock-raw.mp4", rawCodec: "hvc1.1.6.L120.B0", mobile: "/video/peacock-phone.mp4", still: "hero-9", lift: "33%", focus: ["50% 50%", "50% 60%"] },
    { mp4: "/video/owlet-branch.mp4", mobile: "/video/owlet-branch-phone.mp4", still: "hero-owlet", portrait: true, lift: "10%", focus: ["41% 50%", "30% 50%"] },
    { mp4: "/video/tiger-cubs.mp4", mobile: "/video/tiger-cubs-phone.mp4", still: "hero-cubs", lift: "12%", focus: ["62% 50%", "50% 60%"] },
  ] as { mp4: string; raw?: string; rawCodec?: string; frame?: number[]; webm?: string; mobile?: string; still: string; portrait?: boolean; lift?: string; seconds?: number; focus?: [phone: string, wide: string]; fade?: string; zoom?: number }[],
  stills: ["hero-1", "hero-3", "hero-4"],
};

export const aboutTeaser = {
  title: "The story behind the lens",
  text: [
    "I'm Alankrit, and I've spent ten years following India's wildlife with a camera. Flamingos on the creeks near Mumbai. Falcons over Lonavala. Tigers in Ranthambore and across central India.",
    "The forest teaches slowly. You learn to trust an alarm call, to read which way a track is heading, and to wait by the water when everyone else has driven on.",
    "That is what I bring on every safari. You'll know where to look, when to lift the camera, and when to put it down.",
  ],
};

export type Scene = { video?: string; photo?: string; caption?: string; wide?: boolean; ratio?: number };
/** An entry with no video or photo shows a "to come" box: {} is upright, { wide: true } is wide.
    To fill one: { video: "packing-the-jeep", caption: "...", wide: true }. With no rows at all, the section is hidden.
    video: the name of an .mp4 in /public/video, with a .webp still of the same name. photo: an id from photos.json. wide: 16:9, otherwise upright 9:16. ratio: width divided by height, for any other shape. */
export const behindTheScenes: { title: string; text: string; rows: Scene[][] } = {
  title: "Behind the scenes",
  text: "The early starts, the long waits and the bits that never make the photo.",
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

export const closing = { title: "The forest is up before dawn. Join\u00a0us." };
