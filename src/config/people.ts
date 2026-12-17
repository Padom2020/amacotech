export type Person = {
  name: string;
  role: string;
  image?: string;
  bio: string;
};

export const shareholders: Person[] = [
  {
    name: "Anthony Akpan",
    role: "CEO / Managing Director (MD)",
    image: "/assets/AIBES MD.jpg",
    bio: "Entrepreneur, author, career educator and stage lighting technician.",
  },
  {
    name: "Victoria Anthony Esq.",
    role: "Director / Secretary",
    image: "/assets/secretary and legal practitioner.jpg",
    bio: "Legal and administrative oversight.",
  },
  {
    name: "Patience Edward-Ekpo",
    role: "Director",
    image: "/assets/patience edward.jpeg",
    bio: "Directorate oversight and corporate governance.",
  },
];

export const generalPartners: Person[] = [
  {
    name: "Areghan John Ighodalo",
    role: "Marketing Lead / General Partner",
    image: "/assets/areghan.jpg",
    bio: "Safety Officer at Rascol Integrated Services Limited.",
  },
  {
    name: "Oladejo Augustine Bimbola",
    role: "Sales Manager / General Partner",
    image: "/assets/Oladejo.jpeg",
    bio: "Engineer and entrepreneur in poultry farming for egg and meat production.",
  },
  {
    name: "Godwin Akpan",
    role: "International Business Manager / General Partner",
    image: "/assets/Godwin akpan.jpg",
    bio: "CEO, Community Farmers Multi-Purpose Cooperative Society Ltd / United Human Services Center, Illinois, Chicago, USA.",
  },
  {
    name: "Dr Patrick J. Uko",
    role: "Logistic Manager / General Partner",
    image: "/assets/dr patric uko.jpg",
    bio: "CEO, Credo farms MPCS, Oku-Abak, Abak, Akwa Ibom State.",
  },
  {
    name: "Mr Eugene Bassey",
    role: "ICT / Web Development Manager / General Partner",
    image: "/assets/Bassey.jpg",
    bio: "Overseeing Amacotech's ICT and web presence.",
  },
  {
    name: "Eigbedion Gregory",
    role: "Sales Manager / General Partner",
    image: "/assets/eigbedion.jpeg",
    bio: "Strategic economist.",
  },
  {
    name: "Cecilia Akpan",
    role: "General Partner",
    image: "/assets/cecilia.jpg",
    bio: "",
  },
  {
    name: "Veronica Akpan",
    role: "General Partner",
    bio: "Co-founder of Farmers Multi-Purpose, PLLC, Illinois, USA.",
  },
];

export function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}
