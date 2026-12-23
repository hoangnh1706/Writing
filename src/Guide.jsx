import React, { useState } from "react";
const lessons = [
  {
    title: "Peer pressure",
    prompt:
      "Young people are often influenced by the behaviour of others of the same age. Do the advantages of peer pressure outweigh the disadvantages?",
    change: "influence → the influence of peers",
    intro: "The influence of peers can shape how young people behave.",
    steps: [
      "Peer pressure can encourage more effective study habits.",
      "Teenagers often look to their classmates for approval.",
      "When classmates compare practice scores, students can see which study routines work and try them for themselves.",
      "A student who starts reviewing mistakes after each test may gradually improve their accuracy.",
      "This benefit is strongest when classmates share strategies instead of ranking one another.",
    ],
    other:
      "So sánh liên tục có thể gây tự ti. Hãy cân nhắc mức độ và thời gian tác động trước khi kết luận bên nào lớn hơn.",
    words:
      "seek affirmation · tìm kiếm sự công nhận | conform to social norms · tuân theo chuẩn mực xã hội | a sense of inadequacy · cảm giác tự ti",
  },
  {
    title: "Economic development",
    prompt:
      "Economic development can improve living standards in many countries, but some social values may be lost. Do the advantages outweigh the disadvantages?",
    change: "improve → improvements in / lose → the loss of",
    intro:
      "Improvements in living standards can come at the cost of shared social values.",
    steps: [
      "Economic growth can give households a more reliable income.",
      "In rural areas, work is often seasonal.",
      "As local businesses expand, they need permanent staff to process and distribute goods.",
      "A farming family with a year-round wage can keep paying school fees between harvests.",
      "For families facing financial insecurity, this gain may outweigh some changes to local customs.",
    ],
    other:
      "Nếu các hoạt động thương mại thay thế sinh hoạt cộng đồng, giá trị văn hóa nào có thể mất đi? So sánh khả năng phục hồi với lợi ích việc làm.",
    words:
      "generate employment opportunities · tạo việc làm | erode cultural identity · làm mai một bản sắc | at the cost of · đánh đổi bằng",
  },
  {
    title: "Music and stress",
    prompt:
      "Some people believe that the most important role of music is to help people cope with stress. To what extent do you agree or disagree?",
    change: "help people cope → helping people cope",
    intro:
      "Helping people cope with stress is often seen as the primary purpose of music.",
    steps: [
      "Music can provide an emotional outlet.",
      "People under pressure may find it difficult to describe what they feel.",
      "Hearing those feelings expressed in a song can make listeners feel understood.",
      "For example, a homesick student may feel less isolated after hearing a familiar song about leaving home.",
      "This explains why stress relief matters, although it need not be the main purpose of every musical experience.",
    ],
    other:
      "Đề hỏi vai trò quan trọng nhất. Hãy so sánh tác dụng giảm căng thẳng với khả năng gắn kết cộng đồng.",
    words:
      "alleviate stress · giảm căng thẳng | a soothing effect · tác dụng xoa dịu | foster compassion · nuôi dưỡng lòng trắc ẩn",
  },
];
export function Guide({ choose }) {
  const [index, set] = useState(0);
  const x = lessons[index];
  return (
    <>
      <p className="muted">
        Bài tập phỏng theo ghi chú The Forum Center · Tách riêng với kho đề thi
        FPT
      </p>
      <div className="tabs">
        {lessons.map((l, i) => (
          <button
            key={l.title}
            className={i === index ? "active" : ""}
            onClick={() => set(i)}
          >
            {l.title}
          </button>
        ))}
      </div>
      <p className="idea">{x.prompt}</p>
      <h3>1. Viết lại mở bài bằng cách đổi từ loại</h3>
      <p>
        Chọn động từ chính, chuyển thành danh từ hoặc V-ing rồi đặt cụm mới làm
        chủ ngữ. Đọc lại để kiểm tra chủ thể và mức độ khẳng định.
      </p>
      <h4>{x.change}</h4>
      <i>{x.intro}</i>
      <h3>2. Phát triển một ý theo CAR</h3>
      <p>
        Giải thích vì sao kết quả xuất hiện. Dùng ví dụ để minh họa một bước
        trong lập luận.
      </p>
      {x.steps.map((v, i) => (
        <div key={i}>
          <h4>
            {
              [
                "Topic sentence · Nêu một ý",
                "Context · Ai đang ở hoàn cảnh nào?",
                "Explanation · Điều gì tạo ra thay đổi?",
                "Result · Hệ quả cụ thể và ví dụ",
                "Link · Quay lại câu hỏi",
              ][i]
            }
          </h4>
          {v}
        </div>
      ))}
      <div className="note mt-4">{x.other}</div>
      <h3>3. Tự viết lại</h3>
      <p>
        Đóng ví dụ và viết lại bằng lời của bạn. Bắt đầu với câu đơn đúng ngữ
        pháp. Sau đó thử nối nguyên nhân và kết quả bằng “This, in turn, leads
        to…” hoặc diễn tả sự đánh đổi với “While X may…, it can also…”.
      </p>
      <div className="idea mt-3">
        {x.words.split(" | ").map((w) => (
          <p key={w}>{w}</p>
        ))}
      </div>
      <button
        className="primary"
        onClick={() => choose({ prompt: x.prompt, term: x.title })}
      >
        Luyện viết đề này
      </button>
    </>
  );
}
