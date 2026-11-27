export type FreeResource = { title: string; source: string; subject: string; url: string };
export type StoreBook = { id: string; title: string; author: string; subject: string; listPrice: number };

/** Students pay 20% of the book's list price. */
export const STORE_DISCOUNT_RATE = 0.2;
export const studentPrice = (listPrice: number) => Math.round(listPrice * STORE_DISCOUNT_RATE * 100) / 100;

export const freeResources: FreeResource[] = [
  { title: "OpenStax Calculus Vol. 1", source: "OpenStax", subject: "Math", url: "https://openstax.org/details/books/calculus-volume-1" },
  { title: "OpenStax University Physics", source: "OpenStax", subject: "Physics", url: "https://openstax.org/details/books/university-physics-volume-1" },
  { title: "OpenStax Biology 2e", source: "OpenStax", subject: "Biology", url: "https://openstax.org/details/books/biology-2e" },
  { title: "OpenStax Chemistry 2e", source: "OpenStax", subject: "Chemistry", url: "https://openstax.org/details/books/chemistry-2e" },
  { title: "Khan Academy courses", source: "Khan Academy", subject: "All subjects", url: "https://www.khanacademy.org" },
  { title: "NCERT textbooks (Class 1–12)", source: "NCERT", subject: "All subjects", url: "https://ncert.nic.in/textbook.php" },
  { title: "MIT OpenCourseWare", source: "MIT", subject: "Engineering", url: "https://ocw.mit.edu" },
  { title: "Project Gutenberg classics", source: "Gutenberg", subject: "Literature", url: "https://www.gutenberg.org" },
];

export const storeBooks: StoreBook[] = [
  { id: "hc-verma", title: "Concepts of Physics", author: "H.C. Verma", subject: "Physics", listPrice: 650 },
  { id: "rd-sharma", title: "Mathematics Class 12", author: "R.D. Sharma", subject: "Math", listPrice: 900 },
  { id: "op-tandon", title: "Organic Chemistry", author: "O.P. Tandon", subject: "Chemistry", listPrice: 720 },
  { id: "trueman", title: "Objective Biology", author: "Trueman", subject: "Biology", listPrice: 850 },
  { id: "wren", title: "High School English Grammar", author: "Wren & Martin", subject: "English", listPrice: 400 },
  { id: "laxmikanth", title: "Indian Polity", author: "M. Laxmikanth", subject: "Civics", listPrice: 1000 },
];
