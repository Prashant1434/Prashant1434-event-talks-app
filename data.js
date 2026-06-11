const talks = [
  {
    "id": "talk1",
    "title": "Introduction to Generative AI",
    "speakers": ["Alice Smith"],
    "category": ["AI", "Machine Learning"],
    "description": "An overview of generative AI, its applications, and future prospects.",
    "duration": 60,
    "startTime": "10:00 AM"
  },
  {
    "id": "talk2",
    "title": "Node.js Best Practices",
    "speakers": ["Bob Johnson", "Carol White"],
    "category": ["Web Development", "Backend", "Node.js"],
    "description": "Dive into the best practices for building scalable and maintainable Node.js applications.",
    "duration": 60,
    "startTime": "11:10 AM"
  },
  {
    "id": "talk3",
    "title": "CSS Grid & Flexbox Masterclass",
    "speakers": ["David Lee"],
    "category": ["Frontend", "Web Development", "CSS"],
    "description": "Master the art of layout with CSS Grid and Flexbox for responsive designs.",
    "duration": 60,
    "startTime": "12:20 PM"
  },
  {
    "id": "talk4",
    "title": "Building RESTful APIs with Express",
    "speakers": ["Eve Davis"],
    "category": ["Backend", "Node.js", "API"],
    "description": "Learn how to construct robust and efficient RESTful APIs using the Express framework.",
    "duration": 60,
    "startTime": "02:30 PM"
  },
  {
    "id": "talk5",
    "title": "State Management in Modern JavaScript",
    "speakers": ["Frank Black"],
    "category": ["Frontend", "JavaScript"],
    "description": "Explore different state management patterns and libraries for complex web applications.",
    "duration": 60,
    "startTime": "03:40 PM"
  },
  {
    "id": "talk6",
    "title": "Deploying Node.js Apps to the Cloud",
    "speakers": ["Grace Green"],
    "category": ["DevOps", "Cloud", "Node.js"],
    "description": "A guide to deploying and scaling Node.js applications on various cloud platforms.",
    "duration": 60,
    "startTime": "04:50 PM"
  }
];

const lunchBreak = {
    "id": "lunch",
    "title": "Lunch Break",
    "description": "Enjoy a delicious lunch and network with fellow attendees!",
    "duration": 60,
    "startTime": "01:20 PM"
};

module.exports = { talks, lunchBreak };