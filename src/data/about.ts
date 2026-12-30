import type { Scene } from "./home";

/** The About page reads as one story, top to bottom. Keep that order when changing a part. */
export const about = {
  title: "The long way into the forest",
  intro: "I'm Alankrit. I've spent more than ten years with a camera, from the creeks near Mumbai to the tiger forests of central India. It all began with a gift from my father.",
  service: {
    title: "First, there were people",
    text: "I started in hotels, took to the skies as cabin crew, then worked in retail operations. The uniform kept changing. The job never did: notice what someone needs before they have to ask.",
    jobs: [
      { place: "Hotels", learned: "Where I learned to make a stranger feel at home" },
      { place: "Cabin crew", learned: "Where I learned to stay calm, whatever the weather" },
      { place: "Forest Essentials, retail operations", learned: "Where I learned that small details are the whole job" },
    ],
  },
  ladakh: {
    title: "Then came the camera",
    text: "It was a Canon 700D, a gift from my father. I took it to Leh\u2011Ladakh, where the air is thin and the light does most of the work. I left with a new camera. I came back with a new plan.",
  },
  birding: {
    title: "The birds made me slow down",
    stops: [
      { name: "Bhandup", text: "I began close to home, early in the morning. I stood still, and the place I thought was empty turned out to be full." },
      { name: "Airoli", text: "Next, I got into a boat. Out on the creek there were flamingos on every side, and nothing to do but drift." },
      { name: "Bhigwan", text: "On the backwaters I went out with Sandeep Nagare, a guide who sees a bird long before I do. So I learned to look where he was looking." },
    ],
    clips: [
      [
        { video: "blue-kingfisher", caption: "Down for a fish, back to the branch", ratio: 1238 / 1080 },
        { video: "owlet-branch", caption: "An owlet, not quite awake", wide: true },
      ],
      [
        { video: "dwarf-pair", caption: "A pair of dwarf kingfishers", wide: true },
        { video: "dwarf-perch", caption: "The same small bird, sitting still for once", wide: true },
      ],
    ] as Scene[][],
  },
  falcons: {
    title: "Some were only passing through",
    text: "Amur falcons cross continents, and stop over the hills of Lonavala for only a short while. Lesser kestrels come too. I used to fly for a living. They make it look easy.",
  },
  cats: {
    title: "And then, the big cats",
    text: "It started in Borivali, with a forest inside a city. Ranthambore came next, one safari after another. After that, every road seemed to lead to central India.",
    stats: [
      { n: "6", label: "safaris in Ranthambore" },
      { n: "4", label: "tigers seen" },
    ],
    clips: [
      [
        { video: "tiger-looks-round", caption: "The moment it looks round" },
        { video: "tiger-and-jeeps", caption: "When the tiger walks, everyone else stops", wide: true },
        { video: "tiger-track", caption: "On patrol" },
      ],
      [
        { video: "tiger-rests", caption: "An afternoon in the grass", wide: true },
        { video: "tiger-passes", caption: "Right of way" },
        { video: "tiger-snarl", caption: "Coming straight down the road", ratio: 1144 / 1080 },
      ],
      [
        { video: "tiger-no-trespassing", caption: "Tail up, walking the border", ratio: 1080 / 1384 },
        { video: "tiger-cubs", caption: "A tigress and her cubs in the mist", wide: true },
      ],
      [
        { video: "tiger-strolls", caption: "Along the edge of the trees" },
        { video: "tiger-tongue", caption: "No hurry at all", wide: true },
        { video: "tiger-shade", caption: "Look twice. There is a tiger in the shade" },
      ],
    ] as Scene[][],
  },
  water: {
    title: "Down by the water",
    text: "Not everything out here has stripes. Sit by the water long enough and one of the rocks may turn out to be a crocodile. Stay a little longer and you get the evening too.",
    clips: [
      [
        { video: "crocodile", caption: "Off the bank and gone" },
        { photo: "about-crocodile", caption: "Warming up on the bank", ratio: 1260 / 1080 },
        { photo: "about-lake", caption: "Last light", wide: true },
      ],
    ] as Scene[][],
  },
  others: {
    title: "The ones you didn't come for",
    text: "Most people arrive hoping for a tiger. Then an elephant walks her calves past, and nobody asks about the tiger for a while.",
    clips: [
      [
        { video: "langur", caption: "A langur and her baby" },
        { video: "elephants", caption: "An elephant with two calves", wide: true },
        { video: "nilgai-langur", caption: "Nilgai below, langur above" },
      ],
    ] as Scene[][],
  },
  cameras: {
    title: "What I carried along the way",
    list: [
      { name: "Canon 700D", note: "My father's gift, and the start of all this" },
      { name: "Canon 5D Mark IV", note: "For when it stopped being a hobby" },
      { name: "Canon R6 Mark II", note: "For fast wings and low light" },
      { name: "GoPro", note: "For the ride itself" },
    ],
  },
  why: {
    title: "This is where you come in",
    text: "I still look after people, and I still wait for animals. Now I get to do both on the same morning.",
    list: [
      { title: "I know the wait", text: "I have sat in these places with a camera, for hours. I will tell you when to look, and when to just enjoy the quiet." },
      { title: "You will be looked after", text: "Hosting was my work long before photography. Some habits stay with you." },
      { title: "We go with local guides", text: "They grew up near the forest, and they read it better than any map." },
    ],
  },
};
