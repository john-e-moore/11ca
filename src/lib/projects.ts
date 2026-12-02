interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface Project {
  slug: string;
  title: string;
  description: string;
  status: "sold" | "available";
  images: [ProjectImage, ...ProjectImage[]];
}

export const projects: Project[] = [
  {
    slug: "dining-set",
    title: "Brushstroke Black",
    description: "A colorful set made for my own dining room!",
    status: "sold",
    images: [
      { src: "/images/projects/dining-set/dining1.png", alt: "Brushstroke Black dining set, first view", width: 1535, height: 1149 },
      { src: "/images/projects/dining-set/dining2.png", alt: "Brushstroke Black dining set, second view", width: 1532, height: 1149 },
      { src: "/images/projects/dining-set/dining3.png", alt: "Brushstroke Black dining set, third view", width: 1536, height: 1154 },
    ],
  },
  {
    slug: "princess-chair",
    title: "Princess Chair",
    description: "Chair made for my niece that she calls her 'princess chair'.",
    status: "sold",
    images: [
      { src: "/images/projects/princess-chair/princess1.png", alt: "Princess Chair, first view", width: 505, height: 637 },
      { src: "/images/projects/princess-chair/princess2.png", alt: "Princess Chair, second view", width: 1527, height: 1922 },
      { src: "/images/projects/princess-chair/princess3.png", alt: "Princess Chair, third view", width: 1527, height: 1928 },
      { src: "/images/projects/princess-chair/princess4.png", alt: "Princess Chair, fourth view", width: 1530, height: 1922 },
    ],
  },
  {
    slug: "abstract-peacock",
    title: "Abstract Peacock",
    description: "Dining set with a peacock back, black seat, and peacock double-welt cord.",
    status: "sold",
    images: [
      { src: "/images/projects/abstract-peacock/img_0640.webp", alt: "Four black dining chairs with peacock-feather upholstery", width: 1600, height: 1200 },
      { src: "/images/projects/abstract-peacock/img_0648.webp", alt: "Peacock dining chairs alternating front and rear views", width: 1600, height: 1200 },
      { src: "/images/projects/abstract-peacock/img_0650.webp", alt: "Rear view of the four peacock dining chairs", width: 1600, height: 1200 },
      { src: "/images/projects/abstract-peacock/img_0653.webp", alt: "Close-up of the peacock upholstery and double-welt cord", width: 1200, height: 1600 },
      { src: "/images/projects/abstract-peacock/img_0658.webp", alt: "Side profile showing the black seat and patterned trim", width: 1200, height: 1600 },
      { src: "/images/projects/abstract-peacock/img_0659.webp", alt: "Front view of a single peacock dining chair", width: 1200, height: 1600 },
    ],
  },
  {
    slug: "enchanted-blue-hour",
    title: "Enchanted Blue Hour",
    description: "Single chair with an enchanting rose back, deep blue seat, and silver frame.",
    status: "available",
    images: [
      { src: "/images/projects/enchanted-blue-hour/eblue1.webp", alt: "Front view of the silver armchair with a blue rose back", width: 1200, height: 1600 },
      { src: "/images/projects/enchanted-blue-hour/eblue2.webp", alt: "Angled front view of the armchair and its padded blue armrests", width: 1200, height: 1600 },
      { src: "/images/projects/enchanted-blue-hour/eblue3.webp", alt: "Rear view showing the blue rose upholstery", width: 1200, height: 1600 },
      { src: "/images/projects/enchanted-blue-hour/eblue4.webp", alt: "Angled rear view showing the silver frame and deep blue seat", width: 1200, height: 1600 },
    ],
  },
  {
    slug: "versailles-blue-velvet",
    title: "Versailles Blue Velvet",
    description: "New blue velvet seats on these vintage chairs gave my client's dining room a pop of character!",
    status: "sold",
    images: [
      { src: "/images/projects/versailles-blue-velvet/img_3532.webp", alt: "Four carved wooden chairs with blue velvet seats", width: 1200, height: 1600 },
      { src: "/images/projects/versailles-blue-velvet/img_3535.webp", alt: "Side view of the carved chairs and blue velvet cushions", width: 1200, height: 1600 },
      { src: "/images/projects/versailles-blue-velvet/img_3695.webp", alt: "Rear view of the chairs showing their carved wooden backs", width: 1200, height: 1600 },
      { src: "/images/projects/versailles-blue-velvet/img_3696.webp", alt: "Blue velvet chairs arranged around the dining table", width: 1200, height: 1600 },
      { src: "/images/projects/versailles-blue-velvet/img_3697.webp", alt: "Second view of the chairs in the finished dining room", width: 1200, height: 1600 },
    ],
  },
];
