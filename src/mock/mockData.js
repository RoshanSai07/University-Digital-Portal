// ─────────────────────────────────────────────────────────────────────────────
// P.A.I.N. UNIVERSITY — Mock Data
// Progressive Academy for Innovation
// ─────────────────────────────────────────────────────────────────────────────

// ── Departments ──────────────────────────────────────────────────────────────
export const DEPARTMENTS = [
  { id: "CS", name: "Computer Science" },
  { id: "EE", name: "Electrical Engineering" },
  { id: "MATH", name: "Mathematics" },
  { id: "BUS", name: "Business Administration" },
  { id: "ME", name: "Mechanical Engineering" },
];

// ── Faculty / Teachers ────────────────────────────────────────────────────────
export const TEACHERS = [
  {
    id: "FAC101",
    name: "Dr. Ethan Walker",
    dept: "CS",
    designation: "Professor",
    specialisation: "Artificial Intelligence & Distributed Systems",
    email: "ethan.walker@pain.edu",
    phone: "+1 415 555 0198",
    gender: "Male",
    dob: "1976-03-14",
    address: "Faculty Housing, West Campus, Palo Alto, CA",
  },
  {
    id: "FAC102",
    name: "Dr. Olivia Bennett",
    dept: "CS",
    designation: "Associate Professor",
    specialisation: "Data Systems & Cloud Computing",
    email: "olivia.bennett@pain.edu",
    phone: "+1 415 555 0211",
    gender: "Female",
    dob: "1984-09-08",
    address: "Stanford Heights, Palo Alto, CA",
  },
];

// ── Courses (University Course Catalogue) ────────────────────────────────────
export const COURSES = [
  {
    id: "CS101",
    name: "Introduction to Programming",
    dept: "CS",
    credits: 4,
    slots: "MWF 10:00–11:00",
    type: "Lecture",
    faculty: "FAC101",
  },
  {
    id: "CS204",
    name: "Artificial Intelligence",
    dept: "CS",
    credits: 4,
    slots: "Tue 14:00–16:00",
    type: "Lecture",
    faculty: "FAC101",
  },
  {
    id: "CS202",
    name: "Database Systems",
    dept: "CS",
    credits: 4,
    slots: "MWF 09:00–10:00",
    type: "Lecture",
    faculty: "FAC102",
  },
  {
    id: "CS303",
    name: "Operating Systems",
    dept: "CS",
    credits: 4,
    slots: "Tue/Thu 11:00–12:30",
    type: "Lecture",
    faculty: "FAC101",
  },
  {
    id: "MATH201",
    name: "Probability & Statistics",
    dept: "MATH",
    credits: 3,
    slots: "MWF 12:00–13:00",
    type: "Lecture",
    faculty: "FAC102",
  },
];

export const COURSE_MATERIALS = {
  CS202: [
    {
      title: "Database System Concepts - Silberschatz (Textbook)",
      type: "Textbook",
      uploadedOn: "2026-02-01",
    },
    {
      title: "ER Model & Relational Algebra Notes",
      type: "Lecture Notes",
      uploadedOn: "2026-02-10",
    },
    {
      title: "SQL Practice Sheet - Assignment 1",
      type: "Assignment",
      uploadedOn: "2026-02-18",
    },
    {
      title: "Normalization & Functional Dependencies Slides",
      type: "PPT",
      uploadedOn: "2026-03-01",
    },
    {
      title: "DBMS Lab Manual",
      type: "Lab Manual",
      uploadedOn: "2026-02-05",
    },
    {
      title: "Previous Year Questions (2019–2023)",
      type: "PYQ",
      uploadedOn: "2026-03-12",
    },
  ],

  CS303: [
    {
      title: "Operating System Concepts - Galvin (Textbook)",
      type: "Textbook",
      uploadedOn: "2026-02-01",
    },
    {
      title: "Process Scheduling & CPU Algorithms Notes",
      type: "Lecture Notes",
      uploadedOn: "2026-02-12",
    },
    {
      title: "Deadlock & Synchronization Slides",
      type: "PPT",
      uploadedOn: "2026-02-20",
    },
    {
      title: "OS Lab Manual & Experiments",
      type: "Lab Manual",
      uploadedOn: "2026-02-08",
    },
    {
      title: "Assignment 2 - Threading & Concurrency",
      type: "Assignment",
      uploadedOn: "2026-03-05",
    },
    {
      title: "Previous Year Questions (OS)",
      type: "PYQ",
      uploadedOn: "2026-03-15",
    },
  ],

  MATH201: [
    {
      title: "Probability & Statistics - Lecture Notes",
      type: "Lecture Notes",
      uploadedOn: "2026-02-05",
    },
    {
      title: "Discrete Probability Distributions Slides",
      type: "PPT",
      uploadedOn: "2026-02-18",
    },
    {
      title: "Problem Sheet 1 - Probability Basics",
      type: "Assignment",
      uploadedOn: "2026-02-22",
    },
    {
      title: "Reference Book - Sheldon Ross",
      type: "Textbook",
      uploadedOn: "2026-02-01",
    },
    {
      title: "Previous Year Questions (Statistics)",
      type: "PYQ",
      uploadedOn: "2026-03-10",
    },
  ],

  CS204: [
    {
      title: "Artificial Intelligence - Russell & Norvig (Textbook)",
      type: "Textbook",
      uploadedOn: "2026-02-01",
    },
    {
      title: "Search Algorithms (BFS, DFS, A*) Notes",
      type: "Lecture Notes",
      uploadedOn: "2026-02-14",
    },
    {
      title: "Machine Learning Basics Slides",
      type: "PPT",
      uploadedOn: "2026-02-25",
    },
    {
      title: "AI Lab Manual",
      type: "Lab Manual",
      uploadedOn: "2026-02-10",
    },
    {
      title: "Mini Project Guidelines - AI Systems",
      type: "Project",
      uploadedOn: "2026-03-08",
    },
    {
      title: "Previous Year Questions (AI)",
      type: "PYQ",
      uploadedOn: "2026-03-18",
    },
  ],
};

export const ASSESSMENTS = [
  // ───────────────
  // ASSIGNMENTS (4)
  // ───────────────
  {
    id: "A1",
    courseId: "CS202",
    type: "Assignment",
    title: "SQL Query Optimization Assignment",
    description:
      "Design optimized SQL queries for large-scale datasets. Include indexing strategies and performance comparison.",
    dueDate: "2026-04-10",
    date: "2026-04-02",
    maxMarks: 20,
    attachments: [
      { name: "Problem Statement.pdf" },
      { name: "Sample Dataset.csv" },
    ],
  },
  {
    id: "A2",
    courseId: "CS303",
    type: "Assignment",
    title: "Deadlock Analysis Report",
    description:
      "Analyze different deadlock scenarios and propose prevention and avoidance techniques using case studies.",
    dueDate: "2026-04-12",
    date: "2026-04-07",
    maxMarks: 15,
    attachments: [{ name: "Case Study.pdf" }, { name: "Reference Notes.pdf" }],
  },
  {
    id: "A3",
    courseId: "MATH201",
    type: "Assignment",
    title: "Probability Distribution Problem Set",
    description:
      "Solve problems related to discrete and continuous probability distributions with proper derivations.",
    dueDate: "2026-04-14",
    date: "2026-03-28",
    maxMarks: 10,
    attachments: [{ name: "Question Sheet.pdf" }],
  },
  {
    id: "A4",
    courseId: "CS204",
    type: "Assignment",
    title: "AI Search Strategy Implementation",
    description:
      "Implement BFS, DFS, and A* search algorithms and compare their efficiency on different problem sets.",
    dueDate: "2026-04-16",
    date: "2026-03-30",
    maxMarks: 25,
    attachments: [{ name: "Starter Code.zip" }, { name: "Instructions.pdf" }],
  },

  // ───────────────
  // QUIZZES (3)
  // ───────────────
  {
    id: "Q1",
    courseId: "CS204",
    type: "Quiz",
    title: "Search Algorithms Quiz",
    description:
      "Covers BFS, DFS, A* algorithm, and heuristic evaluation techniques.",
    date: "2026-04-08",
    maxMarks: 10,
  },
  {
    id: "Q2",
    courseId: "CS202",
    type: "Quiz",
    title: "SQL & Normalization Quiz",
    description:
      "Focus on SQL queries, normalization forms, and relational schema design.",
    date: "2026-04-11",
    maxMarks: 10,
  },
  {
    id: "Q3",
    courseId: "MATH201",
    type: "Quiz",
    title: "Probability Concepts Quiz",
    description:
      "Test on probability axioms, conditional probability, and Bayes' theorem.",
    date: "2026-04-13",
    maxMarks: 10,
  },
];

// ── Student Registered Courses (Current Semester) ─────────────────────────────
export const STUDENT_REGISTERED_COURSES = [
  {
    courseId: "CS202",
    grade: null,
    attendance: 88,
    marks: { midterm: 42, project: 18, quiz: 12, final: null },
  },
  {
    courseId: "CS303",
    grade: null,
    attendance: 91,
    marks: { midterm: 40, project: 20, quiz: 14, final: null },
  },
  {
    courseId: "MATH201",
    grade: null,
    attendance: 85,
    marks: { midterm: 35, project: null, quiz: 10, final: null },
  },
  {
    courseId: "CS204",
    grade: null,
    attendance: 93,
    marks: { midterm: 45, project: 22, quiz: 15, final: null },
  },
];

export const MARKS_SUMMARY = [
  {
    courseId: "CS202",
    midterm: 42,
    assignment: 18,
    quiz: 12,
    max: 100,
  },
  {
    courseId: "CS303",
    midterm: 40,
    assignment: 20,
    quiz: 14,
    max: 100,
  },
  {
    courseId: "MATH201",
    midterm: 35,
    assignment: 0,
    quiz: 10,
    max: 100,
  },
  {
    courseId: "CS204",
    midterm: 45,
    assignment: 22,
    quiz: 15,
    max: 100,
  },
];

export const PYQS = {
  CS202: [
    { year: "2024", title: "End Semester Examination", type: "PDF" },
    { year: "2023", title: "Mid Semester Examination", type: "PDF" },
  ],
  CS303: [
    { year: "2024", title: "Operating Systems Final Paper", type: "PDF" },
  ],
  MATH201: [
    { year: "2023", title: "Probability & Statistics Paper", type: "PDF" },
  ],
  CS204: [{ year: "2024", title: "Artificial Intelligence Exam", type: "PDF" }],
};

// ── Majestic Timetable Structure ──────────────────────────────────────────────
export const WEEKLY_TIMETABLE = {
  Monday: [
    // LAB (split into 2)
    {
      id: "CS202",
      name: "Database Systems",
      slot: "L1",
      time: "10:00 - 11:00",
      room: "DB Lab 1",
      type: "Lab",
    },
    {
      id: "CS202",
      name: "Database Systems",
      slot: "L1",
      time: "11:00 - 12:00",
      room: "DB Lab 1",
      type: "Lab",
    },
    {
      id: "CS202",
      name: "Database Systems",
      slot: "C1",
      time: "14:00 - 15:00",
      room: "Block A-301",
      type: "Lecture",
    },
    {
      id: "MATH201",
      name: "Probability & Statistics",
      slot: "G1",
      time: "15:00 - 16:00",
      room: "LH-102",
      type: "Lecture",
    },
  ],

  Tuesday: [
    {
      id: "CS303",
      name: "Operating Systems",
      slot: "D1",
      time: "10:00 - 11:00",
      room: "Block B-204",
      type: "Lecture",
    },
    {
      id: "CS204",
      name: "Artificial Intelligence",
      slot: "E1",
      time: "11:00 - 12:00",
      room: "Block C-110",
      type: "Lecture",
    },

    // LAB
    {
      id: "CS303",
      name: "Operating Systems",
      slot: "L2",
      time: "14:00 - 15:00",
      room: "OS Lab",
      type: "Lab",
    },
    {
      id: "CS303",
      name: "Operating Systems",
      slot: "L2",
      time: "15:00 - 16:00",
      room: "OS Lab",
      type: "Lab",
    },
  ],

  Wednesday: [
    {
      id: "CS202",
      name: "Database Systems",
      slot: "C1",
      time: "08:00 - 09:00",
      room: "Block A-301",
      type: "Lecture",
    },

    // LAB
    {
      id: "CS204",
      name: "Artificial Intelligence",
      slot: "L3",
      time: "16:00 - 17:00",
      room: "AI Lab",
      type: "Lab",
    },
    {
      id: "CS204",
      name: "Artificial Intelligence",
      slot: "L3",
      time: "17:00 - 18:00",
      room: "AI Lab",
      type: "Lab",
    },
  ],

  Thursday: [
    {
      id: "CS303",
      name: "Operating Systems",
      slot: "D1",
      time: "09:00 - 10:00",
      room: "Block B-204",
      type: "Lecture",
    },
    {
      id: "MATH201",
      name: "Probability & Statistics",
      slot: "G1",
      time: "11:00 - 12:00",
      room: "LH-102",
      type: "Lecture",
    },
    {
      id: "CS202",
      name: "Database Systems",
      slot: "C1",
      time: "14:00 - 15:00",
      room: "Block A-301",
      type: "Lecture",
    },
  ],

  Friday: [
    {
      id: "CS204",
      name: "Artificial Intelligence",
      slot: "E1",
      time: "09:00 - 10:00",
      room: "Block C-110",
      type: "Lecture",
    },
    {
      id: "CS303",
      name: "Operating Systems",
      slot: "D1",
      time: "12:00 - 13:00",
      room: "Block B-204",
      type: "Lecture",
    },
    {
      id: "MATH201",
      name: "Probability & Statistics",
      slot: "G1",
      time: "14:00 - 15:00",
      room: "LH-102",
      type: "Lecture",
    },

    // LAB
    {
      id: "MATH201",
      name: "Probability & Statistics",
      slot: "L4",
      time: "15:00 - 16:00",
      room: "DB Lab 1",
      type: "Lab",
    },
    {
      id: "MATH201",
      name: "Probability & Statistics",
      slot: "L4",
      time: "16:00 - 17:00",
      room: "DB Lab 1",
      type: "Lab",
    },
  ],
};

// ── Academic History (Past Semesters) ────────────────────────────────────────
export const ACADEMIC_HISTORY = [
  {
    semester: 1,
    sgpa: 9.32,
    courses: [
      {
        id: "MAT1001",
        name: "Engineering Mathematics I",
        credits: 4,
        grade: "S",
      },
      { id: "PHY1001", name: "Engineering Physics", credits: 3, grade: "A" },
      {
        id: "CSE1001",
        name: "Introduction to Programming",
        credits: 4,
        grade: "A",
      },
      {
        id: "ENG1001",
        name: "Technical Communication",
        credits: 2,
        grade: "S",
      },
      {
        id: "ME1001",
        name: "Basic Mechanical Engineering",
        credits: 3,
        grade: "A",
      },
    ],
  },
  {
    semester: 2,
    sgpa: 9.18,
    courses: [
      {
        id: "MAT1002",
        name: "Engineering Mathematics II",
        credits: 4,
        grade: "A",
      },
      { id: "CSE1002", name: "Data Structures", credits: 4, grade: "S" },
      { id: "ECE1001", name: "Digital Logic Design", credits: 3, grade: "A" },
      { id: "PHY1002", name: "Applied Physics Lab", credits: 2, grade: "S" },
      {
        id: "HUM1001",
        name: "Economics for Engineers",
        credits: 3,
        grade: "A",
      },
    ],
  },
  {
    semester: 3,
    sgpa: 9.45,
    courses: [
      { id: "CS202", name: "Database Systems", credits: 4, grade: "S" },
      { id: "CS303", name: "Operating Systems", credits: 4, grade: "A" },
      { id: "CS204", name: "Artificial Intelligence", credits: 4, grade: "S" },
      {
        id: "MATH201",
        name: "Probability & Statistics",
        credits: 3,
        grade: "A",
      },
      { id: "HS101", name: "Ethics & Human Values", credits: 2, grade: "S" },
    ],
  },
];

// ── Financial Records ─────────────────────────────────────────────────────────
export const FINANCIAL_RECORDS = {
  balance: 2450.0,

  transactions: [
    {
      id: "TXN1001",
      date: "2026-04-03",
      desc: "Campus Canteen — Lunch",
      amount: -120,
      type: "Debit",
    },
    {
      id: "TXN1002",
      date: "2026-04-01",
      desc: "UPI Top-up — Google Pay",
      amount: 1000,
      type: "Credit",
    },
    {
      id: "TXN1003",
      date: "2026-03-29",
      desc: "Hostel Mess Fee Deduction",
      amount: -2500,
      type: "Debit",
    },
  ],

  dues: [
    {
      id: "INV2026A",
      title: "Semester 4 Tuition Fee",
      amount: 95000,
      deadline: "2026-06-10",
      status: "Pending",
    },
    {
      id: "INV2026B",
      title: "Hostel & Mess Fee",
      amount: 42000,
      deadline: "2026-05-20",
      status: "Pending",
    },
    {
      id: "INV2026C",
      title: "Exam Registration Fee",
      amount: 3500,
      deadline: "2026-05-05",
      status: "Pending",
    },
  ],
};

export const FEE_PAYMENT_HISTORY = [
  {
    id: "FEE-2025-001",
    date: "2025-12-16",
    title: "Semester 3 Tuition Fee",
    amount: 75000,
    status: "Completed",
    method: "Net Banking",
  },
  {
    id: "FEE-2025-002",
    date: "2025-12-22",
    title: "Hostel and Mess Fee",
    amount: 39000,
    status: "Completed",
    method: "UPI",
  },
  {
    id: "FEE-2026-001",
    date: "2026-01-05",
    title: "Exam Registration Fee",
    amount: 3000,
    status: "Completed",
    method: "Wallet",
  },
];

export const PAYMENT_INTIMATIONS = [
  {
    id: "NTC-1001",
    title: "Semester 4 Enrollment Dues",
    date: "2026-04-01",
    type: "Urgent",
    info: "Tuition fee for Semester 4 is now available. Regular deadline is June 15.",
  },
  {
    id: "NTC-1002",
    title: "Laboratory Breakage Fine",
    date: "2026-03-20",
    type: "Notice",
    info: "A fine of 120 has been intimated for equipment breakage in CSE2001L on 18 Mar.",
  },
  {
    id: "NTC-1003",
    title: "Exam Registration Window",
    date: "2026-03-10",
    type: "Informational",
    info: "Summer cycle exam registrations start on May 1. Ensure all prior dues are cleared.",
  },
];

export const PAYMENT_RECEIPTS = [
  {
    id: "REC-2025-001",
    date: "2025-12-16",
    amount: 75000,
    type: "Tuition Fee",
    method: "Net Banking",
    reference: "BANK-872145",
  },
  {
    id: "REC-2025-002",
    date: "2025-12-22",
    amount: 39000,
    type: "Hostel and Mess Fee",
    method: "UPI",
    reference: "UPI-282611",
  },
  {
    id: "REC-2026-001",
    date: "2026-01-05",
    amount: 3000,
    type: "Exam Fee",
    method: "Wallet",
    reference: "WAL-10032",
  },
];

// ── Campus Services Data ──────────────────────────────────────────────────────
export const CLUBS = [
  {
    id: "CLUB-01",
    name: "Robotics & AI Society",
    members: 450,
    category: "Technical",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800",
  },
  {
    id: "CLUB-02",
    name: "Debating Union",
    members: 120,
    category: "Literary",
    image:
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=800",
  },
];

export const OUTINGS = [
  {
    id: "OUT-101",
    destination: "Pondicherry Campus Visit",
    date: "2026-04-20",
    status: "Approved",
    type: "Local",
  },
  {
    id: "OUT-102",
    destination: "City Industrial Visit",
    date: "2026-05-02",
    status: "Pending",
    type: "Academic",
  },
];

export const HOSTEL_DATA = {
  allocation: {
    block: "Main Wing",
    room: "D-402",
    floor: "4",
    occupancyType: "Double Sharing",
  },
  occupants: [
    {
      id: "2024BCE8001",
      name: "Emily Carter",
      role: "Primary Occupant",
      dept: "CSE",
    },
    {
      id: "2024BCE8048",
      name: "Aadhya Menon",
      role: "Room Member",
      dept: "CSE",
    },
  ],
  maintenance: [
    {
      id: "MNT-9001",
      title: "Air Conditioning Maintenance",
      requestedOn: "2026-04-02",
      status: "Pending",
      note: "Awaiting technician assignment.",
    },
    {
      id: "MNT-8992",
      title: "Periodic Sanitization",
      requestedOn: "2026-03-28",
      status: "Completed",
      note: "Completed successfully.",
    },
  ],
  messMenuByDay: {
    Monday: [
      {
        slot: "Breakfast",
        time: "07:30 - 09:00",
        items: "Idli, Sambhar, Peanut Chutney, Banana, Milk.",
      },
      {
        slot: "Lunch",
        time: "12:30 - 14:00",
        items: "Rajma Chawal, Beetroot Poriyal, Curd, Salad.",
      },
      {
        slot: "Dinner",
        time: "19:30 - 21:00",
        items: "Paneer Butter Masala, Phulka, Jeera Rice, Gulab Jamun.",
      },
    ],
    Tuesday: [
      {
        slot: "Breakfast",
        time: "07:30 - 09:00",
        items: "Poha, Boiled Egg, Coconut Water, Seasonal Fruit Bowl.",
      },
      {
        slot: "Lunch",
        time: "12:30 - 14:00",
        items: "Lemon Rice, Vegetable Kurma, Sprouts Salad, Buttermilk.",
      },
      {
        slot: "Dinner",
        time: "19:30 - 21:00",
        items: "Methi Malai Matar, Dal Fry, Tandoori Roti, Kheer.",
      },
    ],
    Wednesday: [
      {
        slot: "Breakfast",
        time: "07:30 - 09:00",
        items: "Masala Dosa, Tomato Chutney, Sambhar, Papaya.",
      },
      {
        slot: "Lunch",
        time: "12:30 - 14:00",
        items: "Veg Biryani, Mirchi ka Salan, Raita, Carrot Halwa.",
      },
      {
        slot: "Dinner",
        time: "19:30 - 21:00",
        items: "Chole, Bhature, Onion Salad, Rasmalai.",
      },
    ],
    Thursday: [
      {
        slot: "Breakfast",
        time: "07:30 - 09:00",
        items: "Upma, Medu Vada, Mint Chutney, Apple Slices.",
      },
      {
        slot: "Lunch",
        time: "12:30 - 14:00",
        items: "Sambar Rice, Aloo Roast, Cabbage Stir Fry, Curd Rice.",
      },
      {
        slot: "Dinner",
        time: "19:30 - 21:00",
        items: "Palak Paneer, Dal Tadka, Butter Naan, Fruit Custard.",
      },
    ],
    Friday: [
      {
        slot: "Breakfast",
        time: "07:30 - 09:00",
        items: "Aloo Paratha, Curd, Pickle, Mixed Fruit Juice.",
      },
      {
        slot: "Lunch",
        time: "12:30 - 14:00",
        items: "Tomato Rice, Veg Kofta Curry, Salad, Sweet Lassi.",
      },
      {
        slot: "Dinner",
        time: "19:30 - 21:00",
        items: "Veg Pulao, Kadai Paneer, Chapati, Ice Cream.",
      },
    ],
    Saturday: [
      {
        slot: "Breakfast",
        time: "07:30 - 09:00",
        items: "Pongal, Coconut Chutney, Sambhar, Watermelon.",
      },
      {
        slot: "Lunch",
        time: "12:30 - 14:00",
        items: "Curd Rice, Potato Fry, Dal, Kosambari Salad.",
      },
      {
        slot: "Dinner",
        time: "19:30 - 21:00",
        items: "Mushroom Masala, Jeera Rice, Phulka, Shahi Tukda.",
      },
    ],
    Sunday: [
      {
        slot: "Breakfast",
        time: "07:30 - 09:00",
        items: "Pancakes, Honey, Fruit Bowl, Scrambled Egg or Tofu.",
      },
      {
        slot: "Lunch",
        time: "12:30 - 14:00",
        items: "Special Veg/Chicken Biryani, Raita, Salad, Dessert.",
      },
      {
        slot: "Dinner",
        time: "19:30 - 21:00",
        items: "Pasta in White Sauce, Garlic Bread, Soup, Brownie.",
      },
    ],
  },
  warden: {
    name: "Dr. Meera Srinivasan",
    phone: "+91 90000 11223",
    email: "warden.hostel@pain.edu.in",
  },
};

export const CANTEEN_DATA = {
  serviceHours: [
    { label: "Morning Session", time: "07:30 - 11:30" },
    { label: "Afternoon Session", time: "13:00 - 16:30" },
    { label: "Evening Session", time: "18:00 - 22:00" },
  ],
  menu: [
    {
      id: "FD-1001",
      title: "Dal Tadka with Jeera Rice",
      price: 75,
      category: "South Indian",
      desc: "Yellow lentils tempered with spices, served with fragrant cumin rice.",
    },
    {
      id: "FD-1002",
      title: "Chole Bhature",
      price: 90,
      category: "North Indian",
      desc: "Classic spicy chickpea curry served with two fluffy bhaturas.",
    },
    {
      id: "FD-1003",
      title: "Crispy Masala Dosa",
      price: 55,
      category: "Traditional",
      desc: "Thin rice crepe filled with potato masala, served with sambhar.",
    },
    {
      id: "FD-1004",
      title: "Assorted Paratha Platter",
      price: 65,
      category: "Popular",
      desc: "Aloo, paneer or onion paratha served with curd and pickle.",
    },
    {
      id: "FD-1005",
      title: "Classic Cheese Burger",
      price: 110,
      category: "Fast Food",
      desc: "Grilled patty with cheese, greens and house sauce.",
    },
    {
      id: "FD-1006",
      title: "Paneer Tikka Pizza",
      price: 180,
      category: "Italian",
      desc: "Stone baked crust with paneer tikka, capsicum and mozzarella.",
    },
    {
      id: "FD-1007",
      title: "Veg Hakka Noodles",
      price: 95,
      category: "Asian",
      desc: "Wok tossed noodles with crunchy vegetables and soy glaze.",
    },
    {
      id: "FD-1008",
      title: "Chicken Wrap",
      price: 120,
      category: "Fast Food",
      desc: "Grilled chicken wrap with lettuce, mayo and peri peri sauce.",
    },
    {
      id: "FD-1009",
      title: "Cold Coffee",
      price: 65,
      category: "Beverages",
      desc: "Blended cold coffee with milk foam and cocoa dust.",
    },
    {
      id: "FD-1010",
      title: "Fresh Lime Soda",
      price: 40,
      category: "Beverages",
      desc: "Classic sweet and salt lime soda, served chilled.",
    },
    {
      id: "FD-1011",
      title: "Chocolate Brownie",
      price: 70,
      category: "Desserts",
      desc: "Warm brownie square with chocolate drizzle.",
    },
    {
      id: "FD-1012",
      title: "Fruit Yogurt Cup",
      price: 55,
      category: "Desserts",
      desc: "Greek yogurt with granola and fresh seasonal fruit.",
    },
    {
      id: "FD-1013",
      title: "Millet Bowl",
      price: 105,
      category: "Healthy",
      desc: "Millet, sauteed veggies, sprouts and lemon herb dressing.",
    },
    {
      id: "FD-1014",
      title: "Grilled Paneer Salad",
      price: 115,
      category: "Healthy",
      desc: "Grilled paneer with lettuce, olives and roasted seeds.",
    },
  ],
};

export const EDESK_DATA = {
  categories: [
    "Academic Services",
    "Fee Clarification",
    "IT Infrastructure",
    "Hostel Facilities",
  ],
  tickets: [
    {
      id: "TKT-2026-041",
      date: "2026-04-01",
      type: "Academic Services",
      status: "In Progress",
      info: "Request for Provisional Degree Certificate (Semester 3).",
      thread: [
        "Ticket created by student.",
        "Administration acknowledged and requested identity proof.",
      ],
    },
    {
      id: "TKT-2026-038",
      date: "2026-03-25",
      type: "Fee Clarification",
      status: "Resolved",
      info: "Inquiry regarding Semester 4 tuition fee breakup.",
      thread: [
        "Finance team shared fee component sheet.",
        "Student confirmed resolution.",
      ],
    },
    {
      id: "TKT-2026-032",
      date: "2026-03-15",
      type: "IT Infrastructure",
      status: "Closed",
      info: "Wi-Fi access concerns in the D-Wing common room.",
      thread: [
        "Network team resolved access point issue.",
        "Ticket auto-closed after student confirmation.",
      ],
    },
  ],
};

// ── Unified Student Profile ───────────────────────────────────────────────────
const ROSHAN_PROFILE = {
  id: "2024BCE8001",
  name: "Emily Carter",
  role: "student",
  gender: "Female",
  dob: "2005-03-22",
  email: "emily.carter@pain.edu.in",
  personalEmail: "emily.carter@gmail.com",
  phone: "+91 98765 43210",

  dept: "CSE",
  program: "Bachelor of Technology",
  batch: 2024,
  semester: 3,

  gpa: "9.42",
  attendance: 91,

  fatherName: "Daniel Carter",
  motherName: "Sophia Carter",

  address: "Block B-214, Student Residences, P.A.I.N. University Campus",
  bloodGroup: "A+ve",

  img: "/student.png",
};

export const STUDENTS = [
  ROSHAN_PROFILE,
  {
    id: "2024BCE8002",
    name: "Student Beta",
    role: "student",
    dept: "CSE",
    batch: 2024,
    semester: 3,
    gpa: "9.45",
    attendance: 92,
  },
];

export const FACULTY_COURSES = [
  {
    id: "CSE2001",
    name: "Database Management Systems",
    section: "B.Tech CSE - Sem 4",
    credits: 4,
  },
  {
    id: "CSE2001L",
    name: "Database Management Systems Lab",
    section: "B.Tech CSE - Sem 4",
    credits: 2,
  },
  {
    id: "CSE3001",
    name: "Operating Systems",
    section: "B.Tech CSE - Sem 5",
    credits: 4,
  },
  {
    id: "CSE3001L",
    name: "Operating Systems Lab",
    section: "B.Tech CSE - Sem 5",
    credits: 2,
  },
];

export const FACULTY_TIMETABLE = {
  Monday: [
    {
      id: "SCH-001",
      courseId: "CSE2001",
      course: "Database Management Systems",
      section: "CSE Sem 4 - A",
      type: "Lecture",
      room: "CB-411",
      slot: "C1",
      time: "09:00 - 10:00",
    },
    {
      id: "SCH-002",
      courseId: "CSE3001",
      course: "Operating Systems",
      section: "CSE Sem 5 - B",
      type: "Lecture",
      room: "CB-502",
      slot: "D1",
      time: "11:00 - 12:00",
    },
    {
      id: "SCH-003",
      courseId: "CSE2001L",
      course: "Database Management Systems Lab",
      section: "CSE Sem 4 - Batch 2",
      type: "Lab",
      room: "DB Lab 2",
      slot: "L31-L32",
      time: "14:00 - 16:00",
    },
  ],
  Tuesday: [
    {
      id: "SCH-004",
      courseId: "CSE3001",
      course: "Operating Systems",
      section: "CSE Sem 5 - A",
      type: "Lecture",
      room: "CB-502",
      slot: "E1",
      time: "09:00 - 10:00",
    },
    {
      id: "SCH-005",
      courseId: "CSE2001",
      course: "Database Management Systems",
      section: "CSE Sem 4 - B",
      type: "Lecture",
      room: "CB-411",
      slot: "TC1",
      time: "12:00 - 13:00",
    },
    {
      id: "SCH-006",
      courseId: "CSE3001L",
      course: "Operating Systems Lab",
      section: "CSE Sem 5 - Batch 1",
      type: "Lab",
      room: "OS Lab 1",
      slot: "L41-L42",
      time: "15:00 - 17:00",
    },
  ],
  Wednesday: [
    {
      id: "SCH-007",
      courseId: "CSE2001",
      course: "Database Management Systems",
      section: "CSE Sem 4 - A",
      type: "Lecture",
      room: "CB-411",
      slot: "C1",
      time: "08:00 - 09:00",
    },
    {
      id: "SCH-008",
      courseId: "CSE3001",
      course: "Operating Systems",
      section: "CSE Sem 5 - B",
      type: "Lecture",
      room: "CB-502",
      slot: "TD1",
      time: "10:00 - 11:00",
    },
    {
      id: "SCH-009",
      courseId: "CSE2001L",
      course: "Database Management Systems Lab",
      section: "CSE Sem 4 - Batch 1",
      type: "Lab",
      room: "DB Lab 1",
      slot: "L21-L22",
      time: "16:00 - 18:00",
    },
  ],
  Thursday: [
    {
      id: "SCH-010",
      courseId: "CSE3001",
      course: "Operating Systems",
      section: "CSE Sem 5 - A",
      type: "Lecture",
      room: "CB-502",
      slot: "TE1",
      time: "09:00 - 10:00",
    },
    {
      id: "SCH-011",
      courseId: "CSE2001",
      course: "Database Management Systems",
      section: "CSE Sem 4 - B",
      type: "Lecture",
      room: "CB-411",
      slot: "TC1",
      time: "11:00 - 12:00",
    },
    {
      id: "SCH-012",
      courseId: "CSE3001L",
      course: "Operating Systems Lab",
      section: "CSE Sem 5 - Batch 2",
      type: "Lab",
      room: "OS Lab 2",
      slot: "L51-L52",
      time: "14:00 - 16:00",
    },
  ],
  Friday: [
    {
      id: "SCH-013",
      courseId: "CSE2001",
      course: "Database Management Systems",
      section: "CSE Sem 4 - A",
      type: "Lecture",
      room: "CB-411",
      slot: "C1",
      time: "09:00 - 10:00",
    },
    {
      id: "SCH-014",
      courseId: "CSE3001",
      course: "Operating Systems",
      section: "CSE Sem 5 - B",
      type: "Lecture",
      room: "CB-502",
      slot: "D1",
      time: "12:00 - 13:00",
    },
  ],
  Saturday: [
    {
      id: "SCH-015",
      courseId: "CSE2001",
      course: "Database Management Systems",
      section: "CSE Sem 4 - Mentoring Hour",
      type: "Tutorial",
      room: "CB-301",
      slot: "TUT-1",
      time: "10:00 - 11:00",
    },
  ],
};

export const FACULTY_MATERIALS = [
  {
    id: "MAT-9001",
    courseId: "CSE2001",
    course: "CSE2001 - DBMS",
    title: "Unit 1 - ER Modelling and Design",
    type: "PDF",
    uploadedOn: "2026-03-28",
    size: "12.4 MB",
  },
  {
    id: "MAT-9002",
    courseId: "CSE2001L",
    course: "CSE2001L - DBMS Lab",
    title: "Lab Manual - SQL Query and Transactions",
    type: "Lab Guide",
    uploadedOn: "2026-03-25",
    size: "8.2 MB",
  },
  {
    id: "MAT-9003",
    courseId: "CSE3001",
    course: "CSE3001 - Operating Systems",
    title: "Unit 2 - Process Synchronization and Deadlocks",
    type: "Presentation",
    uploadedOn: "2026-04-01",
    size: "15.8 MB",
  },
  {
    id: "MAT-9004",
    courseId: "CSE3001",
    course: "CSE3001 - Operating Systems",
    title: "Midterm Question Bank with Rubrics",
    type: "Question Bank",
    uploadedOn: "2026-04-04",
    size: "6.1 MB",
  },
  {
    id: "MAT-9005",
    courseId: "CSE2001",
    course: "CSE2001 - DBMS",
    title: "Assignment Sheet - Relational Algebra",
    type: "Assignment",
    uploadedOn: "2026-04-05",
    size: "1.2 MB",
  },
];

export const FACULTY_ASSESSMENTS = [
  {
    id: "ASMT-1001",
    courseId: "CSE2001",
    course: "CSE2001 - DBMS",
    kind: "Quiz",
    title: "Quiz 2 - Normalization and SQL",
    publishDate: "2026-04-07",
    dueDate: "2026-04-12",
    maxMarks: 15,
    status: "Published",
    submissions: 62,
    totalStudents: 68,
  },
  {
    id: "ASMT-1002",
    courseId: "CSE3001",
    course: "CSE3001 - Operating Systems",
    kind: "Assignment",
    title: "Assignment 3 - Deadlock Case Analysis",
    publishDate: "2026-04-05",
    dueDate: "2026-04-15",
    maxMarks: 20,
    status: "Published",
    submissions: 48,
    totalStudents: 75,
  },
  {
    id: "ASMT-1003",
    courseId: "CSE2001L",
    course: "CSE2001L - DBMS Lab",
    kind: "Assignment",
    title: "Lab Record Evaluation - Batch 2",
    publishDate: "2026-04-02",
    dueDate: "2026-04-10",
    maxMarks: 25,
    status: "Draft",
    submissions: 0,
    totalStudents: 34,
  },
];

export const FACULTY = {
  id: "FAC002",
  name: "Prof. Grace Hopper",
  role: "faculty",
  img: "/faculty.png",
  department: "Computer Science and Engineering",
  designation: "Associate Professor",
  attendance: "100%",
  email: "grace.h@pain.edu.in",
  phone: "+91 98400 00002",
  dob: "1982-11-24",
  gender: "Female",
  address:
    "C-110, Faculty Housing, North Wing, P.A.I.N. Campus, Chennai - 600127",
  specialisation: "Database Systems & Data Engineering",
  coursesTaught: ["CSE2001", "CSE2001L", "CSE3001", "CSE3001L"],

  classesToday: [
    {
      id: "CSE2001",
      name: "Database Management Systems",
      time: "09:00 AM – 10:00 AM",
      room: "CB – 411",
      slot: "C1 Slot",
      type: "Lecture",
    },
    {
      id: "CSE2001L",
      name: "Database Management Systems",
      time: "10:00 AM – 12:00 PM",
      room: "DB Lab 2",
      slot: "L31–L32",
      type: "Lab",
    },
    {
      id: "CSE3001",
      name: "Operating Systems",
      time: "02:00 PM – 03:00 PM",
      room: "CB – 502",
      slot: "D1 Slot",
      type: "Lecture",
    },
  ],
  announcements: [
    "Reminder: All semester grades must be finalized and submitted by 12 Apr at 5:00 PM. Please ensure all moderation is complete before hitting 'Submit'.",
    "The 2024 Faculty Excellence Grants are now accepting proposals. Submit your abstract via the Research Portal by 20 Apr for priority consideration.",
    "Institutional training on Generative AI in Pedagogy will be held on Friday at the Main Auditorium.",
  ],
  activityOverview: [
    {
      title: "Pending Grading",
      info: "CSE2001 — CAT 2 Answer Scripts",
      stats: "68 Submissions pending",
      due: "Due 48 hrs",
    },
    {
      title: "Attendance Upload",
      info: "CSE2001L — Lab Batch B",
      stats: "Last updated 2 days ago",
      due: "Overdue",
    },
    {
      title: "Publication Draft",
      info: "VLSI Design & AI Optimization",
      stats: "Peer-review feedback received",
      due: "Next Week",
    },
  ],
};

export const MOCK_CREDENTIALS = [
  {
    role: "student",
    id: "2024BCE8001",
    password: "student@123",
    name: "Student Alpha",
  },
  {
    role: "faculty",
    id: "FAC002",
    password: "faculty@123",
    name: "Prof. Grace Hopper",
  },
  {
    role: "faculty",
    id: "grace.h@pain.edu.in",
    password: "faculty@123",
    name: "Prof. Grace Hopper",
  },
  {
    role: "faculty",
    id: "prof.grace",
    password: "faculty@123",
    name: "Prof. Grace Hopper",
  },
];

export const SITE_UPDATES = [
  {
    id: 1,
    title: "Innovation Symposium 2026 - Keynote Announced",
    date: "APR 15",
    type: "Scholarly Notice",
    excerpt:
      "Distinguished visiting professor Dr. Rajesh Venkataramaiah will lead the opening panel on Quantum Computing and Societal Structures. Registration closes April 10.",
  },
  {
    id: 2,
    title: "Phase III Campus Expansion - Final Blueprint Approved",
    date: "APR 02",
    type: "Administrative",
    excerpt:
      "The new North Wing Research Block housing state-of-the-art clean-rooms and collaborative lab spaces has received final clearance. Construction commences May 2026.",
  },
  {
    id: 3,
    title: "Endowment Fund Surpasses ₹50 Crore Milestone",
    date: "MAR 28",
    type: "Alumni Network",
    excerpt:
      "The P.A.I.N. University Alumni Legacy initiative has reached its ₹50 Crore goal, funding 400+ student scholarships and three international research grants this cycle.",
  },
];
