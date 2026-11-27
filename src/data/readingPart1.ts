import type { ReadingPassage } from "./types"

export const READING_PART_1: ReadingPassage[] = [
  {
    id: "rp1-01",
    number: 1,
    title: "Bài đọc 01 — Holiday in Canada",
    instruction: "Read the passage. For gaps 1–5, choose A, B or C.",
    passage: `To: jackandnancy@onlinemail.org

Hi Jack and Nancy

How are you? Liz and I (1) ______ holiday in Canada! We’re in a small house about 20 km from town. It’s my cousin Karl’s house, but he’s in Toronto with his wife and their three (2) ______, so only Liz and I are here at the (3) ______. The house isn’t very big – it’s only got three rooms – but it’s very nice. It’s beautiful here and it’s very quiet. We (4) ______ a TV or a DVD player, so we read in the evenings. Luckily, we’ve got a lot of books! And we haven’t got a computer, but we can (5) ______ emails from our mobile. Where are you? Are you at home? Please write back to us.

Lots of love
Barry`,
    questions: [
      {
        id: "rp1-01-q1",
        number: 1,
        prompt: "Choose the correct answer for gap (1).",
        options: ["are on", "is on", "am on"],
        answer: 0,
        explanation: "Chủ ngữ số nhiều 'Liz and I' đi với động từ to be 'are' + cụm 'on holiday' (đang đi nghỉ mát).",
      },
      {
        id: "rp1-01-q2",
        number: 2,
        prompt: "Choose the correct answer for gap (2).",
        options: ["rooms", "books", "children"],
        answer: 2,
        explanation: "Ngữ cảnh gia đình: 'with his wife and their three children' (với vợ và ba người con của họ).",
      },
      {
        id: "rp1-01-q3",
        number: 3,
        prompt: "Choose the correct answer for gap (3).",
        options: ["home", "moment", "town"],
        answer: 1,
        explanation: "Cụm từ cố định 'at the moment' nghĩa là 'ngay lúc này / hiện tại'.",
      },
      {
        id: "rp1-01-q4",
        number: 4,
        prompt: "Choose the correct answer for gap (4).",
        options: ["haven’t got", "often watch", "sometimes buy"],
        answer: 0,
        explanation: "Vế sau là 'so we read in the evenings' (nên chúng tôi đọc sách vào buổi tối) → phía trước là không có TV: 'haven’t got'.",
      },
      {
        id: "rp1-01-q5",
        number: 5,
        prompt: "Choose the correct answer for gap (5).",
        options: ["wrote", "got", "send"],
        answer: 2,
        explanation: "Sau động từ khuyết thiếu 'can' cần động từ nguyên mẫu → 'send emails' (gửi email).",
      },
    ],
  },
  {
    id: "rp1-02",
    number: 2,
    title: "Bài đọc 02 — Hannah and Roy’s Daily Routine",
    instruction: "Read the passage. For gaps 1–5, choose A, B or C.",
    passage: `Hannah and Roy’s Daily Routine

We’re theatre (1) ______ and we live in New York. We get up at ten o’clock and have breakfast at home. After breakfast we phone our friends and then we have lunch at about three o’clock in a (2) ______.
We (3) ______ home at four o’clock and we start work at seven in the evening. We (4) ______ work at about eleven o’clock and we have dinner in a restaurant near the theatre.
We get home at about one o’clock in the morning and then we watch TV for an hour. We go to bed at about three o’clock in the morning and (5) ______ for about seven hours.`,
    questions: [
      {
        id: "rp1-02-q1",
        number: 1,
        prompt: "Choose the correct answer for gap (1).",
        options: ["parents", "actors", "friends"],
        answer: 1,
        explanation: "Cụm 'theatre actors' (diễn viên kịch sân khấu), phù hợp với lịch làm việc 7h tối đến 11h đêm gần nhà hát.",
      },
      {
        id: "rp1-02-q2",
        number: 2,
        prompt: "Choose the correct answer for gap (2).",
        options: ["café", "bed", "morning"],
        answer: 0,
        explanation: "Ăn trưa tại một quán cà phê/tiệm ăn: 'have lunch ... in a café'.",
      },
      {
        id: "rp1-02-q3",
        number: 3,
        prompt: "Choose the correct answer for gap (3).",
        options: ["watch", "sleep", "leave"],
        answer: 2,
        explanation: "Cụm 'leave home' (rời khỏi nhà) lúc 4 giờ để đi làm.",
      },
      {
        id: "rp1-02-q4",
        number: 4,
        prompt: "Choose the correct answer for gap (4).",
        options: ["phone", "finish", "watch"],
        answer: 1,
        explanation: "Đối lập với 'start work at seven' là 'finish work at about eleven' (tan làm lúc khoảng 11 giờ).",
      },
      {
        id: "rp1-02-q5",
        number: 5,
        prompt: "Choose the correct answer for gap (5).",
        options: ["sleep", "phone", "leave"],
        answer: 0,
        explanation: "'go to bed at about three ... and sleep for about seven hours' (đi ngủ và ngủ khoảng 7 tiếng).",
      },
    ],
  },
  {
    id: "rp1-03",
    number: 3,
    title: "Bài đọc 03 — Ray’s Family & Thanksgiving",
    instruction: "Read the passage. For gaps 1–5, choose A, B or C.",
    passage: `My name’s Ray and I live with my parents in Seattle, in the USA. My dad’s a doctor and my mum’s a (1) ______ of a shop. I (2) ______ her at the weekends. I’ve also got a brother, Peter, and a sister, Jeanette. Peter’s an (3) ______ – we sometimes see him on TV – and Jeanette’s at university. They live in California so we don’t see them very often, but they always come to (4) ______ us on Thanksgiving every year.
Thanksgiving is a very important (5) ______ in the USA. It’s always on the fourth Thursday in November and people usually go home to be with their families. In our house we always have a big traditional meal with turkey, corn, sweet potatoes – and pumpkin pie, of course!`,
    questions: [
      {
        id: "rp1-03-q1",
        number: 1,
        prompt: "Choose the correct answer for gap (1).",
        options: ["actor", "doctor", "manager"],
        answer: 2,
        explanation: "'a manager of a shop' (quản lý cửa hàng); hơn nữa mạo từ 'a' không đi với 'actor'.",
      },
      {
        id: "rp1-03-q2",
        number: 2,
        prompt: "Choose the correct answer for gap (2).",
        options: ["sometimes helping", "sometimes help", "sometimes helps"],
        answer: 1,
        explanation: "Thì hiện tại đơn với chủ ngữ 'I' dùng động từ nguyên mẫu 'help' → 'I sometimes help her'.",
      },
      {
        id: "rp1-03-q3",
        number: 3,
        prompt: "Choose the correct answer for gap (3).",
        options: ["actor", "doctor", "manager"],
        answer: 0,
        explanation: "Mạo từ 'an' + gợi ý 'we sometimes see him on TV' → 'an actor' (diễn viên).",
      },
      {
        id: "rp1-03-q4",
        number: 4,
        prompt: "Choose the correct answer for gap (4).",
        options: ["live", "see him", "visit"],
        answer: 2,
        explanation: "'come to visit us' (đến thăm chúng tôi) vào dịp Lễ Tạ Ơn.",
      },
      {
        id: "rp1-03-q5",
        number: 5,
        prompt: "Choose the correct answer for gap (5).",
        options: ["shop", "holiday", "meal"],
        answer: 1,
        explanation: "Lễ Tạ Ơn (Thanksgiving) là một ngày lễ rất quan trọng ('a very important holiday') ở Mỹ.",
      },
    ],
  },
  {
    id: "rp1-04",
    number: 4,
    title: "Bài đọc 04 — Gary’s Free Time",
    instruction: "Read the passage. For gaps 1–5, choose A, B or C.",
    passage: `Hi, my name’s Gary, and I live in Wimbledon, in London.
I (1) ______ a lot of sport and I often go swimming or go running in the week.
I always listen to the radio in the morning (2) ______ I go to work, and when I get home I usually play video games or listen to music.
On Saturday afternoons I often (3) ______ sport on TV and I sometimes go clubbing with my girlfriend in the evening.
Oh, and on Sunday mornings I go to the gym or play tennis and then in the afternoon I usually (4) ______. I take my bike to the park.
When I’m on holiday I don’t do any sport. I usually get up late and (5) ______ from the little library near our hotel – and I always take hundreds of photos!`,
    questions: [
      {
        id: "rp1-04-q1",
        number: 1,
        prompt: "Choose the correct answer for gap (1).",
        options: ["do", "go", "play"],
        answer: 0,
        explanation: "Cụm từ chuẩn trong tiếng Anh: 'do sport' / 'do a lot of sport' (chơi/tập thể thao). Đoạn cuối cũng xác nhận: 'I don’t do any sport'.",
      },
      {
        id: "rp1-04-q2",
        number: 2,
        prompt: "Choose the correct answer for gap (2).",
        options: ["in", "on", "before"],
        answer: 2,
        explanation: "Liên từ 'before' nối với mệnh đề 'I go to work' (trước khi tôi đi làm).",
      },
      {
        id: "rp1-04-q3",
        number: 3,
        prompt: "Choose the correct answer for gap (3).",
        options: ["take", "watch", "listen"],
        answer: 1,
        explanation: "Cụm 'watch sport on TV' (xem thể thao trên TV).",
      },
      {
        id: "rp1-04-q4",
        number: 4,
        prompt: "Choose the correct answer for gap (4).",
        options: ["go cycling", "watch a film", "read at home"],
        answer: 0,
        explanation: "Câu tiếp theo giải thích: 'I take my bike to the park' → 'go cycling' (đi đạp xe).",
      },
      {
        id: "rp1-04-q5",
        number: 5,
        prompt: "Choose the correct answer for gap (5).",
        options: ["go running", "play tennis", "read lots of books"],
        answer: 2,
        explanation: "Cụm sau là 'from the little library near our hotel' (từ thư viện nhỏ gần khách sạn) → 'read lots of books'.",
      },
    ],
  },
  {
    id: "rp1-05",
    number: 5,
    title: "Bài đọc 05 — Joanne Carling’s Daily Routine",
    instruction: "Read the passage. For gaps 1–5, choose A, B or C.",
    passage: `Joanne Carling’s Daily Routine

Joanne Carling is a (1) ______ and she works for News World, a TV news channel. Joanne doesn't have a typical daily (2) ______. She starts work at midnight and she finishes at six in the morning.
“I usually go to bed at about two in the afternoon,” says Joanne, “and I get up at nine in the evening. Then I have ‘breakfast’ and I usually get to work at about ten o’clock.”
She doesn't have anything to (3) ______ at work, but she always has a big meal when she gets home.
The morning is her free time and she usually (4) ______ DVDs or she does some sport.
“I like my job very much,” says Joanne. “But my friends don't like it at all because they (5) ______ see me!”`,
    questions: [
      {
        id: "rp1-05-q1",
        number: 1,
        prompt: "Choose the correct answer for gap (1).",
        options: ["routine", "journalist", "meal"],
        answer: 1,
        explanation: "Cô ấy làm việc cho kênh tin tức TV News World → nghề nghiệp là 'journalist' (nhà báo).",
      },
      {
        id: "rp1-05-q2",
        number: 2,
        prompt: "Choose the correct answer for gap (2).",
        options: ["routine", "channel", "midnight"],
        answer: 0,
        explanation: "Cụm 'daily routine' (thói quen/lịch sinh hoạt hằng ngày), khớp với tiêu đề bài đọc.",
      },
      {
        id: "rp1-05-q3",
        number: 3,
        prompt: "Choose the correct answer for gap (3).",
        options: ["watches", "works", "eat"],
        answer: 2,
        explanation: "Cấu trúc 'have anything to + V nguyên mẫu' và đối lập với 'a big meal' → 'anything to eat' (không ăn gì ở chỗ làm).",
      },
      {
        id: "rp1-05-q4",
        number: 4,
        prompt: "Choose the correct answer for gap (4).",
        options: ["watching", "watches", "watch"],
        answer: 1,
        explanation: "Hiện tại đơn với chủ ngữ ngôi thứ ba số ít 'she' + 'usually' → 'watches'.",
      },
      {
        id: "rp1-05-q5",
        number: 5,
        prompt: "Choose the correct answer for gap (5).",
        options: ["never", "always", "usually"],
        answer: 0,
        explanation: "Bạn bè cô ấy không thích công việc đó vì giờ giấc lệch nhau nên họ không bao giờ gặp cô ấy: 'never see me'.",
      },
    ],
  },
  {
    id: "rp1-06",
    number: 6,
    title: "Bài đọc 06 — Meeting Penny in Miami",
    instruction: "Read the passage. For gaps 1–5, choose A, B or C.",
    passage: `When I was thirteen my best friend was Andy. We (1) ______ in the same class at school. Ten years (2) ______, in 1994, Andy and I were on holiday in Miami, in the USA.
One evening (3) ______ a party in our hotel. There weren't any other English people at the party – they were all (4) ______. Everyone there came from the USA except us. There was one very beautiful woman at the party called Penny. She wasn't very friendly at first – but two years later we were husband and wife!
Our son, Jason, (5) ______ four years later in Bristol, where we live now. It was his thirteenth birthday yesterday!`,
    questions: [
      {
        id: "rp1-06-q1",
        number: 1,
        prompt: "Choose the correct answer for gap (1).",
        options: ["was", "is", "were"],
        answer: 2,
        explanation: "Quá khứ đơn với chủ ngữ số nhiều 'We' → 'were'.",
      },
      {
        id: "rp1-06-q2",
        number: 2,
        prompt: "Choose the correct answer for gap (2).",
        options: ["latest", "later", "late"],
        answer: 1,
        explanation: "Cụm thời gian 'Ten years later' (mười năm sau đó).",
      },
      {
        id: "rp1-06-q3",
        number: 3,
        prompt: "Choose the correct answer for gap (3).",
        options: ["there was", "there were", "there are"],
        answer: 0,
        explanation: "Quá khứ đơn + danh từ số ít 'a party' → 'there was'.",
      },
      {
        id: "rp1-06-q4",
        number: 4,
        prompt: "Choose the correct answer for gap (4).",
        options: ["French", "Italian", "American"],
        answer: 2,
        explanation: "Câu tiếp theo giải thích: 'Everyone there came from the USA except us' → 'American'.",
      },
      {
        id: "rp1-06-q5",
        number: 5,
        prompt: "Choose the correct answer for gap (5).",
        options: ["left school", "was born", "got married"],
        answer: 1,
        explanation: "Bốn năm sau khi cưới, con trai Jason chào đời ở Bristol → 'was born'.",
      },
    ],
  },
  {
    id: "rp1-07",
    number: 7,
    title: "Bài đọc 07 — Arnold Schwarzenegger",
    instruction: "Read the passage. For gaps 1–5, choose A, B or C.",
    passage: `Arnold Schwarzenegger

Arnold Schwarzenegger (1) ______ in Austria on July 30th 1947. He moved to the USA when he was 21. He (2) ______ business at the University of Wisconsin and he also wanted to be an actor.
He made the first Terminator (3) ______, directed by James Cameron, in 1984 and Terminator 2: Judgement Day in 1991. He was also in the third Terminator film: Terminator 3: Rise of the Machines in 2003.
Then he became a politician and he (4) ______ the governor (the leader) of California from 2003 to 2011. Arnold met TV journalist Maria Shriver in 1977 and they (5) ______ in 1986. Their friends and families came to the wedding.`,
    questions: [
      {
        id: "rp1-07-q1",
        number: 1,
        prompt: "Choose the correct answer for gap (1).",
        options: ["was born", "were born", "born"],
        answer: 0,
        explanation: "Chủ ngữ số ít 'Arnold Schwarzenegger' + thì quá khứ đơn bị động → 'was born'.",
      },
      {
        id: "rp1-07-q2",
        number: 2,
        prompt: "Choose the correct answer for gap (2).",
        options: ["study", "studying", "studied"],
        answer: 2,
        explanation: "Kể lại tiểu sử trong quá khứ → quá khứ đơn 'studied'.",
      },
      {
        id: "rp1-07-q3",
        number: 3,
        prompt: "Choose the correct answer for gap (3).",
        options: ["politician", "film", "actor"],
        answer: 1,
        explanation: "'the first Terminator film, directed by James Cameron' (bộ phim Terminator đầu tiên). Câu sau cũng nhắc 'the third Terminator film'.",
      },
      {
        id: "rp1-07-q4",
        number: 4,
        prompt: "Choose the correct answer for gap (4).",
        options: ["was", "were", "be"],
        answer: 0,
        explanation: "Quá khứ đơn với chủ ngữ số ít 'he' (từ năm 2003 đến 2011) → 'was'.",
      },
      {
        id: "rp1-07-q5",
        number: 5,
        prompt: "Choose the correct answer for gap (5).",
        options: ["met for the first time", "started school", "got married"],
        answer: 2,
        explanation: "Câu tiếp theo: 'Their friends and families came to the wedding' → 'got married' (kết hôn).",
      },
    ],
  },
  {
    id: "rp1-08",
    number: 8,
    title: "Bài đọc 08 — Sigourney Weaver",
    instruction: "Read the passage. For gaps 1–5, choose A, B or C.",
    passage: `Sigourney Weaver

Susan Weaver (1) ______ on October 8th 1949 in New York City. She changed her name to Sigourney Weaver when she was a teenager.
She (2) ______ English books at Stanford University and acting in New York. She became (3) ______ in 1979 when she played Ellen Ripley in Alien. Soon people around the world knew her name.
She made three more Alien (4) ______ – Aliens, directed by James Cameron, Alien 3 and Alien: Resurrection.
Sigourney married another director, Jim Simpson, in 1984 and they have one (5) ______.`,
    questions: [
      {
        id: "rp1-08-q1",
        number: 1,
        prompt: "Choose the correct answer for gap (1).",
        options: ["born", "was born", "were born"],
        answer: 1,
        explanation: "Chủ ngữ số ít 'Susan Weaver' → 'was born' (được sinh ra).",
      },
      {
        id: "rp1-08-q2",
        number: 2,
        prompt: "Choose the correct answer for gap (2).",
        options: ["studied", "study", "studying"],
        answer: 0,
        explanation: "Hành động đã xảy ra trong quá khứ → quá khứ đơn 'studied'.",
      },
      {
        id: "rp1-08-q3",
        number: 3,
        prompt: "Choose the correct answer for gap (3).",
        options: ["bored", "afraid", "famous"],
        answer: 2,
        explanation: "Câu sau giải thích: 'Soon people around the world knew her name' → 'became famous' (trở nên nổi tiếng).",
      },
      {
        id: "rp1-08-q4",
        number: 4,
        prompt: "Choose the correct answer for gap (4).",
        options: ["songs", "films", "books"],
        answer: 1,
        explanation: "Liệt kê các bộ phim (Aliens, directed by James Cameron...) → 'films'.",
      },
      {
        id: "rp1-08-q5",
        number: 5,
        prompt: "Choose the correct answer for gap (5).",
        options: ["child", "children", "childs"],
        answer: 0,
        explanation: "Số đếm 'one' đi với danh từ số ít 'child' ('children' là số nhiều, 'childs' sai chính tả).",
      },
    ],
  },
  {
    id: "rp1-09",
    number: 9,
    title: "Bài đọc 09 — Saturday 14th October",
    instruction: "Read the passage. For gaps 1–5, choose A, B or C.",
    passage: `Saturday 14th October

I stayed in (1) ______ until nine thirty and then I (2) ______ the house and did the washing. David (3) ______ in the morning. By lunchtime, the car was clean again. We went for a walk (4) ______ in the afternoon.
We took some bread and cheese with us and ate by the river. On the way back, we stopped to talk to an old school friend. David was very tired when we got home, so he went to bed. In the evening I went to the cinema with Katy and we had a great time. Bed at (5) ______.`,
    questions: [
      {
        id: "rp1-09-q1",
        number: 1,
        prompt: "Choose the correct answer for gap (1).",
        options: ["cinema", "walk", "bed"],
        answer: 2,
        explanation: "Cụm từ cố định 'stay in bed' (nằm trên giường / ngủ nướng) đến 9h30 sáng.",
      },
      {
        id: "rp1-09-q2",
        number: 2,
        prompt: "Choose the correct answer for gap (2).",
        options: ["went", "cleaned", "stayed"],
        answer: 1,
        explanation: "Cụm 'cleaned the house' (dọn dẹp nhà cửa), song song với 'did the washing'.",
      },
      {
        id: "rp1-09-q3",
        number: 3,
        prompt: "Choose the correct answer for gap (3).",
        options: ["washed the car", "cooked breakfast", "bought a bike"],
        answer: 0,
        explanation: "Câu kế tiếp: 'By lunchtime, the car was clean again' → David 'washed the car'.",
      },
      {
        id: "rp1-09-q4",
        number: 4,
        prompt: "Choose the correct answer for gap (4).",
        options: ["until", "with", "together"],
        answer: 2,
        explanation: "Trạng từ 'together' (cùng nhau): 'We went for a walk together in the afternoon.'",
      },
      {
        id: "rp1-09-q5",
        number: 5,
        prompt: "Choose the correct answer for gap (5).",
        options: ["morning", "midnight", "afternoon"],
        answer: 1,
        explanation: "Giới từ 'at' + thời điểm đi ngủ sau khi xem phim buổi tối → 'at midnight' (lúc nửa đêm).",
      },
    ],
  },
  {
    id: "rp1-10",
    number: 10,
    title: "Bài đọc 10 — Sunday 15th October",
    instruction: "Read the passage. For gaps 1–5, choose A, B or C.",
    passage: `Sunday 15th October

I (1) ______ for a run in the morning, but David had a bad cold, so he (2) ______ at home and watched TV. I went to my parents’ house for lunch and then in the afternoon I (3) ______ a long email to our son, Harry – he’s in South America (4) ______. He is staying there this week and coming home on Friday.
He likes to hear about our weekends, so I told him about lunch and sent him a photo of his grandparents. In the evening I did my Spanish homework and wrote a (5) ______ for work. Then I watched a DVD with David before bed. Why are there only two days in a weekend?!`,
    questions: [
      {
        id: "rp1-10-q1",
        number: 1,
        prompt: "Choose the correct answer for gap (1).",
        options: ["went", "stayed", "watched"],
        answer: 0,
        explanation: "Cụm động từ 'go for a run' chia quá khứ đơn → 'went for a run' (đi chạy bộ).",
      },
      {
        id: "rp1-10-q2",
        number: 2,
        prompt: "Choose the correct answer for gap (2).",
        options: ["wrote", "had", "stayed"],
        answer: 2,
        explanation: "Cụm 'stayed at home' (ở nhà) vì bị cảm nặng.",
      },
      {
        id: "rp1-10-q3",
        number: 3,
        prompt: "Choose the correct answer for gap (3).",
        options: ["stayed", "wrote", "went"],
        answer: 1,
        explanation: "'wrote a long email to our son' (viết một bức email dài cho con trai).",
      },
      {
        id: "rp1-10-q4",
        number: 4,
        prompt: "Choose the correct answer for gap (4).",
        options: ["at the moment", "every winter", "next summer"],
        answer: 0,
        explanation: "Câu sau nói 'He is staying there this week' → hiện tại cậu ấy đang ở Nam Mỹ: 'at the moment'.",
      },
      {
        id: "rp1-10-q5",
        number: 5,
        prompt: "Choose the correct answer for gap (5).",
        options: ["run", "cold", "report"],
        answer: 2,
        explanation: "'wrote a report for work' (viết một bản báo cáo cho công việc).",
      },
    ],
  },
  {
    id: "rp1-11",
    number: 11,
    title: "Bài đọc 11 — A Weekend in Paris",
    instruction: "Read the passage. For gaps 1–5, choose A, B or C.",
    passage: `To: ellenroberts99@gomail.net

Hi Ellen,

Last weekend we went to Paris! It was amazing! We (1) ______ first class on the plane and stayed in a very beautiful hotel by the River Seine.
On Saturday afternoon we walked (2) ______ the city and went to the Louvre Museum. (3) ______ in the evening we went to a classical concert – it was very good.
On Sunday we had breakfast by the river and it was very romantic. In the afternoon we went up the Eiffel Tower. When we (4) ______ at the top Phil asked me to marry him! I said yes, of course!
Then we had dinner in a (5) ______ where the waiter brought us some French food. We arrived back in London at about midnight. It was a fantastic weekend!

Speak soon,
Ruth`,
    questions: [
      {
        id: "rp1-11-q1",
        number: 1,
        prompt: "Choose the correct answer for gap (1).",
        options: ["travelling", "travelled", "travel"],
        answer: 1,
        explanation: "Kể về 'Last weekend' → thì quá khứ đơn 'travelled', song song với 'and stayed'.",
      },
      {
        id: "rp1-11-q2",
        number: 2,
        prompt: "Choose the correct answer for gap (2).",
        options: ["around", "on", "at"],
        answer: 0,
        explanation: "Cụm 'walk around the city' (đi dạo quanh thành phố).",
      },
      {
        id: "rp1-11-q3",
        number: 3,
        prompt: "Choose the correct answer for gap (3).",
        options: ["First", "Yesterday morning", "Then"],
        answer: 2,
        explanation: "Tiếp nối hoạt động buổi chiều thứ Bảy sang buổi tối: 'Then in the evening...' (Sau đó vào buổi tối...).",
      },
      {
        id: "rp1-11-q4",
        number: 4,
        prompt: "Choose the correct answer for gap (4).",
        options: ["be", "were", "was"],
        answer: 1,
        explanation: "Quá khứ đơn với chủ ngữ số nhiều 'we' → 'were'.",
      },
      {
        id: "rp1-11-q5",
        number: 5,
        prompt: "Choose the correct answer for gap (5).",
        options: ["wonderful restaurant", "small shop", "quiet garden"],
        answer: 0,
        explanation: "Vế sau có 'where the waiter brought us some French food' (nơi người bồi bàn mang đồ ăn Pháp) → 'wonderful restaurant'.",
      },
    ],
  },
  {
    id: "rp1-12",
    number: 12,
    title: "Bài đọc 12 — Lorna and Polly",
    instruction: "Read the passage. For gaps 1–5, choose A, B or C.",
    passage: `Lorna and Polly (1) ______ both sales assistants in London, and they work in different places. They don't work in (2) ______ shop. Polly works in a shoe shop and Lorna works in a bookshop.
In their free time they read a lot. Lorna thinks games with a ball are boring. She never watches or plays them. She (3) ______ sport, but Polly plays tennis a lot and she watches sport on TV.
(4) ______ the weekend Lorna doesn't stay in London. She goes to see her parents in Bath. Polly doesn't visit her parents very often (5) ______ they don't live in England.`,
    questions: [
      {
        id: "rp1-12-q1",
        number: 1,
        prompt: "Choose the correct answer for gap (1).",
        options: ["is", "am", "are"],
        answer: 2,
        explanation: "Chủ ngữ số nhiều 'Lorna and Polly' đi với động từ 'are'.",
      },
      {
        id: "rp1-12-q2",
        number: 2,
        prompt: "Choose the correct answer for gap (2).",
        options: ["the biggest", "the same", "a busy"],
        answer: 1,
        explanation: "Câu trước nói 'work in different places' và câu sau nêu 2 cửa hàng khác nhau → 'They don't work in the same shop'.",
      },
      {
        id: "rp1-12-q3",
        number: 3,
        prompt: "Choose the correct answer for gap (3).",
        options: ["doesn't like", "often watches", "always plays"],
        answer: 0,
        explanation: "Lorna thấy thể thao nhàm chán và không bao giờ xem hay chơi → 'She doesn't like sport'.",
      },
      {
        id: "rp1-12-q4",
        number: 4,
        prompt: "Choose the correct answer for gap (4).",
        options: ["Of", "To", "At"],
        answer: 2,
        explanation: "Cụm giới từ chuẩn tiếng Anh-Anh: 'At the weekend' (vào dịp cuối tuần).",
      },
      {
        id: "rp1-12-q5",
        number: 5,
        prompt: "Choose the correct answer for gap (5).",
        options: ["and", "because", "but"],
        answer: 1,
        explanation: "Chỉ nguyên nhân tại sao Polly ít thăm bố mẹ: 'because they don't live in England' (bởi vì họ không sống ở Anh).",
      },
    ],
  },
  {
    id: "rp1-13",
    number: 13,
    title: "Bài đọc 13 — Thirteenth Birthday in Bristol",
    instruction: "Read the passage. For gaps 1–5, choose A, B or C.",
    passage: `I live in Bristol (1) ______ my parents and my sister. It (2) ______ my thirteenth birthday yesterday and (3) ______ a big party at our house. About thirty people were here, and we were lucky because it was a very hot day. I was happy because my granddad was here from Liverpool. There were only two things wrong. My best friend Robert wasn’t here (4) ______ he was ill. And my two brothers (5) ______ here because they’re in the USA. After lunch, my sister put some music on and we played games in the garden. It was a fantastic party!`,
    questions: [
      {
        id: "rp1-13-q1",
        number: 1,
        prompt: "Choose the correct answer for gap (1).",
        options: ["with", "to", "at"],
        answer: 0,
        explanation: "Cấu trúc 'live with someone' (sống cùng với ai đó).",
      },
      {
        id: "rp1-13-q2",
        number: 2,
        prompt: "Choose the correct answer for gap (2).",
        options: ["were", "is", "was"],
        answer: 2,
        explanation: "Có 'yesterday' (hôm qua) + chủ ngữ số ít 'It' → quá khứ đơn 'was'.",
      },
      {
        id: "rp1-13-q3",
        number: 3,
        prompt: "Choose the correct answer for gap (3).",
        options: ["there are", "there was", "there were"],
        answer: 1,
        explanation: "Quá khứ đơn + danh từ số ít 'a big party' → 'there was'.",
      },
      {
        id: "rp1-13-q4",
        number: 4,
        prompt: "Choose the correct answer for gap (4).",
        options: ["because", "but", "and"],
        answer: 0,
        explanation: "Giải thích lý do Robert không có mặt: 'because he was ill' (vì cậu ấy bị ốm).",
      },
      {
        id: "rp1-13-q5",
        number: 5,
        prompt: "Choose the correct answer for gap (5).",
        options: ["arrived late", "stayed all day", "weren’t"],
        answer: 2,
        explanation: "Họ đang ở Mỹ nên họ không có mặt ở đây: 'my two brothers weren’t here'.",
      },
    ],
  },
  {
    id: "rp1-14",
    number: 14,
    title: "Bài đọc 14 — Birthday Party in 1987",
    instruction: "Read the passage. For gaps 1–5, choose A, B or C.",
    passage: `I (1) ______ in Liverpool in 1974 and I was thirteen in 1987. Our house (2) ______ very big, and there was no room for all my friends, so my party was at my (3) ______ house.
My parents helped me carry the food there in the morning. I put my favourite music on and waited by the door for my friends. The house was cold and the food wasn't very nice. Only about twelve people (4) ______ at the party and there weren't any girls my age. (5) ______ the party was a bit boring.`,
    questions: [
      {
        id: "rp1-14-q1",
        number: 1,
        prompt: "Choose the correct answer for gap (1).",
        options: ["born", "was born", "were born"],
        answer: 1,
        explanation: "Chủ ngữ 'I' dùng 'was born' (tôi sinh ra ở Liverpool năm 1974).",
      },
      {
        id: "rp1-14-q2",
        number: 2,
        prompt: "Choose the correct answer for gap (2).",
        options: ["wasn't", "was", "looked"],
        answer: 0,
        explanation: "Vế sau nói 'and there was no room for all my friends' (không đủ chỗ) → nhà không lớn lắm: 'wasn't'.",
      },
      {
        id: "rp1-14-q3",
        number: 3,
        prompt: "Choose the correct answer for gap (3).",
        options: ["grandparents", "grandparent", "grandparents'"],
        answer: 2,
        explanation: "Sở hữu cách của danh từ số nhiều tận cùng bằng -s: 'my grandparents' house' (nhà của ông bà tôi).",
      },
      {
        id: "rp1-14-q4",
        number: 4,
        prompt: "Choose the correct answer for gap (4).",
        options: ["is", "were", "was"],
        answer: 1,
        explanation: "Chủ ngữ số nhiều 'twelve people' ở quá khứ đơn → 'were'.",
      },
      {
        id: "rp1-14-q5",
        number: 5,
        prompt: "Choose the correct answer for gap (5).",
        options: ["So", "Because", "But"],
        answer: 0,
        explanation: "Chỉ kết quả của các sự việc trước đó (nhà lạnh, đồ ăn dở, ít khách) → 'So' (Vì vậy bữa tiệc hơi chán).",
      },
    ],
  },
  {
    id: "rp1-15",
    number: 15,
    title: "Bài đọc 15 — A Weekend in Krakow",
    instruction: "Read the passage. For gaps 1–5, choose A, B or C.",
    passage: `I won a weekend for two in Krakow, in Poland. I went with my girlfriend, Olivia, and we (1) ______ in a very nice hotel by the river. The rooms were really comfortable and the people were very friendly.
On Saturday we (2) ______ in the Old Town. It was quite crowded, but all the shops and buildings (3) ______ really interesting. We wanted to visit Wawel Castle, but a lot of people were waiting, so we had lunch instead.
In the evening we went (4) ______ to the hotel and had dinner in the restaurant. It was very busy, but the food was fantastic!
Then on Sunday I asked Olivia to marry me – and she said yes! We were very happy when we got home. It was a (5) ______ weekend in a beautiful city!`,
    questions: [
      {
        id: "rp1-15-q1",
        number: 1,
        prompt: "Choose the correct answer for gap (1).",
        options: ["stay", "staying", "stayed"],
        answer: 2,
        explanation: "Quá khứ đơn nối tiếp 'I went with my girlfriend... and we stayed'.",
      },
      {
        id: "rp1-15-q2",
        number: 2,
        prompt: "Choose the correct answer for gap (2).",
        options: ["go for a walk", "went for a walk", "went for walk"],
        answer: 1,
        explanation: "Quá khứ đơn của cụm chuẩn 'go for a walk' (phải có mạo từ 'a') → 'went for a walk'.",
      },
      {
        id: "rp1-15-q3",
        number: 3,
        prompt: "Choose the correct answer for gap (3).",
        options: ["were", "was", "is"],
        answer: 0,
        explanation: "Chủ ngữ số nhiều 'all the shops and buildings' ở quá khứ đơn → 'were'.",
      },
      {
        id: "rp1-15-q4",
        number: 4,
        prompt: "Choose the correct answer for gap (4).",
        options: ["up", "away", "back"],
        answer: 2,
        explanation: "Cụm 'go back to the hotel' (quay trở lại khách sạn) vào buổi tối.",
      },
      {
        id: "rp1-15-q5",
        number: 5,
        prompt: "Choose the correct answer for gap (5).",
        options: ["boring", "wonderful", "terrible"],
        answer: 1,
        explanation: "Toàn bài mang sắc thái tích cực, cầu hôn thành công và rất hạnh phúc → 'wonderful' (tuyệt vời).",
      },
    ],
  },
  {
    id: "rp1-16",
    number: 16,
    title: "Bài đọc 16 — A Terrible Weekend in Cardiff",
    instruction: "Read the passage. For gaps 1–5, choose A, B or C.",
    passage: `I'm not usually very lucky, but last year I won a weekend for two in Cardiff. I went with my boyfriend, Craig. I was really excited because I love Wales, but the hotel was really (1) ______. It was in a poor part of town and the rooms (2) ______ very small and quite noisy.
On Saturday we (3) ______ the hotel because it was too cold. Craig watched sport on TV all day. I had nothing to do, so I was really (4) ______! We had dinner in the hotel, but the restaurant was quite dirty and the food was bad.
I went to bed early, (5) ______ Craig stayed up and talked to the woman at the hotel desk for hours. She was very young and friendly – too friendly!
On Sunday Craig left me and went away with her. It was a terrible weekend!`,
    questions: [
      {
        id: "rp1-16-q1",
        number: 1,
        prompt: "Choose the correct answer for gap (1).",
        options: ["awful", "excited", "friendly"],
        answer: 0,
        explanation: "Liên từ 'but' đối lập với 'really excited', câu sau mô tả phòng nhỏ và ồn → 'awful' (tồi tệ).",
      },
      {
        id: "rp1-16-q2",
        number: 2,
        prompt: "Choose the correct answer for gap (2).",
        options: ["was", "is", "were"],
        answer: 2,
        explanation: "Chủ ngữ số nhiều 'the rooms' ở quá khứ đơn → 'were'.",
      },
      {
        id: "rp1-16-q3",
        number: 3,
        prompt: "Choose the correct answer for gap (3).",
        options: ["doesn’t leave", "didn't leave", "didn’t left"],
        answer: 1,
        explanation: "Phủ định quá khứ đơn: 'didn't + V nguyên mẫu' → 'didn't leave' (không rời khỏi khách sạn).",
      },
      {
        id: "rp1-16-q4",
        number: 4,
        prompt: "Choose the correct answer for gap (4).",
        options: ["bored", "pleased", "excited"],
        answer: 0,
        explanation: "'I had nothing to do, so I was really bored' (không có gì để làm nên rất chán).",
      },
      {
        id: "rp1-16-q5",
        number: 5,
        prompt: "Choose the correct answer for gap (5).",
        options: ["because", "so", "but"],
        answer: 2,
        explanation: "Đối lập giữa 'went to bed early' (đi ngủ sớm) và 'stayed up' (thức khuya) → dùng 'but'.",
      },
    ],
  },
  {
    id: "rp1-17",
    number: 17,
    title: "Bài đọc 17 — Couple Found at Sea",
    instruction: "Read the passage. For gaps 1–5, choose A, B or C.",
    passage: `COUPLE FOUND AT SEA

Bill and Nancy Potter, the 80-year-old British couple who were missing at sea, are now safe. A helicopter found them a hundred miles from the Australian coast and took them to a (1) ______ in Sydney.
“The weather was beautiful when we left New Zealand,” said Nancy. “But when we were about a hundred and fifty miles from Sydney (2) ______ a terrible storm. Many things on the boat were broken. Things were really bad and we (3) ______ use the radio because it was broken too. All we could do was wait for help. We (4) ______ very happy to see the helicopter. Those people saved our (5) ______”`,
    questions: [
      {
        id: "rp1-17-q1",
        number: 1,
        prompt: "Choose the correct answer for gap (1).",
        options: ["boat", "hospital", "coast"],
        answer: 1,
        explanation: "Trực thăng cứu hộ đưa cặp vợ chồng 80 tuổi mất tích trên biển đến bệnh viện ('a hospital in Sydney').",
      },
      {
        id: "rp1-17-q2",
        number: 2,
        prompt: "Choose the correct answer for gap (2).",
        options: ["there was", "there were", "there are"],
        answer: 0,
        explanation: "Quá khứ đơn + danh từ số ít 'a terrible storm' → 'there was'.",
      },
      {
        id: "rp1-17-q3",
        number: 3,
        prompt: "Choose the correct answer for gap (3).",
        options: ["could", "can", "couldn't"],
        answer: 2,
        explanation: "Vì radio bị hỏng ('because it was broken too') nên họ không thể dùng ở quá khứ → 'couldn't'.",
      },
      {
        id: "rp1-17-q4",
        number: 4,
        prompt: "Choose the correct answer for gap (4).",
        options: ["is", "were", "was"],
        answer: 1,
        explanation: "Chủ ngữ số nhiều 'We' ở quá khứ đơn → 'were'.",
      },
      {
        id: "rp1-17-q5",
        number: 5,
        prompt: "Choose the correct answer for gap (5).",
        options: ["lives.", "live.", "life."],
        answer: 0,
        explanation: "Tính từ sở hữu số nhiều 'our' (2 người) + danh từ số nhiều của 'life' → 'lives' ('saved our lives': cứu mạng chúng tôi).",
      },
    ],
  },
  {
    id: "rp1-18",
    number: 18,
    title: "Bài đọc 18 — Hello from Italy",
    instruction: "Read the passage. For gaps 1–5, choose A, B or C.",
    passage: `From: James
To: Liz
Subject: Hello from Italy

Hi Liz,
My family and I are on holiday in Italy (1) ______ a week. We’re staying in a little town near the sea. The hotel owners are from Italy, like most people in the town. The (2) ______ people we’ve met here are very friendly.
Our hotel is great. (3) ______ a gym downstairs and a big swimming pool. I swim before dinner. We eat after eight o’clock. The pasta is good, but I (4) ______ pizza. I order a different one almost every evening!
I hope you are (5) ______ your holiday, too. Write soon!

Love,
James`,
    questions: [
      {
        id: "rp1-18-q1",
        number: 1,
        prompt: "Choose the correct answer for gap (1).",
        options: ["at", "on", "for"],
        answer: 2,
        explanation: "Khoảng thời gian 'a week' đi với giới từ 'for' ('for a week': trong một tuần).",
      },
      {
        id: "rp1-18-q2",
        number: 2,
        prompt: "Choose the correct answer for gap (2).",
        options: ["French", "Italian", "German"],
        answer: 1,
        explanation: "Đang đi nghỉ ở Ý ('in Italy') và hầu hết dân thị trấn là người Ý → 'The Italian people'.",
      },
      {
        id: "rp1-18-q3",
        number: 3,
        prompt: "Choose the correct answer for gap (3).",
        options: ["There is", "There are", "There be"],
        answer: 0,
        explanation: "Danh từ đứng ngay sau là số ít 'a gym' nên dùng 'There is'.",
      },
      {
        id: "rp1-18-q4",
        number: 4,
        prompt: "Choose the correct answer for gap (4).",
        options: ["never eat", "dislike", "usually have"],
        answer: 2,
        explanation: "Câu sau nói 'I order a different one almost every evening!' → tôi thường ăn pizza: 'usually have'.",
      },
      {
        id: "rp1-18-q5",
        number: 5,
        prompt: "Choose the correct answer for gap (5).",
        options: ["enjoyed", "enjoying", "enjoy"],
        answer: 1,
        explanation: "Thì hiện tại tiếp diễn 'you are + V-ing' → 'enjoying your holiday'.",
      },
    ],
  },
  {
    id: "rp1-19",
    number: 19,
    title: "Bài đọc 19 — Jack’s New School",
    instruction: "Read the passage. For gaps 1–5, choose A, B or C.",
    passage: `Hi Manny,
Thanks for your (1) ______ and the photos you sent with it! I miss everyone at my old school.
I really don’t like maths at my new school. The other students learned a lot last year, and our exam is next week. I (2) ______ I can pass it. Sometimes I don’t even understand the teacher’s questions.
I still (3) ______ got any friends here. Everyone (4) ______ got a group of friends already. Luckily, I have my phone, so I (5) ______ games during the breaks.

Write soon,
Jack`,
    questions: [
      {
        id: "rp1-19-q1",
        number: 1,
        prompt: "Choose the correct answer for gap (1).",
        options: ["email", "exam", "teacher"],
        answer: 0,
        explanation: "'Thanks for your email and the photos you sent with it!' (Cảm ơn email và những bức ảnh bạn đính kèm).",
      },
      {
        id: "rp1-19-q2",
        number: 2,
        prompt: "Choose the correct answer for gap (2).",
        options: ["can tell", "am sure", "don’t think"],
        answer: 2,
        explanation: "Jack không thích toán và đôi khi còn không hiểu câu hỏi của giáo viên → 'I don’t think I can pass it' (Tôi không nghĩ mình có thể qua môn).",
      },
      {
        id: "rp1-19-q3",
        number: 3,
        prompt: "Choose the correct answer for gap (3).",
        options: ["have", "haven’t", "have already"],
        answer: 1,
        explanation: "Có từ 'any' trong câu phủ định và ngữ cảnh cô đơn → 'haven’t got any friends'.",
      },
      {
        id: "rp1-19-q4",
        number: 4,
        prompt: "Choose the correct answer for gap (4).",
        options: ["has", "have", "having"],
        answer: 0,
        explanation: "Đại từ bất định 'Everyone' luôn chia động từ số ít → 'Everyone has got'.",
      },
      {
        id: "rp1-19-q5",
        number: 5,
        prompt: "Choose the correct answer for gap (5).",
        options: ["can plays", "can playing", "can play"],
        answer: 2,
        explanation: "Sau 'can' là động từ nguyên mẫu không chia → 'can play'.",
      },
    ],
  },
  {
    id: "rp1-20",
    number: 20,
    title: "Bài đọc 20 — Cousins from Australia",
    instruction: "Read the passage. For gaps 1–5, choose A, B or C.",
    passage: `Hi Lizzy,
How are you?
I’m really happy because some family from Australia are staying (1) ______ us at the moment. I last saw them when they were here on holiday. My cousins are called Ethan (2) ______ Grace. We are having (3) ______ great time together – except they’re on holiday, and I’m at school! In Australia, it’s their summer holiday now.
I’d like to invite some of my friends (4) ______ meet them at my house on Saturday afternoon.
(5) ______ you come then? I hope so!
Let me know.

Love,
Daisy`,
    questions: [
      {
        id: "rp1-20-q1",
        number: 1,
        prompt: "Choose the correct answer for gap (1).",
        options: ["from", "with", "at"],
        answer: 1,
        explanation: "Cụm 'stay with someone' (ở cùng/ở nhờ nhà ai đó).",
      },
      {
        id: "rp1-20-q2",
        number: 2,
        prompt: "Choose the correct answer for gap (2).",
        options: ["but", "or", "and"],
        answer: 2,
        explanation: "Nối hai tên người anh em họ: 'Ethan and Grace'.",
      },
      {
        id: "rp1-20-q3",
        number: 3,
        prompt: "Choose the correct answer for gap (3).",
        options: ["a", "an", "the"],
        answer: 0,
        explanation: "Cụm cố định 'have a great time' (có khoảng thời gian tuyệt vời); 'great' bắt đầu bằng phụ âm nên dùng 'a'.",
      },
      {
        id: "rp1-20-q4",
        number: 4,
        prompt: "Choose the correct answer for gap (4).",
        options: ["with", "to", "at"],
        answer: 1,
        explanation: "Cấu trúc 'invite someone to do something' → 'invite some of my friends to meet them'.",
      },
      {
        id: "rp1-20-q5",
        number: 5,
        prompt: "Choose the correct answer for gap (5).",
        options: ["Did", "Must", "Can"],
        answer: 2,
        explanation: "Lời mời lịch sự cho thứ Bảy tới: 'Can you come then?' (Bạn có thể đến lúc đó không?).",
      },
    ],
  },
]
