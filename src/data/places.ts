export type Region = "big-cats" | "himalaya" | "kumaon" | "mumbai" | "pune";

export const regions: { id: Region; name: string; line: string }[] = [
  { id: "big-cats", name: "Big cats", line: "Tiger and leopard country" },
  { id: "himalaya", name: "Himalayan birding", line: "Hill forests and mountain birds" },
  { id: "kumaon", name: "Nainital and Kumaon", line: "Lakes, oak forest and hill birds" },
  { id: "mumbai", name: "Mumbai birding", line: "Wetlands and hills around Mumbai and Navi Mumbai" },
  { id: "pune", name: "Pune and Satara birding", line: "Grassland, water and the Western Ghats" },
];

export type Place = { id: string; name: string; state: string; region: Region; lat: number; lon: number; note: string };

export const places: Place[] = [
  { id: "ranthambore", name: "Ranthambore", state: "Rajasthan", region: "big-cats", lat: 26.02, lon: 76.5, note: "Tigers among lakes and old ruins." },
  { id: "jhalana", name: "Jhalana", state: "Rajasthan", region: "big-cats", lat: 26.86, lon: 75.83, note: "Leopards on the edge of Jaipur." },
  { id: "tadoba", name: "Tadoba", state: "Maharashtra", region: "big-cats", lat: 20.21, lon: 79.4, note: "Teak, bamboo and tigers at the water." },
  { id: "umred", name: "Umred Karhandla (Gothangaon)", state: "Maharashtra", region: "big-cats", lat: 20.8, lon: 79.5, note: "A quieter forest near Nagpur." },
  { id: "pench", name: "Pench", state: "Madhya Pradesh", region: "big-cats", lat: 21.72, lon: 79.3, note: "Open teak forest along the Pench river." },
  { id: "kanha", name: "Kanha", state: "Madhya Pradesh", region: "big-cats", lat: 22.33, lon: 80.63, note: "Wide meadows, sal forest and barasingha." },
  { id: "bandhavgarh", name: "Bandhavgarh", state: "Madhya Pradesh", region: "big-cats", lat: 23.7, lon: 81.02, note: "Tigers below an ancient hill fort." },
  { id: "satpura", name: "Satpura", state: "Madhya Pradesh", region: "big-cats", lat: 22.5, lon: 78.2, note: "Rugged hills, and a slower kind of safari." },
  { id: "panna", name: "Panna", state: "Madhya Pradesh", region: "big-cats", lat: 24.65, lon: 80.0, note: "Gorges, plateaus and the Ken river." },
  { id: "corbett", name: "Corbett", state: "Uttarakhand", region: "big-cats", lat: 29.53, lon: 78.77, note: "Elephants, tigers and Himalayan foothills." },
  { id: "mandal", name: "Mandal", state: "Uttarakhand", region: "himalaya", lat: 30.45, lon: 79.27, note: "A quiet valley near Chopta." },
  { id: "sikkim", name: "Sikkim", state: "Sikkim", region: "himalaya", lat: 27.4, lon: 88.45, note: "Birds from warm valleys up to the snowline." },
  { id: "nainital", name: "Nainital", state: "Uttarakhand", region: "kumaon", lat: 29.38, lon: 79.46, note: "A lake town ringed by forested hills." },
  { id: "sattal", name: "Sattal", state: "Uttarakhand", region: "kumaon", lat: 29.35, lon: 79.53, note: "Lakes and oak forest, busy with birds." },
  { id: "bhimtal", name: "Bhimtal", state: "Uttarakhand", region: "kumaon", lat: 29.35, lon: 79.56, note: "A wide lake with quiet woods around it." },
  { id: "shyamkhet", name: "Shyamkhet", state: "Uttarakhand", region: "kumaon", lat: 29.4, lon: 79.54, note: "Tea gardens and pine slopes near Bhowali." },
  { id: "ranikhet", name: "Ranikhet", state: "Uttarakhand", region: "kumaon", lat: 29.64, lon: 79.43, note: "Pine and oak forest, with long views of the Himalaya." },
  { id: "bhandup", name: "Bhandup", state: "Maharashtra", region: "mumbai", lat: 19.14, lon: 72.96, note: "A pumping station that birds adore." },
  { id: "airoli", name: "Airoli", state: "Maharashtra", region: "mumbai", lat: 19.15, lon: 73.0, note: "Flamingos on Thane Creek, seen by boat." },
  { id: "belapur", name: "CBD Belapur", state: "Maharashtra", region: "mumbai", lat: 19.02, lon: 73.04, note: "Creek and hillside inside the city." },
  { id: "uran", name: "Uran", state: "Maharashtra", region: "mumbai", lat: 18.88, lon: 72.94, note: "Coastal wetlands and waders." },
  { id: "panvel", name: "Panvel", state: "Maharashtra", region: "mumbai", lat: 18.99, lon: 73.12, note: "Fields and wetland at the foot of the ghats." },
  { id: "karnala", name: "Karnala", state: "Maharashtra", region: "mumbai", lat: 18.89, lon: 73.12, note: "A forest sanctuary under a rock pinnacle." },
  { id: "lonavala", name: "Lonavala", state: "Maharashtra", region: "pune", lat: 18.75, lon: 73.4, note: "Falcons over the grass plateaus." },
  { id: "bhigwan", name: "Bhigwan", state: "Maharashtra", region: "pune", lat: 18.3, lon: 74.77, note: "Backwaters, flamingos and winter ducks." },
  { id: "saswad", name: "Saswad", state: "Maharashtra", region: "pune", lat: 18.34, lon: 74.03, note: "Open grassland and birds of prey." },
  { id: "wai", name: "Wai", state: "Maharashtra", region: "pune", lat: 17.95, lon: 73.89, note: "River, farms and the edge of the ghats." },
  { id: "satara", name: "Satara", state: "Maharashtra", region: "pune", lat: 17.68, lon: 74.0, note: "Plateaus, lakes and hill birds." },
];

/** Position on /public/india.svg (viewBox 0 0 612 696, Mercator). */
export function project(lat: number, lon: number) {
  const m = (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI;
  return { x: 20.91136 * lon - 1425.5228, y: -20.9617 * m + 837.6944 };
}
