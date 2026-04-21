import { startOfToday, addDays, getTime } from "date-fns";

const today = startOfToday();

const sampleData = [
  {
    title: "Inbox",
    description: "Start dumping your ideas here ...",
    todos: [
      {
        title: "hello",
        description: "there",
        dueDate: getTime(today),
        priority: 2,
        isDone: false,
      },
      {
        title: "Get milk",
        description: "from the supermarket",
        dueDate: getTime(addDays(today, 1)),
        priority: 2,
        isDone: false,
      },
      {
        title: "Go to library",
        description: "Return the book",
        dueDate: getTime(addDays(today, 3)),
        priority: 2,
        isDone: false,
      },
    ],
  },
  {
    title: "Website Redesign",
    description:
      "Overhaul the company landing page with a modern aesthetic and improved UX.",
    todos: [
      {
        title: "Draft wireframes",
        description:
          "Create low-fidelity mockups for the homepage and contact page.",
        dueDate: getTime(today),
        priority: 0,
        isDone: true,
      },
      {
        title: "Select color palette",
        description:
          "Choose a primary, secondary, and accent color based on brand guidelines.",
        dueDate: getTime(addDays(today, 7)),
        priority: 2,
        isDone: true,
      },
      {
        title: "Client Review",
        description:
          "Present initial concepts to the stakeholders for feedback.",
        dueDate: getTime(addDays(today, 3)),
        priority: 0,
        isDone: false,
      },
    ],
  },
  {
    title: "Gardening",
    description: "Preparing the backyard for the spring planting season.",
    todos: [
      {
        title: "Buy seeds",
        description: "Purchase tomato, basil, and bell pepper seeds.",
        dueDate: getTime(addDays(today, 20)),
        priority: 2,
        isDone: false,
      },
      {
        title: "Soil aeration",
        description: "Turn the soil in the raised beds.",
        dueDate: getTime(today),
        priority: 2,
        isDone: true,
      },
    ],
  },
  {
    title: "Q3 Audit",
    description: "Internal review of financial records for the third quarter.",
    todos: [],
  },
  {
    title: "Fitness Challenge",
    description:
      "A 30-day program focused on cardiovascular health and strength training.",
    todos: [
      {
        title: "Baseline 5k run",
        description: "Record starting time for a 5km run.",
        dueDate: getTime(addDays(today, 35)),
        priority: 0,
        isDone: false,
      },
      {
        title: "Meal prep",
        description: "Prepare high-protein lunches for the week.",
        dueDate: getTime(addDays(today, 12)),
        priority: 1,
        isDone: true,
      },
      {
        title: "Rest day",
        description: "Light stretching and hydration only.",
        dueDate: getTime(today),
        priority: 2,
        isDone: false,
      },
      {
        title: "Weight session",
        description: "Focus on upper body compound lifts.",
        dueDate: getTime(addDays(today, 70)),
        priority: 1,
        isDone: false,
      },
    ],
  },
  {
    title: "Tech Stack Migration",
    description:
      "Moving legacy services from the old server to the cloud provider.",
    todos: [
      {
        title: "Database Backup",
        description: "Ensure a full snapshot is taken before migration starts.",
        dueDate: getTime(addDays(today, 2)),
        priority: 0,
        isDone: true,
      },
    ],
  },
];

export default sampleData;
