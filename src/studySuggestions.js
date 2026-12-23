import { sample } from "./demo.js";
// Each example illustrates one argument and uses the highlighted collocation.
const topics = {
  1: [
    "What the Internet offers",
    "What travel adds",
    [
      [
        "access local perspectives",
        "tiếp cận góc nhìn bản địa",
        "Online interviews let people access local perspectives without paying for flights.",
      ],
      [
        "compare cultural practices",
        "so sánh tập quán văn hóa",
        "Students can compare cultural practices across countries through international video exchanges.",
      ],
      [
        "follow daily routines",
        "theo dõi nếp sinh hoạt",
        "Viewers can follow daily routines in rural communities through video diaries.",
      ],
      [
        "maintain cross-cultural friendships",
        "duy trì tình bạn xuyên văn hóa",
        "Messaging apps help learners maintain cross-cultural friendships beyond a single visit.",
      ],
      [
        "recognise non-verbal cues",
        "nhận biết tín hiệu phi ngôn ngữ",
        "In crowded markets, visitors learn to recognise non-verbal cues that subtitles omit.",
      ],
      [
        "challenge stereotypes",
        "phá bỏ định kiến",
        "Unexpected encounters can challenge stereotypes reinforced by selective online content.",
      ],
      [
        "experience local hospitality",
        "trải nghiệm lòng hiếu khách địa phương",
        "Travellers experience local hospitality when families invite them to share meals.",
      ],
      [
        "navigate unfamiliar situations",
        "xoay xở trong hoàn cảnh lạ",
        "Guests must navigate unfamiliar situations when local etiquette differs from their own.",
      ],
    ],
  ],
  2: [
    "Why fast food spreads",
    "How to protect local diets",
    [
      [
        "aggressive marketing",
        "tiếp thị dồn dập",
        "Fast food chains use aggressive marketing to attract teenagers.",
      ],
      [
        "economies of scale",
        "lợi thế kinh tế nhờ quy mô",
        "Large chains benefit from economies of scale and can offer cheaper meals.",
      ],
      [
        "standardised menus",
        "thực đơn chuẩn hóa",
        "Travellers often prefer standardised menus because they know what to expect.",
      ],
      [
        "convenient delivery services",
        "dịch vụ giao hàng tiện lợi",
        "Chains with convenient delivery services reach office workers during short lunch breaks.",
      ],
      [
        "pass down family recipes",
        "truyền lại công thức gia đình",
        "Community cooking classes help grandparents pass down family recipes.",
      ],
      [
        "promote regional dishes",
        "quảng bá món ăn vùng miền",
        "School canteens can promote regional dishes through weekly menus.",
      ],
      [
        "support independent eateries",
        "hỗ trợ quán ăn độc lập",
        "Reduced market rents could support independent eateries serving traditional meals.",
      ],
      [
        "celebrate culinary heritage",
        "tôn vinh di sản ẩm thực",
        "Food festivals can celebrate culinary heritage and attract younger diners.",
      ],
    ],
  ],
  3: [
    "Influence on applicants",
    "Limits of rankings",
    [
      [
        "narrow down choices",
        "thu hẹp các lựa chọn",
        "Rankings help international students narrow down choices from hundreds of universities.",
      ],
      [
        "institutional prestige",
        "uy tín của trường",
        "Applicants may value institutional prestige over a course that matches their interests.",
      ],
      [
        "shape employer perceptions",
        "định hình cách nhà tuyển dụng nhìn nhận",
        "Families favour famous universities because rankings can shape employer perceptions.",
      ],
      [
        "attract overseas applicants",
        "thu hút người học quốc tế",
        "A high global position can attract overseas applicants unfamiliar with local colleges.",
      ],
      [
        "graduate outcomes",
        "kết quả nghề nghiệp sau tốt nghiệp",
        "Comparing graduate outcomes can reveal how well courses prepare students for work.",
      ],
      [
        "student satisfaction",
        "mức độ hài lòng của sinh viên",
        "Surveys of student satisfaction capture experiences that publication counts overlook.",
      ],
      [
        "subject-specific rankings",
        "bảng xếp hạng theo ngành",
        "Applicants can use subject-specific rankings to identify strong departments at smaller universities.",
      ],
      [
        "varying assessment criteria",
        "tiêu chí đánh giá khác nhau",
        "Tables use varying assessment criteria and may rank the same institution differently.",
      ],
    ],
  ],
  22: [
    "Why people live longer",
    "Effects of longer lives",
    [
      [
        "early detection",
        "phát hiện sớm",
        "Routine screening enables early detection of cancers that are easier to treat.",
      ],
      [
        "access to clean water",
        "khả năng tiếp cận nước sạch",
        "Wider access to clean water reduces deaths from infectious diseases.",
      ],
      [
        "improved road safety",
        "an toàn giao thông được cải thiện",
        "Better vehicle design and improved road safety prevent premature deaths.",
      ],
      [
        "manage chronic conditions",
        "kiểm soát bệnh mạn tính",
        "Affordable medication helps patients manage chronic conditions for decades.",
      ],
      [
        "intergenerational support",
        "hỗ trợ giữa các thế hệ",
        "Healthy grandparents provide intergenerational support by caring for young children.",
      ],
      [
        "retain skilled workers",
        "giữ chân lao động lành nghề",
        "Longer working lives allow businesses to retain skilled workers as mentors.",
      ],
      [
        "long-term care costs",
        "chi phí chăm sóc dài hạn",
        "Rising long-term care costs can place pressure on household budgets.",
      ],
      [
        "a shrinking workforce",
        "lực lượng lao động thu hẹp",
        "An ageing population may leave a shrinking workforce supporting more retirees.",
      ],
    ],
  ],
  23: [
    "Why students study online",
    "Benefits and drawbacks",
    [
      [
        "reduce travel expenses",
        "giảm chi phí đi lại",
        "Students who attend lectures online can reduce travel expenses.",
      ],
      [
        "self-paced learning",
        "học theo tốc độ cá nhân",
        "Recorded lectures support self-paced learning by allowing students to replay difficult explanations.",
      ],
      [
        "balance work and study",
        "cân bằng công việc và học tập",
        "Evening webinars help employed students balance work and study.",
      ],
      [
        "a wider range of courses",
        "nhiều khóa học đa dạng hơn",
        "Online platforms offer a wider range of courses than small local colleges.",
      ],
      [
        "develop digital literacy",
        "phát triển năng lực sử dụng công nghệ",
        "Online assignments help learners develop digital literacy through collaborative research.",
      ],
      [
        "widen educational inequality",
        "làm gia tăng bất bình đẳng giáo dục",
        "Unreliable internet connections can widen educational inequality in rural areas.",
      ],
      [
        "maintain concentration",
        "duy trì sự tập trung",
        "Students sharing crowded homes may struggle to maintain concentration during lectures.",
      ],
      [
        "peer support",
        "sự hỗ trợ của bạn học",
        "Virtual study groups can provide peer support for isolated learners.",
      ],
    ],
  ],
  24: [
    "Benefits of robotics",
    "Risks to society",
    [
      [
        "perform delicate procedures",
        "thực hiện thủ thuật tinh vi",
        "Robotic instruments help surgeons perform delicate procedures through small incisions.",
      ],
      [
        "improve production efficiency",
        "nâng cao hiệu suất sản xuất",
        "Robots improve production efficiency by assembling parts around the clock.",
      ],
      [
        "assist older adults",
        "hỗ trợ người cao tuổi",
        "Home robots can assist older adults with physically demanding chores.",
      ],
      [
        "explore hazardous environments",
        "khám phá môi trường nguy hiểm",
        "Rescue teams use robots to explore hazardous environments after earthquakes.",
      ],
      [
        "widen the skills gap",
        "gia tăng khoảng cách kỹ năng",
        "Rapid automation may widen the skills gap between technicians and manual workers.",
      ],
      [
        "pose safety risks",
        "gây nguy cơ mất an toàn",
        "Malfunctioning machines can pose safety risks to nearby employees.",
      ],
      [
        "erode human contact",
        "làm giảm tiếp xúc giữa người với người",
        "Replacing care visits with machines may erode human contact for isolated patients.",
      ],
      [
        "raise privacy concerns",
        "gây lo ngại về quyền riêng tư",
        "Domestic robots equipped with cameras raise privacy concerns for families.",
      ],
    ],
  ],
  25: [
    "Potential gains",
    "Possible losses",
    [
      [
        "seize new opportunities",
        "nắm bắt cơ hội mới",
        "Moving abroad allows graduates to seize new opportunities in emerging industries.",
      ],
      [
        "build resilience",
        "rèn khả năng phục hồi",
        "Learning from unsuccessful projects can help entrepreneurs build resilience.",
      ],
      [
        "drive innovation",
        "thúc đẩy đổi mới",
        "Companies that experiment with unfamiliar technologies can drive innovation.",
      ],
      [
        "expand social networks",
        "mở rộng mạng lưới quan hệ",
        "Joining an unfamiliar community can help newcomers expand social networks.",
      ],
      [
        "jeopardise job security",
        "đe dọa sự ổn định việc làm",
        "Leaving a permanent position for a startup can jeopardise job security.",
      ],
      [
        "incur substantial debt",
        "gánh khoản nợ lớn",
        "Founders who borrow heavily may incur substantial debt if sales fall.",
      ],
      [
        "strain family relationships",
        "gây căng thẳng trong gia đình",
        "Relocating without consulting a partner can strain family relationships.",
      ],
      [
        "emotional distress",
        "đau khổ về tinh thần",
        "Repeated setbacks without adequate support may cause lasting emotional distress.",
      ],
    ],
  ],
  26: [
    "Arguments for competition",
    "Arguments for cooperation",
    [
      [
        "raise performance standards",
        "nâng chuẩn hiệu suất",
        "Friendly rivalry can raise performance standards across an entire sales team.",
      ],
      [
        "encourage creative thinking",
        "khuyến khích tư duy sáng tạo",
        "Design competitions encourage creative thinking by rewarding original solutions.",
      ],
      [
        "identify individual strengths",
        "nhận diện thế mạnh cá nhân",
        "School tournaments help teachers identify individual strengths that group grades may hide.",
      ],
      [
        "cope with setbacks",
        "ứng phó với thất bại",
        "Competitive sports teach children to cope with setbacks after losing a match.",
      ],
      [
        "pool resources",
        "gộp nguồn lực",
        "Small businesses can pool resources to afford shared delivery services.",
      ],
      [
        "share specialist knowledge",
        "chia sẻ kiến thức chuyên môn",
        "Doctors and engineers share specialist knowledge when developing medical devices.",
      ],
      [
        "resolve conflicts",
        "giải quyết xung đột",
        "Group projects teach students to resolve conflicts through discussion.",
      ],
      [
        "build social cohesion",
        "tăng gắn kết xã hội",
        "Neighbours who organise local events together can build social cohesion.",
      ],
    ],
  ],
  27: [
    "Advantages of remote work",
    "Costs of working remotely",
    [
      [
        "save commuting time",
        "tiết kiệm thời gian đi lại",
        "Remote employees save commuting time and can exercise before work.",
      ],
      [
        "geographical flexibility",
        "linh hoạt về nơi ở",
        "Greater geographical flexibility lets graduates live in towns with lower rents.",
      ],
      [
        "accommodate caring responsibilities",
        "đáp ứng trách nhiệm chăm sóc gia đình",
        "Flexible schedules can accommodate caring responsibilities without forcing employees to resign.",
      ],
      [
        "reduce office distractions",
        "giảm xao nhãng ở văn phòng",
        "Quiet home workspaces can reduce office distractions during demanding tasks.",
      ],
      [
        "professional isolation",
        "cảm giác cô lập trong công việc",
        "New recruits may experience professional isolation without regular contact with colleagues.",
      ],
      [
        "limited career visibility",
        "ít được ghi nhận trong công việc",
        "Remote staff may face limited career visibility when managers reward office attendance.",
      ],
      [
        "inadequate working conditions",
        "điều kiện làm việc không đầy đủ",
        "Young renters often face inadequate working conditions in shared apartments.",
      ],
      [
        "delay decision-making",
        "làm chậm quá trình ra quyết định",
        "Waiting for replies across time zones can delay decision-making.",
      ],
    ],
  ],
  28: [
    "Why planning matters",
    "Effort and relationships",
    [
      [
        "allocate resources efficiently",
        "phân bổ nguồn lực hiệu quả",
        "Clear budgets help founders allocate resources efficiently before launching a product.",
      ],
      [
        "anticipate potential obstacles",
        "dự liệu trở ngại",
        "Project managers who anticipate potential obstacles can prepare alternative suppliers.",
      ],
      [
        "track progress",
        "theo dõi tiến độ",
        "Weekly targets help students track progress and adjust revision plans.",
      ],
      [
        "prioritise urgent tasks",
        "ưu tiên công việc cấp bách",
        "A daily schedule helps employees prioritise urgent tasks before deadlines.",
      ],
      [
        "consistent practice",
        "luyện tập đều đặn",
        "Musicians develop technical precision through consistent practice over many years.",
      ],
      [
        "seek constructive feedback",
        "tìm kiếm góp ý mang tính xây dựng",
        "Graduates who seek constructive feedback can correct mistakes early in their careers.",
      ],
      [
        "emotional support",
        "hỗ trợ tinh thần",
        "Families provide emotional support when candidates face repeated rejection.",
      ],
      [
        "professional connections",
        "mối quan hệ nghề nghiệp",
        "Strong professional connections can introduce young entrepreneurs to potential investors.",
      ],
    ],
  ],
  29: [
    "Reasons to require participation",
    "Reasons to keep it voluntary",
    [
      [
        "develop environmental awareness",
        "nâng cao nhận thức môi trường",
        "Waste audits help students develop environmental awareness by revealing everyday consumption patterns.",
      ],
      [
        "reduce campus waste",
        "giảm rác thải trong trường",
        "Student recycling teams can reduce campus waste by sorting reusable materials.",
      ],
      [
        "strengthen teamwork skills",
        "củng cố kỹ năng làm việc nhóm",
        "Planning a river clean-up helps students strengthen teamwork skills.",
      ],
      [
        "benefit local communities",
        "mang lại lợi ích cho cộng đồng địa phương",
        "Student tree-planting projects benefit local communities by providing shade.",
      ],
      [
        "respect individual autonomy",
        "tôn trọng quyền tự quyết cá nhân",
        "Universities can respect individual autonomy by letting students choose their own causes.",
      ],
      [
        "academic workload",
        "khối lượng học tập",
        "Extra duties during exams may increase an already demanding academic workload.",
      ],
      [
        "place an unfair burden on",
        "đặt gánh nặng bất công lên",
        "Unpaid duties can place an unfair burden on students supporting their families.",
      ],
      [
        "undermine intrinsic motivation",
        "làm suy giảm động lực tự thân",
        "Compulsory participation may undermine intrinsic motivation by turning volunteering into an obligation.",
      ],
    ],
  ],
};
export function studySuggestions(id, existing) {
  if (id === 0)
    return { vocabulary: sample.vocabulary, directions: sample.directions };
  if (!topics[id]) return null;
  const [left, right, rows] = topics[id];
  const words = rows.map(([phrase, meaning, example]) => ({
    phrase,
    meaning,
    example,
  }));
  return {
    vocabulary: [...words, ...existing],
    directions: [left, right].map((heading, i) => ({
      heading,
      ideas: words
        .slice(i * 4, i * 4 + 4)
        .map((w) => ({
          point: w.example,
          vocab: w.phrase + " · " + w.meaning,
        })),
    })),
  };
}
