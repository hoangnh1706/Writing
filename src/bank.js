export const types = [
  "Opinion",
  "Discussion",
  "Advantages & Disadvantages",
  "Problem & Solution",
  "Two-part Question",
];
const tech =
  "Many people believe that high school and younger students should be allowed to use devices, e.g., phones, iPads, and computers, to assist learning in class. Others, however, maintain that they are still too young to control the devices they use, so there might be more harm than good. But like it or not, technology has increasingly become an integral part of education. How can technology be effectively used in the classroom? Write an essay to present some solutions to effective use of technology among younger learners. Support your essay with evidence.";
const rank =
  "University rankings often influence where students choose to apply and enroll. However, rankings may not always be the best indicator of academic quality. Discuss the impact of university rankings on student decision-making and explore whether they are a reliable measure of academic quality.";
export const bank = [
  [
    "Fall 2025",
    1,
    "450–500",
    "Some people think that a university degree leads to better job opportunities and higher income, others think that getting a job right after high school leads to quicker financial independence. Discuss both views and give your opinion.",
  ],
  [
    "Summer 2025",
    0,
    "450–500",
    "The advancement of Internet technology means people do not need to travel to foreign countries to understand how people in other places live. To what extent do you agree or disagree?",
  ],
  [
    "Spring 2025",
    3,
    "350–400",
    "The spread of Western fast food chains has affected local eating habits and culinary traditions. However, there are ways to counter this effect and promote the preservation of traditional diets. Identify the causes of the spread of Western fast food and propose solutions to help preserve and promote local culinary traditions.",
  ],
  ["Spring 2025 RE", 4, "350–400", rank],
  ["Fall 2025", 3, "450", tech],
  [
    "Summer 2025",
    0,
    "350–400",
    "As parts of education, students should spend a period of time living in another country to learn its language and culture. To what extent do you agree or disagree with this viewpoint?",
  ],
  [
    "Summer 2025 RE",
    0,
    "350–400",
    "Some people believe that the qualities (e.g., creativity, adaptability, leadership) needed to become successful in today’s world cannot be learned at a university or other academic institutions. To what extent do you agree or disagree?",
  ],
  [
    "Spring 2025",
    0,
    "350–400",
    "With the growing population worldwide, some people believe that industrial food production is necessary even though it harms health and the environment. To what extent do you agree or disagree?",
  ],
  ["Spring 2025 RE", 4, "350–400", rank],
  [
    "Fall 2024",
    3,
    "450",
    "How does cyberbullying impact teenage internet users? Write a problem-solution essay on cyberbullying.",
  ],
  [
    "Fall 2024 · 2",
    1,
    "350–400",
    "Prisons: Rehabilitation or Punishment? In your essay, consider both sides of the argument, and state your own position clearly.",
  ],
  [
    "Fall 2024 RE",
    3,
    "450",
    "In some areas in Vietnam, as well as in many countries around the world, people are having to deal with water shortage. Present what effects water shortage might have on people and their lives.",
  ],
  [
    "Summer 2024",
    0,
    "450",
    "Write an argumentative essay to express your view whether the main focus of prisons should be punishment or rehabilitation.",
  ],
  [
    "Summer 2024 · 2",
    4,
    "350–400",
    "What are the differences between writing in secondary school and academic writing in higher education? Which differences are most challenging for students during their first year of college or university?",
  ],
  [
    "Summer 2024 · 3",
    1,
    "350–400",
    "Should first-year academic writing courses be compulsory for all students—not just for international students or those whose first language is not English? In your essay, consider both sides of the argument, and state your own position clearly.",
  ],
  ["Fall 2023", 3, "450", tech],
  [
    "Fall 2023 · 2",
    1,
    "450",
    "Compare the use of alternative sources of energy, including wind and solar power, and fossil fuels.",
  ],
  [
    "Fall 2023 · 3",
    4,
    "450",
    "Write an essay on the causes and effects of climate change.",
  ],
  [
    "Fall 2023 RE",
    1,
    "450",
    "Many governments are spending a lot of money on space exploration missions. Some people think that governments are wasting money and this money should better be spent on addressing more important problems on Earth. Discuss both views and give your own opinion.",
  ],
  [
    "Summer 2023",
    3,
    "350–400",
    "An artificial intelligence (AI) content generator like ChatGPT has been abused by some students in the exams, which violates academic integrity in their university. In your essay, present some main causes, negative effects, and possible solutions to this problem.",
  ],
  [
    "Summer 2023 · 2",
    0,
    "400–450",
    "Community gardens would bring many benefits to FPT University. Do you agree? Write an argumentative essay to support your opinion.",
  ],
  [
    "Summer 2023 RE",
    3,
    "400–450",
    "Many believe that using performance-enhancing drugs should be banned in sport. What is your opinion? Present your argument or thesis statement in the introduction. In the essay body, write three paragraphs, with each being on causes, effects, and solutions to using drugs to boost performance among athletes. End your essay with a concluding paragraph.",
  ],
].map(([term, t, target, prompt], id) => ({
  id,
  term,
  type: types[t],
  target,
  prompt,
  course: id < 4 ? "ENW493c" : "ENW492c",
}));

// Append only: bank IDs are used by existing drafts and history.
// ENW493c.docx, in document order. The first three screenshots lack FE/RE labels.
const wordExams = [
  [
    "Fall 2026 · FA26 · 1",
    4,
    "350–400",
    "Nowadays, the average life expectancy of people has increased significantly in many developed countries. What are the possible causes of this trend? Do you think this is a positive or negative development?",
  ],
  [
    "Fall 2026 · FA26 · 2",
    4,
    "350–400",
    "It is becoming increasingly common for students to take courses online rather than in face-to-face classes. Why are more students choosing this way of learning? Is this a positive or a negative development?",
  ],
  [
    "Fall 2026 · FA26 · 3",
    1,
    "350–400",
    "Some people think robots are very important to human future development, while others think they are dangerous and have negative effects on society. Discuss both these views and give your own opinion.",
  ],
  [
    "Summer 2026 · SU26 FE",
    2,
    "350–400",
    "It is important to take risks in both their professional and personal lives. Do you think the advantages of taking risks outweigh the disadvantages?",
  ],
  [
    "Summer 2026 · SU26 RE",
    1,
    "350–400",
    "Some people think that competition at work, at school, and in daily life is a good thing. Others believe we should cooperate more rather than compete with each other. Discuss both these views and give your own opinion.",
  ],
  [
    "Spring 2026 · SP26 FE",
    2,
    "450–500",
    "In some countries, more young people are choosing to work from home instead of going to the office. Do the advantages of this trend outweigh the disadvantages?",
  ],
  [
    "Spring 2026 · SP26 RE",
    1,
    "450–500",
    "Many people believe that good planning is the key factor to success in life, while hard work and supportive relationships are important. Discuss both views and give your opinion.",
  ],
  [
    "Fall 2025 · FA25 RE",
    0,
    "450–500",
    "Some people think that all university students should be required to participate in environmental protection projects in their free time. They believe this would benefit both the individual student and society as a whole. Do you agree or disagree?",
  ],
];
for (const [term, type, target, prompt] of wordExams) {
  bank.push({
    id: bank.length,
    course: "ENW493c",
    term,
    type: types[type],
    target,
    prompt,
  });
}
export const catalog = [...bank].sort(
  (a, b) =>
    b.course.localeCompare(a.course) ||
    Number(b.term.match(/20\d{2}/)[0]) - Number(a.term.match(/20\d{2}/)[0]) ||
    ["Fall", "Summer", "Spring"].indexOf(a.term.split(" ")[0]) -
      ["Fall", "Summer", "Spring"].indexOf(b.term.split(" ")[0]),
);
export const inferredTerm = (x) =>
  x.term?.includes("FA26") && x.course === "ENW493c";
