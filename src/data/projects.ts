// Projects shown on the site. Status is deliberately strict:
//   Completed   – built and working, with evidence (code, report or results)
//   In progress – real, ongoing work
//   Prototype   – working early version, not finished
//   Concept     – designed but NOT built yet; the page says so
//
// To add screenshots, put files in public/projects/<slug>/ and list them in `gallery`.

export type Status = "Completed" | "In progress" | "Prototype" | "Concept";
export type Category = "Full-stack" | "Embedded" | "Curriculum" | "AI & ML" | "Backend" | "Data";

export type Diagram =
  | "nutrinest"
  | "smart-classroom"
  | "cte-alignment"
  | "noor-foods"
  | "taleem-ai"
  | "rescue-mesh"
  | "rag"
  | "annotation"
  | "analytics";

export type Section = { heading: string; body?: string; points?: string[] };

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  status: Status;
  category: Category;
  context?: string;
  /** What I did on the project, in my own words. */
  role?: string;
  year?: string;
  featured?: boolean;
  /** Hue for the card glow, as a CSS colour. */
  accent: string;
  tech: string[];
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  sections?: Section[];
  diagram?: Diagram;
  repo?: string;
  links?: { label: string; href: string }[];
  gallery?: { src: string; alt: string }[];
  /** A real photo or screenshot used as the card image instead of the generated art. */
  cover?: string;
  /** Shown on the case study: what is still missing from this page. */
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "nutrinest",
    title: "NutriNest",
    tagline: "A full-stack e-commerce store for dry fruits and nuts, delivered across Pakistan.",
    status: "Completed",
    category: "Full-stack",
    year: "2026",
    featured: true,
    accent: "#E8A25E",
    tech: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "TanStack Query", "Zod", "Recharts", "FastAPI", "SQLAlchemy 2", "Pydantic 2", "Alembic", "PostgreSQL", "Docker", "pytest", "Vitest", "Playwright"],
    summary:
      "A customer storefront and an admin dashboard on one FastAPI + PostgreSQL backend: browse, filter, pick a package size, check out with Cash on Delivery, and manage orders, stock, customers and coupons.",
    problem:
      "A small food business needs more than a product page: package sizes with their own price and stock, a cart that works before and after sign-in, orders that can't oversell the last pack, and a back office to run the shop.",
    solution:
      "A React storefront and admin dashboard that talk to a layered FastAPI service. The server is the single source of truth for prices and stock: the browser sends only delivery details, and the API prices the cart, locks stock rows and saves the order in one transaction.",
    highlights: [
      "Customer storefront: browse, filter, choose package sizes, cart, checkout, account and order history",
      "Admin dashboard: live sales figures, orders, products, inventory, customers and coupons",
      "Money as NUMERIC(10,2) / Decimal end to end, never float",
      "Order items snapshot the price at purchase, so old receipts never change",
      "Every stock change writes an inventory movement, so stock can always be explained",
      "Argon2 password hashing and signed JWT sessions",
      "Tests at every level: pytest, Vitest + Testing Library, Playwright and Bruno",
    ],
    sections: [
      {
        heading: "Backend layers",
        points: [
          "Routes read the request, check who is calling and return JSON. No business rules live here.",
          "Schemas (Pydantic) define what a request may contain and what a response will contain.",
          "Services hold the rules: pricing a cart, placing an order, order status changes, coupons, dashboard maths.",
          "Models (SQLAlchemy) map 13 tables, from products and variants to inventory movements and reviews.",
        ],
      },
      {
        heading: "The cart, for guests and customers",
        body:
          "Guests keep only {variant, quantity} pairs in the browser and ask the API to price them, so even guests see server prices. Signed-in customers' carts live in the database, and on sign-in the guest cart is merged into the account.",
      },
      {
        heading: "Honest by design",
        body:
          "This is a demo store: products, prices and orders in the seed data are sample data. Cash on Delivery is the only working payment method; the online option is a labelled placeholder that the API refuses until a real provider is configured.",
      },
    ],
    diagram: "nutrinest",
    repo: "https://github.com/sheheryar285/nutrinest",
    gallery: [
      { src: "projects/nutrinest/home.webp", alt: "Storefront home page with the hero banner and category navigation" },
      { src: "projects/nutrinest/product.webp", alt: "Product page: Mamra Almonds with package sizes 250 g, 500 g and 1 kg" },
      { src: "projects/nutrinest/shop.webp", alt: "Shop page with category filters and product grid" },
      { src: "projects/nutrinest/cart.webp", alt: "Cart with a server-priced order summary and free-delivery progress bar" },
      { src: "projects/nutrinest/admin-dashboard.webp", alt: "Admin dashboard: total sales, orders, customers, low-stock alert and 30-day revenue chart" },
      { src: "projects/nutrinest/admin-orders.webp", alt: "Admin orders table with status filters" },
      { src: "projects/nutrinest/admin-inventory.webp", alt: "Admin inventory screen with stock per package size" },
      { src: "projects/nutrinest/mobile-home.webp", alt: "Storefront on a phone" },
      { src: "projects/nutrinest/mobile-product.webp", alt: "Product page on a phone" },
    ],
    note: "Screenshots are from the app running locally with its seed data; products, prices, customers and orders are sample data.",
  },
  {
    slug: "smart-classroom",
    title: "Smart Classroom Energy Optimization",
    tagline: "A fully functional Arduino prototype that switches lights and fans by occupancy, daylight and temperature.",
    status: "Completed",
    category: "Embedded",
    context: "LearnOBots · Islamabad Model School for Girls G-8/4",
    role: "Builder: I designed and built the fully functional prototype",
    featured: true,
    accent: "#7BC4A4",
    tech: ["Arduino", "C++", "IR sensors", "LDR", "LM35 temperature sensor", "Relay module", "I2C LCD", "Buck converter"],
    summary:
      "I built a fully functional prototype: sensors count who is in the room, measure daylight and read the temperature, and the Arduino switches lights and fans through relays only when they are needed. Recorded energy use fell from about 9–11 kWh to 3–4.5 kWh per day.",
    problem:
      "In many schools, lights and fans stay on in empty classrooms and in bright daylight. Manual switching depends on people remembering, which wastes electricity, raises bills and harms the environment.",
    solution:
      "A low-cost, three-layer embedded system. IR sensors at the door keep a live count of occupants, an LDR measures ambient light, and a temperature sensor decides whether the fan is needed. The Arduino combines all three and drives a relay module; an LCD shows the count and system status.",
    highlights: [
      "Entry and exit IR sensors keep a real-time occupant count that never goes below zero",
      "Lights turn on only when the room is occupied and dark",
      "Fan runs only when the room is occupied and warm",
      "Empty room: every appliance off",
      "Battery powered, with a buck converter for a stable supply",
      "Average energy reduction of about 58.6% in the recorded data",
    ],
    sections: [
      {
        heading: "Algorithm",
        points: [
          "Initialise sensors and the LCD; set the student count to zero.",
          "Entry sensor triggered → count + 1. Exit sensor triggered → count − 1, never below zero.",
          "Read the LDR and the temperature sensor.",
          "If count > 0: lights follow the light level, the fan follows the temperature.",
          "If count = 0: turn everything off.",
          "Show the count and status on the LCD, then repeat.",
        ],
      },
      {
        heading: "Wiring",
        points: [
          "IR sensor (entry, outside the door) → D2; IR sensor (exit, inside) → D3",
          "LDR with a 10 kΩ divider → A0; LM35 temperature sensor → A1",
          "2-channel relay module: lights → D7, fan → D8 (active LOW)",
          "16×2 LCD over I2C → SDA (A4) and SCL (A5), address 0x27",
          "Battery → buck converter → 5 V for the Arduino, sensors and relay coils",
        ],
      },
      {
        heading: "Limitations",
        points: [
          "IR counting can miss when several students pass the door at once.",
          "LDR readings depend on where the sensor is placed.",
          "A fixed temperature threshold isn't always the most comfortable choice.",
          "No remote monitoring or control yet.",
        ],
      },
      {
        heading: "Next steps",
        points: [
          "IoT connectivity for remote monitoring and control from a phone",
          "Cloud logging to track energy patterns over time",
          "Predictive control with machine learning",
          "Motion sensors for better occupancy detection, and solar power",
        ],
      },
    ],
    diagram: "smart-classroom",
    cover: "projects/smart-classroom/prototype.webp",
    gallery: [
      {
        src: "projects/smart-classroom/prototype.webp",
        alt: "The working prototype on display: a scale-model classroom with desks and figures, wired to an Arduino board and a battery",
      },
    ],
    note: "The firmware shown here is a reference implementation in C++, written from the algorithm in the project report; pins, sensor models and thresholds are documented assumptions.",
  },
  {
    slug: "cte-alignment",
    title: "CTE Curriculum Alignment",
    tagline: "Mapping the YTI technology curriculum to Colorado Career & Technical Education standards.",
    status: "In progress",
    category: "Curriculum",
    context: "ZICT / CAICC",
    year: "2025–",
    featured: true,
    accent: "#9CB6F0",
    tech: ["Curriculum mapping", "Competency alignment", "Evidence architecture", "Pathway design"],
    summary:
      "Aligning a technology curriculum with Colorado CTE standards so every unit can show which competencies it builds and what evidence proves a learner has met them.",
    problem:
      "A curriculum can be strong and still be hard to adopt if schools can't see how it meets the standards they are accountable to. Matching each lesson to each standard by hand is slow and easy to get inconsistent.",
    solution:
      "A structured alignment: curriculum units are broken into learning objectives, each objective is mapped to the competencies and standards it addresses, and each mapping names the evidence (project, artifact or assessment) that demonstrates it. The result also shows how units build into an educational pathway.",
    highlights: [
      "Curriculum mapping from unit to learning objective",
      "Competency alignment against Colorado CTE standards",
      "Evidence architecture: what a learner produces to show each competency",
      "Educational pathway development across the program",
    ],
    diagram: "cte-alignment",
    note: "Client work. Details are summarised here; standard codes and documents aren't published.",
  },
  {
    slug: "yti-curriculum",
    title: "YTI Grades 9–12 Curriculum",
    tagline: "A four-year technology curriculum for high-school students.",
    status: "In progress",
    category: "Curriculum",
    context: "ZICT",
    year: "2025–",
    featured: true,
    accent: "#C9A7F2",
    tech: ["Curriculum design", "Learning objectives", "Technology pathways", "Instructional manuals"],
    summary:
      "A high-school technology curriculum designed across Grades 9 to 12, with learning objectives for each level and pathways into technology fields.",
    problem:
      "High-school technology learning often arrives as disconnected courses. Students need a progression where each year builds on the last and leads somewhere: further study, a credential or a career.",
    solution:
      "A curriculum designed as one four-year progression: grade-level outcomes, learning objectives for each unit, and technology pathways that connect classroom work to real-world skills. It is built to align with CTE standards (see the CTE Curriculum Alignment project).",
    highlights: [
      "Designed as one progression from Grade 9 to Grade 12",
      "Learning objectives for each grade level",
      "Technology pathways that connect learning to careers",
      "Built to align with Colorado CTE standards",
    ],
    note: "Client work. The grade-by-grade breakdown will be added from the curriculum documents.",
  },
  {
    slug: "noor-foods-api",
    title: "Noor Foods API",
    tagline: "A grocery backend on Postgres with 20,000 customers and 200,000 orders.",
    status: "Completed",
    category: "Backend",
    context: "Forward Deployed Engineer Training Program",
    year: "2026",
    accent: "#6FB7D6",
    tech: ["Python", "FastAPI", "SQLModel", "PostgreSQL", "Alembic", "pytest", "Docker"],
    summary:
      "Products, orders and stock for a made-up grocery shop, on a real database: filtering and paging, low-stock reports, and orders that can't oversell.",
    problem:
      "An in-memory API forgets everything on restart and can't handle two customers buying the last item at the same time.",
    solution:
      "A FastAPI service on PostgreSQL with Alembic migrations. Each order runs in one transaction with row locks, and list queries avoid the N+1 problem.",
    highlights: [
      "One transaction per order: any failed line rolls the whole order back",
      "Row locking (SELECT … FOR UPDATE) so two customers can't buy the last item",
      "selectinload to fetch related rows in one query instead of N",
      "Two kinds of 409: a specific 'Only 40 left' message, and IntegrityError as the safety net",
      "Tests run against the real database and undo every change they make",
    ],
    diagram: "noor-foods",
    repo: "https://github.com/sheheryar285/fde-learning-journey/tree/main/week-04/projects/noor-foods-api",
  },
  {
    slug: "standards-align",
    title: "standards-align",
    tagline: "Suggests which curriculum standards a learning objective covers.",
    status: "Prototype",
    category: "AI & ML",
    accent: "#E8C25E",
    tech: ["Python", "TF-IDF", "pytest"],
    summary:
      "Reviewers usually match learning objectives to standards by hand. This prototype ranks the most likely standards for an objective so a reviewer starts from a shortlist.",
    problem: "Hand-matching hundreds of objectives against long standards documents is slow and inconsistent.",
    solution:
      "Text similarity (TF-IDF) between an objective and every standard produces a ranked list. A person still makes the final call.",
    highlights: ["Ranked standard suggestions per objective", "Tested with pytest", "Built with AI assistance"],
    note: "Code not published yet.",
  },
  {
    slug: "expression-classification",
    title: "Facial Expression Classification",
    tagline: "A CNN that sorts 48×48 face images into seven expressions.",
    status: "Completed",
    category: "AI & ML",
    year: "2023",
    accent: "#E58BA0",
    tech: ["Python", "TensorFlow", "Keras", "CNN"],
    summary:
      "A convolutional neural network trained to recognise seven facial expressions, a task that is hard to write as fixed rules.",
    problem: "Expressions vary with lighting, pose and person; hand-written rules can't capture them.",
    solution:
      "A CNN learns the visual features itself from labelled 48×48 greyscale images, with data augmentation on the training set and dropout to limit overfitting.",
    highlights: [
      "Four convolution blocks: 32, 64, 128 and 256 filters, with max pooling and dropout",
      "Dense layer of 1,024 units, then a 7-way softmax",
      "Augmented training images with Keras ImageDataGenerator",
      "Adam optimiser, categorical cross-entropy, trained for 100 epochs",
      "Training and validation loss and accuracy curves plotted per epoch",
    ],
    repo: "https://github.com/sheheryar285/Expression_classification_using_CNN",
  },
  {
    slug: "topical-chatbot",
    title: "Topical Chatbot (GPT-2)",
    tagline: "Fine-tuning GPT-2 on a conversational dataset to answer within one topic.",
    status: "Completed",
    category: "AI & ML",
    year: "2023",
    accent: "#8FD3C8",
    tech: ["Python", "PyTorch", "Transformers", "GPT-2", "TensorBoard"],
    summary:
      "A chatbot built by fine-tuning OpenAI's GPT-2 language model on a conversational dataset, so its replies stay on one topic.",
    problem: "A general language model drifts off topic; a focused assistant needs to answer in the style and scope of its own conversations.",
    solution:
      "Clean the conversations, split them 70/15/15 into training, validation and test sets, fine-tune GPT-2 as a causal language model, and generate replies from a prompt.",
    highlights: [
      "Text cleaning: lower-casing, removing symbols, normalising whitespace",
      "70 / 15 / 15 train, validation and test split with a fixed seed",
      "Fine-tuning with AdamW and a linear learning-rate schedule",
      "Training loss logged to TensorBoard",
      "Response generation from user input",
    ],
    repo: "https://github.com/sheheryar285/NLP_PROJECT",
  },
  {
    slug: "fuzzy-medical-imaging",
    title: "Medical Image Enhancement with Fuzzy Sets",
    tagline: "Using intuitionistic fuzzy sets to enhance medical images.",
    status: "Completed",
    category: "AI & ML",
    context: "Capstone project",
    accent: "#E58BA0",
    tech: ["Python", "OpenCV", "NumPy", "scikit-image", "scikit-fuzzy"],
    summary:
      "A capstone project that represents medical images as intuitionistic fuzzy images (membership, non-membership and hesitancy for each pixel) to bring out detail.",
    problem: "Medical images are often low-contrast and uncertain at the edges of structures, which makes them hard to read.",
    solution:
      "Convert each image into membership and non-membership values per pixel, compute hesitancy and intuitionistic fuzzy entropy, and use them to enhance and colour-map the image by membership level.",
    highlights: [
      "Membership and non-membership per pixel and colour channel",
      "Hesitancy as a measure of uncertainty",
      "Intuitionistic fuzzy entropy per pixel",
      "Colour mapping by membership level",
    ],
    note: "The code is in a private repository.",
  },
  // ---------- Concepts: designed, not built ----------
  {
    slug: "taleem-ai",
    title: "TaleemAI",
    tagline: "An AI learning assistant that answers questions and diagnoses misconceptions.",
    status: "Concept",
    category: "AI & ML",
    accent: "#8FD3C8",
    tech: ["LLM", "RAG", "FastAPI", "React"],
    summary:
      "A personalised learning assistant: it answers students' questions from course material and, when an answer is wrong, gives feedback aimed at the misconception behind it.",
    problem:
      "In large classes a teacher can't see why each student gets an answer wrong. 'Wrong, try again' fixes nothing when the student holds a misconception.",
    solution:
      "Proposed: ground answers in the course material with retrieval, keep a simple learner profile, and map common wrong answers to known misconceptions so feedback targets the cause.",
    highlights: ["Personalised learning path", "Question answering grounded in course material", "Misconception-based feedback"],
    diagram: "taleem-ai",
  },
  {
    slug: "rescue-mesh",
    title: "RescueMesh",
    tagline: "Disaster intelligence for emergency response in mountain regions.",
    status: "Concept",
    category: "AI & ML",
    accent: "#E87D5E",
    tech: ["Geospatial data", "NLP", "Mesh networking", "Dashboards"],
    summary:
      "A disaster-intelligence platform for regions like Gilgit-Baltistan, where floods, landslides and glacial lake outbursts can cut roads and networks.",
    problem:
      "In mountain valleys, connectivity drops exactly when it is needed most, and responders struggle to know where help and supplies are needed.",
    solution:
      "Proposed: collect reports over whatever link is available, classify and geolocate them with NLP, and show responders a shared picture of needs and resources so they can coordinate.",
    highlights: ["Incident reports from the field", "AI triage and classification", "Resource coordination map"],
    diagram: "rescue-mesh",
  },
  {
    slug: "doc-intelligence-rag",
    title: "Document Intelligence (RAG)",
    tagline: "Chat with documents using embeddings and retrieval-augmented generation.",
    status: "Concept",
    category: "AI & ML",
    accent: "#B8A6F0",
    tech: ["LLM", "Embeddings", "Vector search", "Python"],
    summary:
      "A conversational assistant that answers questions from a set of documents and cites the passages it used.",
    problem: "LLMs answer confidently from memory; for real documents, answers must be grounded and checkable.",
    solution:
      "Proposed: chunk and embed documents, retrieve the most relevant passages for each question, and have the model answer only from them with citations.",
    highlights: ["Document ingestion and chunking", "Embedding search", "Answers with citations"],
    diagram: "rag",
  },
  {
    slug: "annotation-cv",
    title: "Data Annotation & Computer Vision",
    tagline: "An end-to-end labelling workflow with CVAT and Roboflow.",
    status: "Concept",
    category: "Data",
    accent: "#7FB0E8",
    tech: ["CVAT", "Roboflow", "Object detection", "Python"],
    summary:
      "A documented pipeline from raw images to a trained detector: labelling guidelines, annotation, quality control, augmentation and evaluation.",
    problem: "A model is only as good as its labels; inconsistent annotation quietly ruins accuracy.",
    solution:
      "Proposed: write labelling guidelines, annotate in CVAT, review a sample for agreement, export to Roboflow for versioning and augmentation, then train and evaluate a detector.",
    highlights: ["Labelling guidelines", "Annotation and review in CVAT", "Dataset versioning in Roboflow"],
    diagram: "annotation",
  },
  {
    slug: "analytics-dashboard",
    title: "End-to-end Data Analytics",
    tagline: "From raw data to cleaned dataset, analysis and a dashboard.",
    status: "Concept",
    category: "Data",
    accent: "#E8C25E",
    tech: ["Python", "pandas", "SQL", "Dashboards"],
    summary: "A complete analysis on a public dataset, ending in a dashboard and a short written set of findings.",
    problem: "Analyses often stop at charts; decision-makers need clear questions, honest findings and limits.",
    solution: "Proposed: frame questions, clean and model the data, analyse it, and publish a dashboard with the findings.",
    highlights: ["Question framing", "Cleaning and analysis", "Dashboard and findings"],
    diagram: "analytics",
  },
];

export const statusOrder: Status[] = ["Completed", "In progress", "Prototype", "Concept"];

export const statusStyle: Record<Status, { dot: string; label: string }> = {
  Completed: { dot: "#6CCB8F", label: "Completed" },
  "In progress": { dot: "#9CB6F0", label: "In progress" },
  Prototype: { dot: "#E8C25E", label: "Prototype" },
  Concept: { dot: "#A9A3B8", label: "Concept · not built yet" },
};

export const projectBySlug = (slug?: string) => projects.find((p) => p.slug === slug);
