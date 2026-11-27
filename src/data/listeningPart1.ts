import type { ListeningMcqTest } from "./types"

const TRANSCRIPTS = {
  cafe: `Waiter: Can I help you?
Gina: Yes, we’d like something to drink, and a dessert.
Waiter: Great. Here's the menu. What would you like to drink?
Gina: A lemonade, please. No, wait – have you got any apple juice?
Waiter: Sorry, we haven't got any apple juice, but we've got orange juice.
Gina: It's OK. Some lemonade, then. What about you, Paul?
Paul: Umm, the same for me, please.
Paul: Gina? Is this menu real? Look at the desserts.
Gina: What do you mean? Grilled chicken ice cream? Yoghurt with onion? Pasta with chocolate? Fried strawberries? That's disgusting!
Waiter: Hi. Here are your drinks. We've got lots of very exciting desserts today. We don't want to give customers boring food!
Paul: OK, then! I'd like the grilled chicken ice cream, please.
Waiter: And for you? The chocolate pasta is very tasty.
Gina: Umm... OK! How much is your ice cream?
Paul: It's £5.
Gina: And my pasta is £6. The strawberries are £7!
Waiter: Here is your pasta, and your ice cream. Enjoy!
Gina: How is your ice cream, Paul?
Paul: It's salty! What about your pasta?
Gina: It's OK, but there's too much pasta and not enough chocolate!`,

  holidays: `Anna: On my last holiday, I didn't stay with my mum and dad. I stayed with my grandmother for five days. She's got a small flat in the middle of a big city. It only has four rooms and old furniture. But my grandmother has lots of books! I loved sitting in her big armchair, next to an old lamp, reading. I finished three books! I didn't use the internet or watch TV at all. At the end of the holiday, I borrowed five books to take home.
Liam: I was on holiday three months ago with my family. We stayed for two weeks in a big, old house in Scotland. It wasn't near any towns – it was near the sea. I wanted to go walking and play outdoors every day, but it rained every single day! And the worst thing? There were three TVs in the house, and none of them worked!`,

  party: `Millie: Hey, Tanya, where are you? We're all here at the party waiting for you!
Tanya: I'm still at home! I can't decide what outfit to wear. I'm sitting in my bedroom and all my clothes are everywhere.
Millie: Come on, hurry up.
Tanya: What are you wearing?
Millie: I'm wearing a new blue dress and my brown boots. Anna and Denise are wearing jeans with black tops. Jake is wearing a white shirt with his black jacket – and purple shorts! Greg is wearing a sweatshirt, and Amy's wearing a patterned pink and green dress. Just get dressed and come to Lucy's house!
Tanya: Tell me what to choose!
Millie: Wear your blue jeans and trainers.
Tanya: I always wear jeans and trainers!
Millie: OK, wear a black skirt, boots and your silver top.
Tanya: Thanks! Wonderful idea!`,

  schoolDay: `Interviewer: This is Anna Willis, a student at the West London Free School. How old are you, Anna?
Anna: I'm 14. I'm in Year 10.
Interviewer: This school has got a lot of rules. Do you enjoy it here?
Anna: Yes, it's a great school. I like the rules because they help me learn and study.
Interviewer: Tell me about your school day.
Anna: I wake up at six o'clock and arrive at school at twenty to nine. I leave school at quarter to five. I have three lessons in the morning, each lesson is 50 minutes long. Then we have three more lessons after lunch. After that I do music or sport – I'm in the hockey team. I get home at six o'clock, do my homework, and go to bed at 9 p.m.`,

  chores: `Anna: What's for dinner, Mum?
Mum: Steak, chips and peas. Anna, can you unload the dishwasher, please?
Anna: Oh, Mum, can you ask Luke? I'm busy with my maths homework. It's very difficult.
Mum: Anna, it's your job to unload the dishwasher every day. Luke loads it after dinner.
Anna: I know, but I tidy my bedroom every day and I clean the bathroom. Where are Luke's clothes? On the bathroom floor!
Mum: This isn't about Luke. Let me cook dinner first, then I can help you, or Luke can help you this evening. He's good at maths.
Anna: OK. Where is Luke?
Mum: He's with Dad.
Anna: And where's Dad?
Mum: At the supermarket!`,

  phone: `Bea: Hi, Mark. Do you want to go to the park?
Mark: Oh, no Bea. Sorry, I don't feel well. My eyes are tired and I've got a headache. I want to stay home and watch films on my laptop or play games on my phone.
Bea: You need more exercise! Playing games on a phone isn't really a sport.
Mark: My phone is the most important thing in my life. I take it everywhere to check my texts and emails. I can also read the news on it, and I use it as an alarm clock to wake up. At night, I even use it as a torch so I don't need to switch on the bedroom lights!
Bea: Come on, leave your phone at home and come to the park with me!`,

  jackets: `Assistant: Can I help you?
Boy: Yes, I'm looking for a new jacket. How much are these?
Assistant: The black jackets are £50, the blue ones are £45, and these grey ones are £40.
Boy: They aren't very interesting. I play guitar in a band called The Dream Boys. My friends in the band always wear cool, expensive clothes and I want to look like them. Have you got anything in bright colours?
Assistant: What size are you? I think you need size medium. We've got this yellow one, a green one and an orange one.
Boy: Wow, I love that green one! Can I try it on? Great, I'll take it. How much is it?
Assistant: The price is on the label.
Boy: What?! That's way too expensive! Sorry, I'll take the grey one for £40 instead.`,

  benParty: `Ben: Mum, hi! How are you? Can I get you a cup of tea?
Mum: I've got tea already. Ben, why are you being so nice to me? Do you want something?
Ben: Well... can I go out on Saturday? It's Patrick's birthday party! About 30 people are going.
Mum: Saturday? I want to visit your grandmother and grandfather. And your sister wants to go to the party, too.
Ben: OK, she can come with me.
Mum: Great, you can take your sister. Oh, and her laptop is broken, so she wants to borrow your laptop tomorrow.`,

  johnAnnie: `Girl: I read an amazing true story online about a man called John and a woman called Annie. John lost his job and started living on the streets. He sold a magazine for homeless people so he could sometimes sleep in a cheap hotel. One day he asked a woman named Annie to buy his magazine, and she suddenly started crying. She didn't have a job at that time and didn't have enough money to pay her electricity bill. John wanted her to be cheerful, so he gave her the one or two pounds he had in his pocket! After that they became friends, their friendship turned into love, and later they decided to get married!`,

  hobbies: `Jon: My teachers give me lots of homework and my life is always the same. I need a new hobby!
Lisa: I enjoy cooking – it really helps me relax. I collect ideas from around the world and make new dishes.
Jon: That sounds nice, but I need someone to teach me how to cook! What about you, David?
David: I love taking photos at the weekend. I usually go walking on my own and take photos of trees and flowers.
Esme: I spend a lot of time writing my blog, with poems and stories. Hey David, could you give me some photos for my blog?`,
}

export const LISTENING_PART_1: ListeningMcqTest[] = [
  {
    id: "lp1-01",
    number: 1,
    audioFile: "TN_TABT_Test01_L_P1.mp3",
    instruction: "You will listen to Gina and Paul talking in a café. Listen twice. For questions 1–5, choose A, B or C.",
    example: "0. Gina decides to drink ______. (A. lemonade | B. apple juice | C. orange juice) → Answer: A.",
    transcript: TRANSCRIPTS.cafe,
    questions: [
      {
        id: "lp1-01-q1",
        number: 1,
        prompt: "What drink does the café not have?",
        options: ["orange juice", "apple juice", "lemonade"],
        answer: 1,
        explanation: "Người phục vụ nói: 'Sorry, we haven't got any apple juice, but we've got orange juice.' → Quán không có nước ép táo.",
      },
      {
        id: "lp1-01-q2",
        number: 2,
        prompt: "The waiter says the desserts are ______.",
        options: ["boring", "disgusting", "exciting"],
        answer: 2,
        explanation: "Người phục vụ giới thiệu: 'We've got lots of very exciting desserts today.'",
      },
      {
        id: "lp1-01-q3",
        number: 3,
        prompt: "The strawberries cost ______.",
        options: ["£7", "£5", "£6"],
        answer: 0,
        explanation: "Giá các món: kem gà £5, mì sô-cô-la £6, dâu tây chiên £7.",
      },
      {
        id: "lp1-01-q4",
        number: 4,
        prompt: "Paul says his ice cream is ______.",
        options: ["sweet", "salty", "tasty"],
        answer: 1,
        explanation: "Khi Gina hỏi vị kem thế nào, Paul đáp: 'It's salty!' (Nó có vị mặn!).",
      },
      {
        id: "lp1-01-q5",
        number: 5,
        prompt: "Gina says her pasta has not got enough ______.",
        options: ["chicken", "onion", "chocolate"],
        answer: 2,
        explanation: "Gina nhận xét món mì sô-cô-la của cô có quá nhiều mì nhưng không đủ sô-cô-la ('not enough chocolate').",
      },
    ],
  },
  {
    id: "lp1-02",
    number: 2,
    audioFile: "TN_TABT_Test02_L_P1.mp3",
    instruction: "You will listen to Anna and Liam talking about their holidays. Listen twice. For questions 1–5, choose A, B or C.",
    example: "0. Anna stayed with her ______ on holiday. (A. grandmother | B. mum and dad | C. family) → Answer: A.",
    transcript: TRANSCRIPTS.holidays,
    questions: [
      {
        id: "lp1-02-q1",
        number: 1,
        prompt: "Anna stayed there for ______.",
        options: ["five days", "two weeks", "three months"],
        answer: 0,
        explanation: "Anna nói: 'I was with my grandmother for five days.' (hai tuần và ba tháng là thông tin của Liam).",
      },
      {
        id: "lp1-02-q2",
        number: 2,
        prompt: "Her grandmother’s flat has ______ rooms.",
        options: ["three", "five", "four"],
        answer: 2,
        explanation: "Anna nói căn hộ của bà chỉ có 4 phòng ('It only has four rooms').",
      },
      {
        id: "lp1-02-q3",
        number: 3,
        prompt: "Anna liked sitting in the ______ to read.",
        options: ["old house", "armchair", "garden"],
        answer: 1,
        explanation: "Anna nói: 'I loved sitting in her big armchair, next to an old lamp, reading.'",
      },
      {
        id: "lp1-02-q4",
        number: 4,
        prompt: "How many books did Anna finish?",
        options: ["three", "five", "four"],
        answer: 0,
        explanation: "Anna đọc xong 3 cuốn ('finished three of them') và mượn thêm 5 cuốn mang về.",
      },
      {
        id: "lp1-02-q5",
        number: 5,
        prompt: "Liam stayed in a house near the ______.",
        options: ["towns", "garden", "sea"],
        answer: 2,
        explanation: "Liam nói ngôi nhà ở Scotland không gần thị trấn nào mà ở gần biển ('It was near the sea').",
      },
    ],
  },
  {
    id: "lp1-03",
    number: 3,
    audioFile: "TN_TABT_Test03_L_P1.mp3",
    instruction: "You will listen to Millie talking to Tanya about clothes for a party. Listen twice. For questions 1–5, choose A, B or C.",
    example: "0. Tanya is ______. (A. at the party | B. at home | C. at Lucy’s house) → Answer: B.",
    transcript: TRANSCRIPTS.party,
    questions: [
      {
        id: "lp1-03-q1",
        number: 1,
        prompt: "Where is Tanya sitting?",
        options: ["at the party", "at Lucy’s house", "in her bedroom"],
        answer: 2,
        explanation: "Tanya nói: 'I'm sitting in my bedroom and all my clothes are on the floor, on the bed, everywhere.'",
      },
      {
        id: "lp1-03-q2",
        number: 2,
        prompt: "Millie’s boots are ______.",
        options: ["brown", "black", "purple"],
        answer: 0,
        explanation: "Millie nói: 'I'm wearing my brown boots with it.'",
      },
      {
        id: "lp1-03-q3",
        number: 3,
        prompt: "Jake is wearing a white ______.",
        options: ["jacket", "shirt", "top"],
        answer: 1,
        explanation: "Millie mô tả: 'Jake is wearing a white shirt with his black jacket.'",
      },
      {
        id: "lp1-03-q4",
        number: 4,
        prompt: "Amy is wearing a pink and green ______.",
        options: ["dress", "skirt", "sweatshirt"],
        answer: 0,
        explanation: "Millie nói: 'Amy's wearing a patterned pink and green dress.'",
      },
      {
        id: "lp1-03-q5",
        number: 5,
        prompt: "At the end, Millie tells Tanya to wear ______.",
        options: [
          "blue jeans and trainers",
          "a black skirt and boots",
          "a new dress and brown boots",
        ],
        answer: 1,
        explanation: "Tanya từ chối quần jeans/giày thể thao nên cuối cùng Millie bảo: 'OK, wear a black skirt, boots and your silver top.'",
      },
    ],
  },
  {
    id: "lp1-04",
    number: 4,
    audioFile: "TN_TABT_Test04_L_P1.mp3",
    instruction: "You will listen to an interviewer talking to Anna about her school day. Listen twice. For questions 1–5, choose A, B or C.",
    example: "0. Anna is ______ years old. (A. 50 | B. 14 | C. 10) → Answer: B.",
    transcript: TRANSCRIPTS.schoolDay,
    questions: [
      {
        id: "lp1-04-q1",
        number: 1,
        prompt: "Anna is in Year ______.",
        options: ["14", "50", "10"],
        answer: 2,
        explanation: "Anna nói: 'I'm 14. I'm in Year 10.'",
      },
      {
        id: "lp1-04-q2",
        number: 2,
        prompt: "Anna likes the school rules because they help her ______.",
        options: ["learn and study", "go home", "do music"],
        answer: 0,
        explanation: "Anna nói: 'I like the rules! They help me to learn and study.'",
      },
      {
        id: "lp1-04-q3",
        number: 3,
        prompt: "Anna arrives at school at ______.",
        options: ["six o’clock", "twenty to nine", "quarter to five"],
        answer: 1,
        explanation: "Anna thức dậy lúc 6h, đến trường lúc 8h40 ('twenty to nine') và tan trường lúc 4h45.",
      },
      {
        id: "lp1-04-q4",
        number: 4,
        prompt: "Anna has ______ lessons after lunch.",
        options: ["three", "ten", "six"],
        answer: 0,
        explanation: "Anna có 3 tiết buổi sáng và 3 tiết nữa sau bữa trưa ('three more lessons after lunch').",
      },
      {
        id: "lp1-04-q5",
        number: 5,
        prompt: "Anna goes to bed at ______.",
        options: ["six o’clock", "quarter to five", "9 p.m."],
        answer: 2,
        explanation: "Anna về nhà lúc 6h chiều và đi ngủ lúc 9 giờ tối ('9 p.m.').",
      },
    ],
  },
  {
    id: "lp1-05",
    number: 5,
    audioFile: "TN_TABT_Test05_L_P1.mp3",
    instruction: "You will listen to Anna talking to her mum about jobs at home. Listen twice. For questions 1–5, choose A, B or C.",
    example: "0. Who is Anna talking to? (A. Mum | B. Luke | C. Dad) → Answer: A.",
    transcript: TRANSCRIPTS.chores,
    questions: [
      {
        id: "lp1-05-q1",
        number: 1,
        prompt: "Anna asks Mum to ask ______ to unload the dishwasher.",
        options: ["Dad", "Luke", "Anna"],
        answer: 1,
        explanation: "Anna nói: 'Oh, Mum, can you ask Luke? I'm busy with my maths homework.'",
      },
      {
        id: "lp1-05-q2",
        number: 2,
        prompt: "Anna tidies her ______ every day.",
        options: ["kitchen", "bathroom", "bedroom"],
        answer: 2,
        explanation: "Anna nói: 'I tidy my bedroom every day.'",
      },
      {
        id: "lp1-05-q3",
        number: 3,
        prompt: "Luke’s clothes are on the ______ floor.",
        options: ["bathroom", "bedroom", "kitchen"],
        answer: 0,
        explanation: "Anna phàn nàn: 'But where are Luke's clothes? On the bathroom floor!'",
      },
      {
        id: "lp1-05-q4",
        number: 4,
        prompt: "Who does Mum say is good at maths?",
        options: ["Anna", "Luke", "Dad"],
        answer: 1,
        explanation: "Mẹ nói: 'Or Luke can help you this evening. He's good at maths.'",
      },
      {
        id: "lp1-05-q5",
        number: 5,
        prompt: "Dad is at the ______.",
        options: ["kitchen", "bedroom", "supermarket"],
        answer: 2,
        explanation: "Khi Anna hỏi bố đâu, mẹ trả lời: 'At the supermarket!'",
      },
    ],
  },
  {
    id: "lp1-06",
    number: 6,
    audioFile: "TN_TABT_Test06_L_P1.mp3",
    instruction: "You will listen to Bea and Mark talking about using a phone. Listen twice. For questions 1–5, choose A, B or C.",
    example: "0. Bea asks Mark to go to the ______. (A. park | B. bedroom | C. home) → Answer: A.",
    transcript: TRANSCRIPTS.phone,
    questions: [
      {
        id: "lp1-06-q1",
        number: 1,
        prompt: "Mark says his eyes are tired and he has a ______.",
        options: ["phone", "laptop", "headache"],
        answer: 2,
        explanation: "Mark nói: 'My eyes are tired and I've got a headache.'",
      },
      {
        id: "lp1-06-q2",
        number: 2,
        prompt: "Mark wants to stay home and watch ______.",
        options: ["films", "sports", "news"],
        answer: 0,
        explanation: "Mark nói muốn ở nhà xem phim trên laptop ('watch films on my laptop').",
      },
      {
        id: "lp1-06-q3",
        number: 3,
        prompt: "Bea says playing games on a phone is not really a ______.",
        options: ["game", "sport", "film"],
        answer: 1,
        explanation: "Bea nhắc Mark cần vận động và chơi game trên điện thoại không phải là thể thao ('sport').",
      },
      {
        id: "lp1-06-q4",
        number: 4,
        prompt: "Mark takes his phone everywhere to check ______.",
        options: ["news and videos", "lights and torch", "texts and emails"],
        answer: 2,
        explanation: "Mark mang điện thoại đi khắp nơi để kiểm tra tin nhắn và email ('texts and emails').",
      },
      {
        id: "lp1-06-q5",
        number: 5,
        prompt: "Mark uses his phone as a ______ so he does not need the bedroom lights.",
        options: ["torch", "alarm clock", "MP3 player"],
        answer: 0,
        explanation: "Mark nói: 'I even use it as a torch so I don't have to switch on the lights in my bedroom.'",
      },
    ],
  },
  {
    id: "lp1-07",
    number: 7,
    audioFile: "TN_TABT_Test07_L_P1.mp3",
    instruction: "You will listen to a boy talking to a shop assistant about jackets. Listen twice. For questions 1–5, choose A, B or C.",
    example: "0. The boy is looking for a new ______. (A. jacket | B. shirt | C. shoes) → Answer: A.",
    transcript: TRANSCRIPTS.jackets,
    questions: [
      {
        id: "lp1-07-q1",
        number: 1,
        prompt: "The blue jackets cost ______.",
        options: ["£50", "£45", "£40"],
        answer: 1,
        explanation: "Nhân viên bán hàng báo giá: áo đen £50, áo xanh dương £45, áo xám £40.",
      },
      {
        id: "lp1-07-q2",
        number: 2,
        prompt: "His friends in the band wear ______ clothes.",
        options: ["expensive", "grey", "black"],
        answer: 0,
        explanation: "Cậu bé nói các bạn trong ban nhạc luôn mặc quần áo ngầu và đắt tiền ('cool, expensive clothes').",
      },
      {
        id: "lp1-07-q3",
        number: 3,
        prompt: "The assistant thinks the boy needs size ______.",
        options: ["small", "large", "medium"],
        answer: 2,
        explanation: "Nhân viên cửa hàng ước lượng cậu bé mặc cỡ vừa ('medium').",
      },
      {
        id: "lp1-07-q4",
        number: 4,
        prompt: "Which jacket does the boy first want to buy?",
        options: ["orange", "green", "yellow"],
        answer: 1,
        explanation: "Ban đầu cậu rất thích chiếc áo màu xanh lá ('This green one? ... I love it! I'll take it.') trước khi xem giá.",
      },
      {
        id: "lp1-07-q5",
        number: 5,
        prompt: "Which jacket does he decide to buy at the end?",
        options: ["grey", "green", "blue"],
        answer: 0,
        explanation: "Vì chiếc áo xanh lá quá đắt, cuối cùng cậu chọn mua chiếc áo màu xám giá rẻ nhất (£40).",
      },
    ],
  },
  {
    id: "lp1-08",
    number: 8,
    audioFile: "TN_TABT_Test08_L_P1.mp3",
    instruction: "You will listen to Ben talking to his mum about a party. Listen twice. For questions 1–5, choose A, B or C.",
    example: "0. Ben says hello to his ______. (A. mum | B. sister | C. grandfather) → Answer: A.",
    transcript: TRANSCRIPTS.benParty,
    questions: [
      {
        id: "lp1-08-q1",
        number: 1,
        prompt: "Mum thinks Ben wants ______.",
        options: ["coffee", "something", "tea"],
        answer: 1,
        explanation: "Mẹ nghi ngờ hỏi: 'Ben, why are you being nice to me? Do you want something?'",
      },
      {
        id: "lp1-08-q2",
        number: 2,
        prompt: "Who is having a birthday party?",
        options: ["Patrick", "Ben", "Mum"],
        answer: 0,
        explanation: "Ben xin phép đi dự tiệc sinh nhật của bạn Patrick.",
      },
      {
        id: "lp1-08-q3",
        number: 3,
        prompt: "Who wants to go to the party, too?",
        options: ["Ben’s mum", "Ben’s grandmother", "Ben’s sister"],
        answer: 2,
        explanation: "Em/chị gái của Ben ('Ben’s sister') cũng muốn đi dự tiệc cùng.",
      },
      {
        id: "lp1-08-q4",
        number: 4,
        prompt: "Mum wants to visit Ben’s ______.",
        options: ["sister", "grandmother and grandfather", "dog"],
        answer: 1,
        explanation: "Mẹ dự định đi thăm ông bà của Ben ('grandmother and grandfather').",
      },
      {
        id: "lp1-08-q5",
        number: 5,
        prompt: "Ben’s sister wants to borrow his ______.",
        options: ["laptop", "dog", "tea"],
        answer: 0,
        explanation: "Laptop của chị/em gái bị hỏng nên cô ấy muốn mượn laptop của Ben.",
      },
    ],
  },
  {
    id: "lp1-09",
    number: 9,
    audioFile: "TN_TABT_Test09_L_P1.mp3",
    instruction: "You will listen to a girl telling a boy a story about John and Annie. Listen twice. For questions 1–5, choose A, B or C.",
    example: "0. The girl read a story ______. (A. online | B. in a magazine | C. in a hotel) → Answer: A.",
    transcript: TRANSCRIPTS.johnAnnie,
    questions: [
      {
        id: "lp1-09-q1",
        number: 1,
        prompt: "John started living on the ______.",
        options: ["hotel", "flat", "streets"],
        answer: 2,
        explanation: "John rơi vào cảnh vô gia cư và phải sống ngoài đường phố ('living on the streets').",
      },
      {
        id: "lp1-09-q2",
        number: 2,
        prompt: "John sold a ______ for homeless people.",
        options: ["bed", "magazine", "hotel"],
        answer: 1,
        explanation: "John bán một tờ tạp chí dành cho người vô gia cư ('a magazine for homeless people').",
      },
      {
        id: "lp1-09-q3",
        number: 3,
        prompt: "Annie did not have enough money to pay her ______.",
        options: ["electricity bill", "hotel", "magazine"],
        answer: 0,
        explanation: "Annie khóc vì không đủ tiền đóng hóa đơn tiền điện ('electricity bill').",
      },
      {
        id: "lp1-09-q4",
        number: 4,
        prompt: "John gave Annie ______.",
        options: ["his magazine", "a bed in a hotel", "one or two pounds"],
        answer: 2,
        explanation: "John đưa cho Annie toàn bộ số tiền anh có trong túi — một hai bảng Anh ('one or two pounds').",
      },
      {
        id: "lp1-09-q5",
        number: 5,
        prompt: "John and Annie decided to get ______.",
        options: ["a job", "married", "a bed"],
        answer: 1,
        explanation: "Sau khi trở thành bạn rồi yêu nhau, hai người quyết định kết hôn ('get married').",
      },
    ],
  },
  {
    id: "lp1-10",
    number: 10,
    audioFile: "TN_TABT_Test10_L_P1.mp3",
    instruction: "You will listen to Anna and Liam talking about their holidays. Listen twice. For questions 1–5, choose A, B or C.",
    example: "0. Anna stayed with her ______ on holiday. (A. grandmother | B. mum and dad | C. family) → Answer: A.",
    transcript: TRANSCRIPTS.holidays,
    questions: [
      {
        id: "lp1-10-q1",
        number: 1,
        prompt: "Anna’s grandmother has a small ______.",
        options: ["house", "flat", "garden"],
        answer: 1,
        explanation: "Anna kể: 'She's got a small flat in the middle of a big city.'",
      },
      {
        id: "lp1-10-q2",
        number: 2,
        prompt: "Anna did not use the internet or watch ______.",
        options: ["TV", "books", "lamp"],
        answer: 0,
        explanation: "Anna nói: 'I didn't use the internet or watch TV at all!'",
      },
      {
        id: "lp1-10-q3",
        number: 3,
        prompt: "Liam stayed in Scotland for ______.",
        options: ["three months", "five days", "two weeks"],
        answer: 2,
        explanation: "Liam đi nghỉ cách đây 3 tháng nhưng thời gian ở Scotland là 2 tuần ('We stayed for two weeks').",
      },
      {
        id: "lp1-10-q4",
        number: 4,
        prompt: "What happened every day on Liam’s holiday?",
        options: ["He watched TV.", "It rained.", "He read books."],
        answer: 1,
        explanation: "Trong suốt kỳ nghỉ của Liam ở Scotland, ngày nào trời cũng mưa ('It rained').",
      },
      {
        id: "lp1-10-q5",
        number: 5,
        prompt: "The three TVs in Liam’s house ______.",
        options: ["did not work", "all worked", "were beautiful"],
        answer: 0,
        explanation: "Cả 3 chiếc TV trong ngôi nhà Liam thuê đều bị hỏng không hoạt động ('did not work').",
      },
    ],
  },
  {
    id: "lp1-11",
    number: 11,
    audioFile: "TN_TABT_Test11_L_P1.mp3",
    instruction: "You will listen to Gina and Paul talking in a café. Listen twice. For questions 1–5, choose A, B or C.",
    example: "0. Gina decides to drink ______. (A. lemonade | B. apple juice | C. orange juice) → Answer: A.",
    transcript: TRANSCRIPTS.cafe,
    questions: [
      {
        id: "lp1-11-q1",
        number: 1,
        prompt: "Paul asks for ______.",
        options: ["lemonade", "orange juice", "apple juice"],
        answer: 0,
        explanation: "Gina gọi nước chanh ('Some lemonade, then') và Paul nói 'The same for me, please' → Paul cũng gọi lemonade.",
      },
      {
        id: "lp1-11-q2",
        number: 2,
        prompt: "Gina thinks the desserts look ______.",
        options: ["boring", "tasty", "disgusting"],
        answer: 2,
        explanation: "Khi đọc thực đơn món tráng miệng kỳ lạ, Gina thốt lên: 'That's disgusting!'",
      },
      {
        id: "lp1-11-q3",
        number: 3,
        prompt: "Paul orders the ______.",
        options: ["chocolate pasta", "chicken ice cream", "fried strawberries"],
        answer: 1,
        explanation: "Paul gọi món kem thịt gà nướng: 'I'd like the grilled chicken ice cream, please.'",
      },
      {
        id: "lp1-11-q4",
        number: 4,
        prompt: "Gina orders ______.",
        options: ["chocolate pasta", "chicken ice cream", "yoghurt with onion"],
        answer: 0,
        explanation: "Phục vụ gợi ý 'The chocolate pasta is very tasty' và Gina đồng ý gọi món đó.",
      },
      {
        id: "lp1-11-q5",
        number: 5,
        prompt: "Paul’s ice cream costs ______.",
        options: ["£6", "£7", "£5"],
        answer: 2,
        explanation: "Gina hỏi giá kem của Paul và Paul trả lời: 'It's £5.'",
      },
    ],
  },
  {
    id: "lp1-12",
    number: 12,
    audioFile: "TN_TABT_Test12_L_P1.mp3",
    instruction: "You will listen to Anna talking to her mum about jobs at home. Listen twice. For questions 1–5, choose A, B or C.",
    example: "0. Who is Anna talking to? (A. Mum | B. Luke | C. Dad) → Answer: A.",
    transcript: TRANSCRIPTS.chores,
    questions: [
      {
        id: "lp1-12-q1",
        number: 1,
        prompt: "Mum asks Anna to unload the ______.",
        options: ["dishwasher", "bathroom", "kitchen"],
        answer: 0,
        explanation: "Mẹ nhờ Anna lấy bát đĩa ra khỏi máy rửa bát: 'Anna, can you unload the dishwasher, please?'",
      },
      {
        id: "lp1-12-q2",
        number: 2,
        prompt: "Anna says her maths homework is ______.",
        options: ["nice", "difficult", "good"],
        answer: 1,
        explanation: "Anna nói: 'I'm busy with my maths homework. It's very difficult.'",
      },
      {
        id: "lp1-12-q3",
        number: 3,
        prompt: "Who loads the dishwasher after dinner?",
        options: ["Anna", "Mum", "Luke"],
        answer: 2,
        explanation: "Mẹ nhắc lại: 'You know Luke loads it after dinner.'",
      },
      {
        id: "lp1-12-q4",
        number: 4,
        prompt: "Anna cleans the ______.",
        options: ["kitchen", "bathroom", "bedroom"],
        answer: 1,
        explanation: "Anna nói cô dọn phòng ngủ ('tidy my bedroom') và cọ rửa phòng tắm ('clean the bathroom').",
      },
      {
        id: "lp1-12-q5",
        number: 5,
        prompt: "At the end, Luke is with ______.",
        options: ["Mum", "Anna", "Dad"],
        answer: 2,
        explanation: "Anna hỏi 'Where is Luke?' và mẹ đáp 'He's with Dad.'",
      },
    ],
  },
  {
    id: "lp1-13",
    number: 13,
    audioFile: "TN_TABT_Test13_L_P1.mp3",
    instruction: "You will listen to Jon and his friends talking about hobbies. Listen twice. For questions 1–5, choose A, B or C.",
    example: "0. Jon says he needs a new ______. (A. hobby | B. camera | C. blog) → Answer: A.",
    transcript: TRANSCRIPTS.hobbies,
    questions: [
      {
        id: "lp1-13-q1",
        number: 1,
        prompt: "Lisa collects ideas from around the ______.",
        options: ["world", "street", "kitchen"],
        answer: 0,
        explanation: "Lisa nói: 'I like collecting ideas from around the world, and making new types of dishes.'",
      },
      {
        id: "lp1-13-q2",
        number: 2,
        prompt: "Jon needs someone to teach him how to ______.",
        options: ["write", "cook", "walk"],
        answer: 1,
        explanation: "Jon không biết nấu ăn nên cần có người dạy cậu cách nấu ăn ('teach me how to cook').",
      },
      {
        id: "lp1-13-q3",
        number: 3,
        prompt: "David takes photos of ______.",
        options: ["dishes and food", "poems and stories", "trees and flowers"],
        answer: 2,
        explanation: "David thích chụp ảnh thiên nhiên như cây cối và hoa lá ('trees and flowers'); nấu ăn là của Lisa, còn thơ/truyện là của Esme.",
      },
      {
        id: "lp1-13-q4",
        number: 4,
        prompt: "Esme spends a lot of time writing her ______.",
        options: ["blog", "homework", "stories"],
        answer: 0,
        explanation: "Esme dành nhiều thời gian viết blog cá nhân của cô ấy.",
      },
      {
        id: "lp1-13-q5",
        number: 5,
        prompt: "Esme asks David to give her some ______.",
        options: ["poems", "photos", "dishes"],
        answer: 1,
        explanation: "Esme nhờ David gửi cho cô một số bức ảnh ('photos') để đăng lên blog.",
      },
    ],
  },
  {
    id: "lp1-14",
    number: 14,
    audioFile: "TN_TABT_Test14_L_P1.mp3",
    instruction: "You will listen to Ben talking to his mum about a party. Listen twice. For questions 1–5, choose A, B or C.",
    example: "0. Ben says hello to his ______. (A. mum | B. sister | C. grandfather) → Answer: A.",
    transcript: TRANSCRIPTS.benParty,
    questions: [
      {
        id: "lp1-14-q1",
        number: 1,
        prompt: "Mum asks Ben why he is being so ______.",
        options: ["dirty", "broken", "nice"],
        answer: 2,
        explanation: "Mẹ hỏi: 'Ben, why are you being so nice to me?' vì bình thường Ben không hay cư xử ngọt ngào như vậy.",
      },
      {
        id: "lp1-14-q2",
        number: 2,
        prompt: "Ben asks to go out on ______.",
        options: ["tomorrow", "Saturday", "all day"],
        answer: 1,
        explanation: "Ben xin phép đi ra ngoài vào thứ Bảy ('on Saturday').",
      },
      {
        id: "lp1-14-q3",
        number: 3,
        prompt: "The party is for Patrick’s ______.",
        options: ["birthday", "sister", "grandmother"],
        answer: 0,
        explanation: "Bữa tiệc tổ chức nhân dịp sinh nhật của Patrick ('Patrick's birthday').",
      },
      {
        id: "lp1-14-q4",
        number: 4,
        prompt: "About ______ people are going to the party.",
        options: ["7", "1", "30"],
        answer: 2,
        explanation: "Bữa tiệc bắt đầu lúc 7 giờ và có khoảng 30 người tham dự ('About 30 people').",
      },
      {
        id: "lp1-14-q5",
        number: 5,
        prompt: "Mum says Ben can take his ______.",
        options: ["dog", "sister", "grandmother"],
        answer: 1,
        explanation: "Mẹ đồng ý cho Ben đi tiệc và dặn đưa theo em/chị gái ('sister').",
      },
    ],
  },
  {
    id: "lp1-15",
    number: 15,
    audioFile: "TN_TABT_Test15_L_P1.mp3",
    instruction: "You will listen to a girl telling a boy a story about John and Annie. Listen twice. For questions 1–5, choose A, B or C.",
    example: "0. The girl read a story ______. (A. online | B. in a magazine | C. in a hotel) → Answer: A.",
    transcript: TRANSCRIPTS.johnAnnie,
    questions: [
      {
        id: "lp1-15-q1",
        number: 1,
        prompt: "John could sometimes sleep in a cheap ______.",
        options: ["hotel", "flat", "street"],
        answer: 0,
        explanation: "Với số tiền kiếm được từ việc bán tạp chí, thỉnh thoảng John đủ tiền ngủ ở một khách sạn giá rẻ ('cheap hotel').",
      },
      {
        id: "lp1-15-q2",
        number: 2,
        prompt: "Annie started ______ after John asked her to buy his magazine.",
        options: ["walking", "crying", "living"],
        answer: 1,
        explanation: "Khi John mời mua tạp chí, Annie đã bật khóc ('started crying').",
      },
      {
        id: "lp1-15-q3",
        number: 3,
        prompt: "Annie did not have a ______ at that time.",
        options: ["magazine", "pocket", "job"],
        answer: 2,
        explanation: "Lúc đó Annie đang thất nghiệp, không có việc làm ('did not have a job').",
      },
      {
        id: "lp1-15-q4",
        number: 4,
        prompt: "John wanted Annie to be ______.",
        options: ["cheerful", "sad", "cold"],
        answer: 0,
        explanation: "John đưa tiền cho Annie vì anh muốn giúp cô vui vẻ trở lại ('cheerful').",
      },
      {
        id: "lp1-15-q5",
        number: 5,
        prompt: "Their friendship became ______.",
        options: ["money", "love", "a magazine"],
        answer: 1,
        explanation: "Tình bạn giữa John và Annie dần trở thành tình yêu ('love') và họ kết hôn.",
      },
    ],
  },
  {
    id: "lp1-16",
    number: 16,
    audioFile: "TN_TABT_Test16_L_P1.mp3",
    instruction: "You will listen to an interviewer talking to Anna about her school day. Listen twice. For questions 1–5, choose A, B or C.",
    example: "0. Anna is ______ years old. (A. 50 | B. 14 | C. 10) → Answer: B.",
    transcript: TRANSCRIPTS.schoolDay,
    questions: [
      {
        id: "lp1-16-q1",
        number: 1,
        prompt: "Anna says her school is ______.",
        options: ["great", "tired", "hard"],
        answer: 0,
        explanation: "Anna khẳng định: 'Yes, I do. It's a great school.'",
      },
      {
        id: "lp1-16-q2",
        number: 2,
        prompt: "Anna wakes up at ______.",
        options: ["twenty to nine", "six o’clock", "quarter to five"],
        answer: 1,
        explanation: "Anna thức dậy lúc 6 giờ sáng: 'I wake up at six o'clock.'",
      },
      {
        id: "lp1-16-q3",
        number: 3,
        prompt: "Anna leaves school at ______.",
        options: ["six o’clock", "9 p.m.", "quarter to five"],
        answer: 2,
        explanation: "Khi được hỏi giờ tan học, Anna trả lời: 'At quarter to five.' (4h45 chiều).",
      },
      {
        id: "lp1-16-q4",
        number: 4,
        prompt: "Each lesson is ______ minutes long.",
        options: ["50", "10", "14"],
        answer: 0,
        explanation: "Anna nói rõ: 'Each lesson is 50 minutes long.'",
      },
      {
        id: "lp1-16-q5",
        number: 5,
        prompt: "Anna is in the ______ team.",
        options: ["music", "hockey", "sport"],
        answer: 1,
        explanation: "Anna tham gia đội khúc côn cầu của trường: 'And I'm in the hockey team.'",
      },
    ],
  },
  {
    id: "lp1-17",
    number: 17,
    audioFile: "TN_TABT_Test17_L_P1.mp3",
    instruction: "You will listen to Millie talking to Tanya about clothes for a party. Listen twice. For questions 1–5, choose A, B or C.",
    example: "0. Tanya is ______. (A. at the party | B. at home | C. at Lucy’s house) → Answer: B.",
    transcript: TRANSCRIPTS.party,
    questions: [
      {
        id: "lp1-17-q1",
        number: 1,
        prompt: "Why is Tanya late?",
        options: [
          "She can’t decide what to wear.",
          "She’s waiting for Millie.",
          "She wants to dance.",
        ],
        answer: 0,
        explanation: "Tanya giải thích lý do trễ: 'Because I can't decide what outfit to wear!'",
      },
      {
        id: "lp1-17-q2",
        number: 2,
        prompt: "Millie is wearing a new ______.",
        options: ["sweatshirt", "dress", "skirt"],
        answer: 1,
        explanation: "Millie nói: 'Well, I'm wearing a new dress. It's short and blue.'",
      },
      {
        id: "lp1-17-q3",
        number: 3,
        prompt: "Anna and Denise are wearing ______.",
        options: ["jeans", "shorts", "boots"],
        answer: 0,
        explanation: "Millie kể: 'Anna and Denise are wearing jeans with black tops and smart shoes.'",
      },
      {
        id: "lp1-17-q4",
        number: 4,
        prompt: "Jake’s shorts are ______.",
        options: ["black", "blue", "purple"],
        answer: 2,
        explanation: "Millie nói về phong cách kỳ lạ của Jake: 'except he's wearing purple shorts!'",
      },
      {
        id: "lp1-17-q5",
        number: 5,
        prompt: "Greg is wearing a ______.",
        options: ["shirt", "sweatshirt", "jacket"],
        answer: 1,
        explanation: "Millie nói: 'Greg is wearing a sweatshirt – the same as he wears every day.'",
      },
    ],
  },
  {
    id: "lp1-18",
    number: 18,
    audioFile: "TN_TABT_Test18_L_P1.mp3",
    instruction: "You will listen to Bea and Mark talking about using a phone. Listen twice. For questions 1–5, choose A, B or C.",
    example: "0. Bea asks Mark to go to the ______. (A. park | B. bedroom | C. home) → Answer: A.",
    transcript: TRANSCRIPTS.phone,
    questions: [
      {
        id: "lp1-18-q1",
        number: 1,
        prompt: "Bea thinks Mark needs more ______.",
        options: ["games", "exercise", "films"],
        answer: 1,
        explanation: "Bea nói: 'I never see you doing any sports or exercise' → Bea nghĩ Mark cần tập thể dục nhiều hơn.",
      },
      {
        id: "lp1-18-q2",
        number: 2,
        prompt: "Mark says his phone is the most ______ thing in his life.",
        options: ["expensive", "useful", "important"],
        answer: 2,
        explanation: "Mark khẳng định điện thoại là thứ quan trọng nhất trong cuộc sống của cậu ('the most important thing in my life').",
      },
      {
        id: "lp1-18-q3",
        number: 3,
        prompt: "Mark can read the ______ on his phone.",
        options: ["news", "emails", "texts"],
        answer: 0,
        explanation: "Cụm từ chuẩn trong bài nghe: 'read the news' (đọc tin tức), trong khi với texts và emails là 'check texts and emails'.",
      },
      {
        id: "lp1-18-q4",
        number: 4,
        prompt: "What does Mark use to wake up?",
        options: ["his laptop", "his phone", "his games console"],
        answer: 1,
        explanation: "Mark dùng điện thoại làm đồng hồ báo thức ('I use it as an alarm clock. It's never late.').",
      },
      {
        id: "lp1-18-q5",
        number: 5,
        prompt: "Bea tells Mark to leave his phone at ______.",
        options: ["park", "bedroom", "home"],
        answer: 2,
        explanation: "Cuối hội thoại Bea bảo Mark để điện thoại ở nhà ('leave your phone at home') rồi ra công viên.",
      },
    ],
  },
  {
    id: "lp1-19",
    number: 19,
    audioFile: "TN_TABT_Test19_L_P1.mp3",
    instruction: "You will listen to Jon and his friends talking about hobbies. Listen twice. For questions 1–5, choose A, B or C.",
    example: "0. Jon says he needs a new ______. (A. hobby | B. camera | C. blog) → Answer: A.",
    transcript: TRANSCRIPTS.hobbies,
    questions: [
      {
        id: "lp1-19-q1",
        number: 1,
        prompt: "Jon’s teacher gives him lots of ______.",
        options: ["photos", "homework", "stories"],
        answer: 1,
        explanation: "Jon than phiền giáo viên giao cho cậu rất nhiều bài tập về nhà ('lots of homework').",
      },
      {
        id: "lp1-19-q2",
        number: 2,
        prompt: "Lisa enjoys ______.",
        options: ["walking", "writing", "cooking"],
        answer: 2,
        explanation: "Lisa nói sở thích của cô là nấu ăn ('I like cooking').",
      },
      {
        id: "lp1-19-q3",
        number: 3,
        prompt: "Cooking helps Lisa ______.",
        options: ["relax", "write", "walk"],
        answer: 0,
        explanation: "Lisa nói: 'I like cooking, and that really helps me relax.'",
      },
      {
        id: "lp1-19-q4",
        number: 4,
        prompt: "David likes taking photos at the ______.",
        options: ["school", "weekend", "home"],
        answer: 1,
        explanation: "David thích ra ngoài chụp ảnh vào cuối tuần ('at the weekend').",
      },
      {
        id: "lp1-19-q5",
        number: 5,
        prompt: "David usually takes photos ______.",
        options: ["with Jon", "with Lisa", "on his own"],
        answer: 2,
        explanation: "David thường đi bộ và chụp ảnh một mình ('on his own').",
      },
    ],
  },
  {
    id: "lp1-20",
    number: 20,
    audioFile: "TN_TABT_Test20_L_P1.mp3",
    instruction: "You will listen to a boy talking to a shop assistant about jackets. Listen twice. For questions 1–5, choose A, B or C.",
    example: "0. The boy is looking for a new ______. (A. jacket | B. shirt | C. shoes) → Answer: A.",
    transcript: TRANSCRIPTS.jackets,
    questions: [
      {
        id: "lp1-20-q1",
        number: 1,
        prompt: "The black jackets cost ______.",
        options: ["£40", "£45", "£50"],
        answer: 2,
        explanation: "Nhân viên bán hàng nói: 'These black ones are £50, the blue ones are £45, and these grey ones are only £40.'",
      },
      {
        id: "lp1-20-q2",
        number: 2,
        prompt: "The Dream Boys is the name of his ______.",
        options: ["jacket", "band", "hobby"],
        answer: 1,
        explanation: "Cậu bé nói: 'I play guitar in a band. It's called The Dream Boys.'",
      },
      {
        id: "lp1-20-q3",
        number: 3,
        prompt: "The boy wants to look like his ______.",
        options: ["friends in the band", "the assistant", "famous people"],
        answer: 0,
        explanation: "Cậu bé muốn ăn mặc ngầu giống các bạn trong ban nhạc ('friends in the band').",
      },
      {
        id: "lp1-20-q4",
        number: 4,
        prompt: "The boy asks for a jacket in ______ colours.",
        options: ["grey", "black", "bright"],
        answer: 2,
        explanation: "Cậu thấy màu đen/xám/xanh quá đơn điệu nên hỏi áo có màu sắc tươi sáng ('bright colours').",
      },
      {
        id: "lp1-20-q5",
        number: 5,
        prompt: "The boy thinks the green jacket is too ______.",
        options: ["small", "expensive", "large"],
        answer: 1,
        explanation: "Khi xem nhãn giá chiếc áo màu xanh lá, cậu thốt lên: 'This is the price?! It's... it's very expensive!'",
      },
    ],
  },
]
