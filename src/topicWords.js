import { sample } from "./demo.js";
const lists = {
  1: [
    [
      "gain first-hand experience",
      "trải nghiệm trực tiếp",
      "Visitors gain first-hand experience of local customs by staying with host families.",
    ],
    [
      "bridge cultural gaps",
      "thu hẹp khác biệt văn hóa",
      "Online exchanges can bridge cultural gaps between students in different countries.",
    ],
    [
      "everyday social norms",
      "quy tắc ứng xử thường ngày",
      "Travel can reveal everyday social norms that rarely appear in documentaries.",
    ],
  ],
  2: [
    [
      "preserve culinary traditions",
      "gìn giữ truyền thống ẩm thực",
      "Schools can preserve culinary traditions by inviting local cooks to teach regional recipes.",
    ],
    [
      "time-pressed consumers",
      "người tiêu dùng eo hẹp thời gian",
      "Fast food appeals to time-pressed consumers who have little time to cook.",
    ],
    [
      "locally sourced ingredients",
      "nguyên liệu có nguồn gốc địa phương",
      "Restaurants can support farmers by buying locally sourced ingredients.",
    ],
  ],
  3: [
    [
      "assess teaching quality",
      "đánh giá chất lượng giảng dạy",
      "Applicants should assess teaching quality by talking to current students.",
    ],
    [
      "research output",
      "số lượng và kết quả nghiên cứu",
      "A university’s research output may reveal little about undergraduate teaching.",
    ],
    [
      "make informed decisions",
      "đưa ra quyết định có cơ sở",
      "Detailed course descriptions help prospective students make informed decisions.",
    ],
  ],
  22: [
    [
      "extend life expectancy",
      "kéo dài tuổi thọ trung bình",
      "Vaccination and access to clean water can extend life expectancy.",
    ],
    [
      "preventive healthcare",
      "chăm sóc sức khỏe dự phòng",
      "Investment in preventive healthcare can reduce the incidence of chronic illness.",
    ],
    [
      "strain pension systems",
      "gây áp lực lên hệ thống lương hưu",
      "An ageing population can strain pension systems when the workforce shrinks.",
    ],
  ],
  23: [
    [
      "flexible study schedules",
      "lịch học linh hoạt",
      "Flexible study schedules allow working adults to complete a degree.",
    ],
    [
      "overcome geographical barriers",
      "vượt qua trở ngại về khoảng cách",
      "Online courses help rural students overcome geographical barriers to higher education.",
    ],
    [
      "face-to-face interaction",
      "tương tác trực tiếp",
      "Limited face-to-face interaction can leave new students feeling isolated.",
    ],
  ],
  24: [
    [
      "automate repetitive tasks",
      "tự động hóa công việc lặp lại",
      "Manufacturers use robots to automate repetitive tasks on assembly lines.",
    ],
    [
      "displace workers",
      "khiến người lao động mất việc",
      "Rapid automation can displace workers who lack access to retraining.",
    ],
    [
      "reduce workplace injuries",
      "giảm chấn thương tại nơi làm việc",
      "Robots that handle hazardous materials can reduce workplace injuries.",
    ],
  ],
  25: [
    [
      "take calculated risks",
      "chấp nhận rủi ro có tính toán",
      "Entrepreneurs who take calculated risks often test demand before investing heavily.",
    ],
    [
      "weigh the potential consequences",
      "cân nhắc những hệ quả có thể xảy ra",
      "Employees should weigh the potential consequences before leaving a secure job.",
    ],
    [
      "financial security",
      "sự ổn định về tài chính",
      "Changing careers without savings may threaten a family's financial security.",
    ],
  ],
  26: [
    [
      "foster healthy competition",
      "khuyến khích cạnh tranh lành mạnh",
      "Teachers can foster healthy competition by rewarding improvement as well as high scores.",
    ],
    [
      "work towards a common goal",
      "cùng hướng đến mục tiêu chung",
      "Group projects teach students to work towards a common goal.",
    ],
    [
      "undermine mutual trust",
      "làm suy giảm niềm tin lẫn nhau",
      "Individual sales targets can undermine mutual trust when colleagues compete for clients.",
    ],
  ],
  27: [
    [
      "cut commuting costs",
      "cắt giảm chi phí đi lại",
      "Remote work helps young employees cut commuting costs and save time.",
    ],
    [
      "blur the boundaries",
      "làm mờ ranh giới",
      "Working from home can blur the boundaries between work and family life.",
    ],
    [
      "informal mentoring",
      "sự hướng dẫn không chính thức",
      "Junior employees may miss out on informal mentoring when working remotely.",
    ],
  ],
  28: [
    [
      "set realistic milestones",
      "đặt các mốc tiến độ thực tế",
      "Students who set realistic milestones can track their progress throughout the semester.",
    ],
    [
      "sustain motivation",
      "duy trì động lực",
      "Encouragement from friends can sustain motivation when progress is slow.",
    ],
    [
      "put plans into practice",
      "đưa kế hoạch vào thực tế",
      "Consistent effort helps people put plans into practice despite unexpected setbacks.",
    ],
  ],
  29: [
    [
      "take civic responsibility",
      "nhận trách nhiệm với cộng đồng",
      "Students learn to take civic responsibility by organising neighbourhood clean-ups.",
    ],
    [
      "restore local habitats",
      "phục hồi môi trường sống tại địa phương",
      "University volunteers can restore local habitats by planting native trees.",
    ],
    [
      "compulsory community service",
      "hoạt động phục vụ cộng đồng bắt buộc",
      "Compulsory community service may place extra pressure on students with part-time jobs.",
    ],
  ],
};
export function topicWords(id) {
  if (id === 0) return sample.vocabulary;
  return lists[id]?.map(([phrase, meaning, example]) => ({
    phrase,
    meaning,
    example,
  }));
}
