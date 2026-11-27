import type { ListeningTfTest } from "./types"

export const LISTENING_PART_2: ListeningTfTest[] = [
  {
    id: "lp2-01",
    number: 1,
    audioFile: "TN_TABT_Test01_L_P2.mp3",
    instruction: "You will listen to a person talking about a visit to the zoo. Listen twice. For statements 1–5, choose True or False.",
    transcript: `My friends and I visited the zoo last weekend. It was great fun. We walked around in the sun and looked at all the wild animals. But the funniest bit was at the monkey house. My friend Simon likes wearing caps, and a small monkey noticed Simon's red cap. It reached a hand through the cage, quickly taking it, and then it climbed up a tree with the cap on its head! Simon needs to buy a new cap now.`,
    questions: [
      {
        id: "lp2-01-q1",
        number: 1,
        statement: "A wet-weather picture of the friends walking in the rain would match their visit.",
        answer: false,
        explanation: "Sai (False): Người kể nói họ đi dạo dưới ánh nắng ('We walked around in the sun'), không phải trời mưa.",
      },
      {
        id: "lp2-01-q2",
        number: 2,
        statement: "Monkeys were among the animals the friends saw.",
        answer: true,
        explanation: "Đúng (True): Đoạn vui nhất của chuyến đi là khi họ đến khu chuồng khỉ ('at the monkey house').",
      },
      {
        id: "lp2-01-q3",
        number: 3,
        statement: "Choose red if you are drawing the cap Simon wore.",
        answer: true,
        explanation: "Đúng (True): Chiếc mũ lưỡi trai của Simon có màu đỏ ('Simon's red cap').",
      },
      {
        id: "lp2-01-q4",
        number: 4,
        statement: "A new cap from the monkey solved Simon’s problem.",
        answer: false,
        explanation: "Sai (False): Con khỉ giật mất mũ của Simon rồi trèo lên cây đội, không hề đưa mũ mới cho Simon.",
      },
      {
        id: "lp2-01-q5",
        number: 5,
        statement: "Simon should put a cap on his shopping list.",
        answer: true,
        explanation: "Đúng (True): Câu cuối nêu rõ 'Simon needs to buy a new cap now.'",
      },
    ],
  },
  {
    id: "lp2-02",
    number: 2,
    audioFile: "TN_TABT_Test02_L_P2.mp3",
    instruction: "You will listen to a boy and a girl talking about people in their class. Listen twice. For statements 1–5, choose True or False.",
    transcript: `Boy: Where’s Marcus?
Girl: I don’t know. Who is Marcus?
Boy: Oh, you don’t know him?
Girl: No.
Boy: Oh, there he is.
Girl: Where?
Boy: Over there, at the table.
Girl: With curly, dark hair?
Boy: No, with short, dark hair and a white T-shirt.
Girl: Oh, yes. I see him. So, who’s the boy with curly dark hair?
Boy: That’s George.
Girl: And who’s that next to Marcus? The girl with the long, dark hair.
Boy: There are two girls with long dark hair. The girl on his right is Camilla. And the girl on the other side, next to George, is Zoe.`,
    questions: [
      {
        id: "lp2-02-q1",
        number: 1,
        statement: "The girl needs help to find out which person is Marcus.",
        answer: true,
        explanation: "Đúng (True): Bạn nữ hỏi 'Who is Marcus?' và 'Where?' vì bạn ấy không biết Marcus là ai.",
      },
      {
        id: "lp2-02-q2",
        number: 2,
        statement: "To find Marcus, start by looking at the people at a table.",
        answer: true,
        explanation: "Đúng (True): Bạn nam chỉ vị trí: 'Over there, at the table.'",
      },
      {
        id: "lp2-02-q3",
        number: 3,
        statement: "A black T-shirt would be a good clue for finding Marcus.",
        answer: false,
        explanation: "Sai (False): Marcus mặc áo phông trắng ('a white T-shirt'), không phải áo đen.",
      },
      {
        id: "lp2-02-q4",
        number: 4,
        statement: "George’s hair is dark and is not straight.",
        answer: true,
        explanation: "Đúng (True): George là cậu bạn có mái tóc xoăn tối màu ('curly dark hair' → không thẳng).",
      },
      {
        id: "lp2-02-q5",
        number: 5,
        statement: "If you put a name card on Marcus’s left, it should say Camilla.",
        answer: false,
        explanation: "Sai (False): Camilla ngồi bên phải Marcus ('The girl on his right is Camilla'), không phải bên trái.",
      },
    ],
  },
  {
    id: "lp2-03",
    number: 3,
    audioFile: "TN_TABT_Test03_L_P2.mp3",
    instruction: "You will listen to two people talking to a waiter at a restaurant. Listen twice. For statements 1–5, choose True or False.",
    transcript: `Waiter: Good evening.
Man: Can we have a table for two, please?
Waiter: Certainly, sir. Follow me.
Man: Thank you.
Waiter: This is your table.
Woman: Thanks. It's perfect!
Waiter: Would you like to order some drinks?
Man: Yes, please.
Waiter: What would you like? Or would you like to see the drinks menu?
Woman: I'd like to see the menu, please.
Waiter: Certainly. One moment.`,
    questions: [
      {
        id: "lp2-03-q1",
        number: 1,
        statement: "The two customers can stay and eat there.",
        answer: true,
        explanation: "Đúng (True): Nhà hàng có bàn cho 2 người và bồi bàn lập tức dẫn họ vào chỗ ngồi.",
      },
      {
        id: "lp2-03-q2",
        number: 2,
        statement: "The woman is happy with the place the waiter shows them.",
        answer: true,
        explanation: "Đúng (True): Người phụ nữ nói: 'Thanks. It's perfect!'",
      },
      {
        id: "lp2-03-q3",
        number: 3,
        statement: "If the waiter takes a drinks order now, he is following his plan.",
        answer: true,
        explanation: "Đúng (True): Bồi bàn chủ động hỏi: 'Would you like to order some drinks?'",
      },
      {
        id: "lp2-03-q4",
        number: 4,
        statement: "The next useful thing to bring the woman is a menu.",
        answer: true,
        explanation: "Đúng (True): Người phụ nữ yêu cầu xem thực đơn ('I'd like to see the menu, please').",
      },
      {
        id: "lp2-03-q5",
        number: 5,
        statement: "The staff should put these customers on a list of people who still need a table.",
        answer: false,
        explanation: "Sai (False): Hai vị khách đã được sắp xếp vào bàn rồi, không cần xếp danh sách chờ.",
      },
    ],
  },
  {
    id: "lp2-04",
    number: 4,
    audioFile: "TN_TABT_Test04_L_P2.mp3",
    instruction: "You will listen to a boy talking to a shop assistant about tablets. Listen twice. For statements 1–5, choose True or False.",
    transcript: `Shop assistant: Can I help you?
Boy: Yes, I'm looking for a tablet. This one is nice. How much is it?
Shop assistant: £250.
Boy: That's quite a lot. Have you got anything cheaper?
Shop assistant: Yes, the Spiral 4 is £150 and the Spiral 5 is £175.
Boy: Has the Spiral 4 got built-in 4G?
Shop assistant: No, it hasn't. But the Spiral 5 has. And it's got excellent battery life too.
Boy: OK, I'd like the Spiral 5, please.
Shop assistant: Could you come over to the till? That's £175.
Boy: Oh, can I have a case for it, please?
Shop assistant: These black cases are £25 or we've also got coloured cases for £30.
Boy: The black one is fine.
Shop assistant: That's £200 in total, please.
Boy: Can I pay by debit card?
Shop assistant: Yes, of course. Please enter your PIN. Here's your receipt.`,
    questions: [
      {
        id: "lp2-04-q1",
        number: 1,
        statement: "The first price the boy hears is two hundred and fifty pounds.",
        answer: true,
        explanation: "Đúng (True): Mức giá đầu tiên nhân viên báo là £250.",
      },
      {
        id: "lp2-04-q2",
        number: 2,
        statement: "A label showing £175 would be right for the Spiral 4.",
        answer: false,
        explanation: "Sai (False): Spiral 4 có giá £150; mức giá £175 là của Spiral 5.",
      },
      {
        id: "lp2-04-q3",
        number: 3,
        statement: "The shop assistant should put a Spiral 5 in the boy’s bag.",
        answer: true,
        explanation: "Đúng (True): Cậu bé chọn mua chiếc Spiral 5 ('OK, I'd like the Spiral 5, please.').",
      },
      {
        id: "lp2-04-q4",
        number: 4,
        statement: "The boy leaves without buying a coloured case.",
        answer: true,
        explanation: "Đúng (True): Cậu chọn ốp màu đen (£25) chứ không mua ốp nhiều màu (£30).",
      },
      {
        id: "lp2-04-q5",
        number: 5,
        statement: "The assistant will need to take cash for this sale.",
        answer: false,
        explanation: "Sai (False): Cậu bé thanh toán bằng thẻ ghi nợ ('Can I pay by debit card?'), không dùng tiền mặt.",
      },
    ],
  },
  {
    id: "lp2-05",
    number: 5,
    audioFile: "TN_TABT_Test05_L_P2.mp3",
    instruction: "You will listen to a speaker talking about climber Ueli Steck. Listen twice. For statements 1–5, choose True or False.",
    transcript: `Ueli Steck is a free solo climber. He climbs mountains on his own, and without ropes! Not only that, Ueli also climbs very fast. In fact, he is the fastest climber in the world. On 28 December 2008, Ueli, who is from Switzerland, decided to try and set a new world record. He planned to climb the Grandes Jorasses face of Mont Blanc in France, in less than three hours. The 1,220 metre climb usually takes three or four days! Ueli prepared carefully and did a lot of hard training before the climb. During the climb, the weather changed and became very bad, with strong winds and snow, but Ueli reached the top in just two hours and 21 minutes!`,
    questions: [
      {
        id: "lp2-05-q1",
        number: 1,
        statement: "Ueli is from Switzerland.",
        answer: true,
        explanation: "Đúng (True): Bài nghe nêu rõ 'Ueli, who is from Switzerland'.",
      },
      {
        id: "lp2-05-q2",
        number: 2,
        statement: "He sometimes climbs without a rope.",
        answer: true,
        explanation: "Đúng (True): Ueli là vận động viên leo núi solo tự do, leo một mình và không dùng dây ('without ropes').",
      },
      {
        id: "lp2-05-q3",
        number: 3,
        statement: "A time of three hours and ten minutes would meet his goal.",
        answer: false,
        explanation: "Sai (False): Mục tiêu của ông là leo dưới 3 tiếng ('in less than three hours'), nên 3 giờ 10 phút là không đạt.",
      },
      {
        id: "lp2-05-q4",
        number: 4,
        statement: "A story about how he got ready for the climb should include his training.",
        answer: true,
        explanation: "Đúng (True): Ông đã chuẩn bị rất kỹ lưỡng và tập luyện vất vả trước chuyến leo núi.",
      },
      {
        id: "lp2-05-q5",
        number: 5,
        statement: "A film of this climb should show a change to bad weather.",
        answer: true,
        explanation: "Đúng (True): Trong lúc leo núi, thời tiết đã chuyển xấu bất ngờ với gió mạnh và tuyết.",
      },
    ],
  },
  {
    id: "lp2-06",
    number: 6,
    audioFile: "TN_TABT_Test06_L_P2.mp3",
    instruction: "You will listen to Jonnie talking about the street outside his home. Listen twice. For statements 1–5, choose True or False.",
    transcript: `The noise starts at 7.30 outside my window. I can see everyone going to work in the centre of town. It's very busy for two hours, then it gets quieter. At five o'clock the noise gets louder again with all the cars and buses with people going home.`,
    questions: [
      {
        id: "lp2-06-q1",
        number: 1,
        statement: "Jonnie watches people on their way to work.",
        answer: true,
        explanation: "Đúng (True): Jonnie nói: 'I can see everyone going to work in the centre of town.'",
      },
      {
        id: "lp2-06-q2",
        number: 2,
        statement: "The morning is a noisy time in the town centre.",
        answer: true,
        explanation: "Đúng (True): Tiếng ồn bắt đầu từ 7h30 sáng và rất đông đúc suốt hai tiếng.",
      },
      {
        id: "lp2-06-q3",
        number: 3,
        statement: "A two-hour recording could cover the whole busy period he describes.",
        answer: true,
        explanation: "Đúng (True): Cậu nói rõ khoảng thời gian đông đúc buổi sáng kéo dài đúng 2 tiếng ('very busy for two hours').",
      },
      {
        id: "lp2-06-q4",
        number: 4,
        statement: "If you need a quiet time to record birds, five o’clock is a good choice.",
        answer: false,
        explanation: "Sai (False): Lúc 5 giờ chiều tiếng ồn lại lớn lên do người đi làm về ('At five o'clock the noise gets louder again').",
      },
      {
        id: "lp2-06-q5",
        number: 5,
        statement: "If you draw the evening street, you can include a bus.",
        answer: true,
        explanation: "Đúng (True): Buổi chiều tối có rất nhiều ô tô và xe buýt ('all the cars and buses').",
      },
    ],
  },
  {
    id: "lp2-07",
    number: 7,
    audioFile: "TN_TABT_Test07_L_P2.mp3",
    instruction: "You will listen to Lottie talking to Sam about going out. Listen twice. For statements 1–5, choose True or False.",
    transcript: `Lottie: Hi, Sam. Fred and I are going ice skating on Friday evening. Do you want to come too?
Sam: No, thanks. I don't really enjoy ice skating.
Lottie: Well, what are you doing on Saturday evening? Shall we go out then?
Sam: I'm afraid I can't. We've got relatives staying. But I'm free on Saturday morning. The new Bradley Cooper film is out. Do you fancy going to the cinema?
Lottie: Yes, I'd love to.
Sam: OK, let's meet at the cinema at 10.30.
Lottie: Cool.
Sam: And we can have lunch in a café after.
Lottie: That sounds fun. See you on Saturday!`,
    questions: [
      {
        id: "lp2-07-q1",
        number: 1,
        statement: "Sam does not enjoy ice skating very much.",
        answer: true,
        explanation: "Đúng (True): Sam từ chối vì 'I don't really enjoy ice skating.'",
      },
      {
        id: "lp2-07-q2",
        number: 2,
        statement: "Sam already has plans for Saturday evening.",
        answer: true,
        explanation: "Đúng (True): Tối thứ Bảy nhà Sam có họ hàng đến chơi ('We've got relatives staying').",
      },
      {
        id: "lp2-07-q3",
        number: 3,
        statement: "A Saturday morning film ticket would suit Sam.",
        answer: true,
        explanation: "Đúng (True): Sam rảnh sáng thứ Bảy và chính cậu rủ Lottie đi xem phim lúc 10h30 sáng.",
      },
      {
        id: "lp2-07-q4",
        number: 4,
        statement: "If you arrive at the cinema at eleven, you will be early for their meeting.",
        answer: false,
        explanation: "Sai (False): Họ hẹn gặp lúc 10h30, nên đến lúc 11h là bị muộn 30 phút chứ không phải sớm.",
      },
      {
        id: "lp2-07-q5",
        number: 5,
        statement: "Book a café table for them before the film.",
        answer: false,
        explanation: "Sai (False): Họ dự định đi ăn trưa ở quán café SAU khi xem phim ('in a café after'), không phải trước phim.",
      },
    ],
  },
  {
    id: "lp2-09",
    number: 9,
    audioFile: "TN_TABT_Test09_L_P2.mp3",
    instruction: "You will listen to a presenter talking to Gloria about cities. Listen twice. For statements 1–5, choose True or False.",
    transcript: `Presenter: Every year, The Economist magazine makes a list of the best cities in the world to live in. Gloria, what kind of cities are at the top?
Gloria: Well, they're all cities that are more or less the same size: not very big, but not very small, either. There are only two capital cities at the top: Vienna, capital of Austria, and the capital of Finland: Helsinki.
Presenter: Are there any other European cities in the top ten?
Gloria: Yes, Zurich in Switzerland. Zurich has the same number of points as Helsinki, so they're both tenth. That means we're talking about the top eleven cities here.
Presenter: Where are the other cities in the top eleven?
Gloria: We've got Auckland in New Zealand at number nine, and the rest are in Australia or Canada. Australia has four in the top eleven and Canada has three.
Presenter: Which is the best city to live in?
Gloria: According to The Economist, it's Melbourne, Australia.`,
    questions: [
      {
        id: "lp2-09-q1",
        number: 1,
        statement: "Gloria’s list includes places that are not very big.",
        answer: true,
        explanation: "Đúng (True): Gloria mô tả các thành phố đứng đầu đều 'not very big, but not very small, either'.",
      },
      {
        id: "lp2-09-q2",
        number: 2,
        statement: "Vienna is Austria’s capital city.",
        answer: true,
        explanation: "Đúng (True): Gloria nói rõ: 'Vienna, capital of Austria'.",
      },
      {
        id: "lp2-09-q3",
        number: 3,
        statement: "On a chart of the points, Zurich should be higher than Helsinki.",
        answer: false,
        explanation: "Sai (False): Zurich và Helsinki bằng điểm nhau và đồng hạng 10 ('Zurich has the same number of points as Helsinki').",
      },
      {
        id: "lp2-09-q4",
        number: 4,
        statement: "On a map of the top eleven, you should mark four Canadian cities.",
        answer: false,
        explanation: "Sai (False): Úc mới có 4 thành phố, còn Canada chỉ có 3 thành phố ('Australia has four ... and Canada has three').",
      },
      {
        id: "lp2-09-q5",
        number: 5,
        statement: "A report about Gloria’s first choice should have Melbourne in the title.",
        answer: true,
        explanation: "Đúng (True): Thành phố đáng sống nhất (số 1) trong danh sách là Melbourne, Úc.",
      },
    ],
  },
  {
    id: "lp2-10",
    number: 10,
    audioFile: "TN_TABT_Test10_L_P2.mp3",
    instruction: "You will listen to a girl helping a boy save his work. Listen twice. For statements 1–5, choose True or False.",
    transcript: `Boy: I hate this laptop!
Girl: Why? What's wrong?
Boy: It crashes all the time and I lose my work.
Girl: Have you got a back-up of your work? You should make one.
Boy: No, how do I do that?
Girl: Save all your documents to a DVD or to an external hard drive.
Boy: I haven't got any DVDs, or an external hard drive.
Girl: I've got a spare DVD here. You can use it, if you like.
Boy: OK. Thanks. What do I do?
Girl: Put the disk into the computer. Next, double-click on the disk to open it. After that, drag your folder of work to the disk.
Boy: There. It says 'copying 57 files'. ... Finished.
Girl: Good. Finally, eject the disk.`,
    questions: [
      {
        id: "lp2-10-q1",
        number: 1,
        statement: "The boy has had problems with his laptop stopping.",
        answer: true,
        explanation: "Đúng (True): Cậu bé phàn nàn laptop liên tục bị treo/sập ('It crashes all the time').",
      },
      {
        id: "lp2-10-q2",
        number: 2,
        statement: "His work already has a second copy when the girl starts helping.",
        answer: false,
        explanation: "Sai (False): Khi được hỏi đã có bản sao lưu ('back-up') chưa, cậu bé trả lời 'No'.",
      },
      {
        id: "lp2-10-q3",
        number: 3,
        statement: "If the boy needs a disk for the job, he can use the girl’s.",
        answer: true,
        explanation: "Đúng (True): Bạn nữ nói: 'I've got a spare DVD here. You can use it, if you like.'",
      },
      {
        id: "lp2-10-q4",
        number: 4,
        statement: "A list of everything the boy copies should have 57 files on it.",
        answer: true,
        explanation: "Đúng (True): Màn hình hiển thị 'copying 57 files'.",
      },
      {
        id: "lp2-10-q5",
        number: 5,
        statement: "At the end, leaving the disk in the laptop would follow the girl’s advice.",
        answer: false,
        explanation: "Sai (False): Bước cuối cùng bạn nữ dặn phải lấy đĩa ra ('Finally, eject the disk').",
      },
    ],
  },
  {
    id: "lp2-12",
    number: 12,
    audioFile: "TN_TABT_Test12_L_P2.mp3",
    instruction: "You will listen to an interviewer talking to Stacey about food from the countryside. Listen twice. For statements 1–5, choose True or False.",
    transcript: `Interviewer: Stacey, you are a wild forager. What exactly do you do?
Stacey: I go with my friends and we look for food in the forest. We believe that we can eat what is already there. We grow too much food and it isn't good for the environment. We study plants and find food that is good to eat in the wild.
Interviewer: When do you go?
Stacey: We go to the countryside most weekends in spring, summer and autumn.
Interviewer: And what kind of food do you like?
Stacey: I love mushrooms! There are so many different kinds of mushrooms and they are delicious! I also love the different leaves and fruit of some plants.
Interviewer: Do you do any shopping for food?
Stacey: Yes, of course! I still buy things from shops.`,
    questions: [
      {
        id: "lp2-12-q1",
        number: 1,
        statement: "Stacey thinks people grow more food than they need.",
        answer: true,
        explanation: "Đúng (True): Stacey nói: 'We grow too much food and it isn't good for the environment.'",
      },
      {
        id: "lp2-12-q2",
        number: 2,
        statement: "She finds out about plants before eating them.",
        answer: true,
        explanation: "Đúng (True): Cô nghiên cứu kỹ các loài cây ('We study plants and find food that is good to eat').",
      },
      {
        id: "lp2-12-q3",
        number: 3,
        statement: "If you want to join her in the countryside, winter is the only possible season.",
        answer: false,
        explanation: "Sai (False): Cô đi vào mùa xuân, mùa hè và mùa thu ('in spring, summer and autumn'), không phải chỉ mùa đông.",
      },
      {
        id: "lp2-12-q4",
        number: 4,
        statement: "A mushroom dish would suit Stacey’s taste.",
        answer: true,
        explanation: "Đúng (True): Stacey rất thích nấm ('I love mushrooms... they are delicious!').",
      },
      {
        id: "lp2-12-q5",
        number: 5,
        statement: "A story about Stacey should say that she gets all her food outside shops.",
        answer: false,
        explanation: "Sai (False): Khi được hỏi có đi mua đồ ăn ở cửa hàng không, cô trả lời 'Yes, of course!'",
      },
    ],
  },
  {
    id: "lp2-13",
    number: 13,
    audioFile: "TN_TABT_Test13_L_P2.mp3",
    instruction: "You will listen to a person showing someone a new home and garden. Listen twice. For statements 1–5, choose True or False.",
    transcript: `Come in and through here into the garden. It’s really pretty, don’t you think? Now go through this door. Do you like it? It’s smaller than my last home, but it’s more comfortable and so much nicer. Look out of the window and you can see trees and fields. It’s a wonderful view!`,
    questions: [
      {
        id: "lp2-13-q1",
        number: 1,
        statement: "The speaker likes the look of the garden.",
        answer: true,
        explanation: "Đúng (True): Người nói khen khu vườn rất xinh đẹp ('It’s really pretty, don’t you think?').",
      },
      {
        id: "lp2-13-q2",
        number: 2,
        statement: "Space is one reason the speaker gives for calling the new home bigger.",
        answer: false,
        explanation: "Sai (False): Ngôi nhà mới NHỎ HƠN ngôi nhà cũ ('It’s smaller than my last home').",
      },
      {
        id: "lp2-13-q3",
        number: 3,
        statement: "If comfort matters most, the speaker would choose the new home over the old one.",
        answer: true,
        explanation: "Đúng (True): Người nói nhận xét ngôi nhà mới thoải mái và dễ chịu hơn nhiều ('more comfortable and so much nicer').",
      },
      {
        id: "lp2-13-q4",
        number: 4,
        statement: "A drawing of the view should include trees and fields.",
        answer: true,
        explanation: "Đúng (True): Nhìn ra cửa sổ có thể thấy cây cối và cánh đồng ('you can see trees and fields').",
      },
      {
        id: "lp2-13-q5",
        number: 5,
        statement: "An unhappy face would show how the speaker feels about the view.",
        answer: false,
        explanation: "Sai (False): Người nói khen đó là một khung cảnh tuyệt vời ('It’s a wonderful view!').",
      },
    ],
  },
  {
    id: "lp2-17",
    number: 17,
    audioFile: "TN_TABT_Test17_L_P2.mp3",
    instruction: "You will listen to Sam and Kylie talking about activities for camp. Listen twice. For statements 1–5, choose True or False.",
    transcript: `Sam: Hi, Kylie. It's Sam. Are you going to the activity camp next week?
Kylie: Yes, I am. And I need to choose my activities.
Sam: Me too. Why don't we choose the same ones?
Kylie: Great idea! Do you fancy playing water polo?
Sam: I'd rather not. I'm not very good at swimming. I think hockey would be better.
Kylie: I don't really fancy doing that. I'd prefer to do athletics.
Sam: OK. I like athletics too. What about our second activity? Would you like to try climbing?
Kylie: I don't think that's a good idea. I'm scared of heights! Do you fancy doing judo instead?
Sam: OK. Good idea!`,
    questions: [
      {
        id: "lp2-17-q1",
        number: 1,
        statement: "Sam would like to be in the same activities as Kylie.",
        answer: true,
        explanation: "Đúng (True): Sam đề xuất: 'Why don't we choose the same ones?'",
      },
      {
        id: "lp2-17-q2",
        number: 2,
        statement: "Swimming is one of Sam’s strongest sports.",
        answer: false,
        explanation: "Sai (False): Sam thừa nhận cậu không giỏi bơi ('I'm not very good at swimming').",
      },
      {
        id: "lp2-17-q3",
        number: 3,
        statement: "If Kylie has to choose between hockey and athletics, put her name down for athletics.",
        answer: true,
        explanation: "Đúng (True): Kylie không thích khúc côn cầu mà thích điền kinh hơn ('I'd prefer to do athletics').",
      },
      {
        id: "lp2-17-q4",
        number: 4,
        statement: "A climbing session would give Kylie the new activity she asks for.",
        answer: false,
        explanation: "Sai (False): Kylie từ chối leo núi vì cô sợ độ cao ('I'm scared of heights!').",
      },
      {
        id: "lp2-17-q5",
        number: 5,
        statement: "On their form, write judo in the second box.",
        answer: true,
        explanation: "Đúng (True): Cả hai thống nhất chọn judo làm hoạt động thứ hai ('Do you fancy doing judo instead? OK. Good idea!').",
      },
    ],
  },
  {
    id: "lp2-18",
    number: 18,
    audioFile: "TN_TABT_Test18_L_P2.mp3",
    instruction: "You will listen to Tim talking to Anna about a family photo. Listen twice. For statements 1–5, choose True or False.",
    transcript: `Tim: That's a nice photo. Is that your dad?
Anna: No, it isn't. That's Zak, my uncle. He's my mum's brother. And that's his son, Ben.
Tim: So Ben is your cousin.
Anna: That's right. And Ben has got a sister, Grace.
Tim: And is that Grace in the photo?
Anna: No, that's me! But that isn't my mum, it's my aunt, Emma. She's Zak's wife.
Tim: Where are your brother and sister?
Anna: My brother isn't there. Ellie is behind the camera.`,
    questions: [
      {
        id: "lp2-18-q1",
        number: 1,
        statement: "Zak is Anna’s father.",
        answer: false,
        explanation: "Sai (False): Zak là cậu của Anna (anh/em trai của mẹ Anna), không phải bố.",
      },
      {
        id: "lp2-18-q2",
        number: 2,
        statement: "Ben and Anna are cousins.",
        answer: true,
        explanation: "Đúng (True): Ben là con trai của cậu Zak nên Ben là anh/em họ ('cousin') của Anna.",
      },
      {
        id: "lp2-18-q3",
        number: 3,
        statement: "Grace and Ben are children in the same family.",
        answer: true,
        explanation: "Đúng (True): Grace là chị/em gái của Ben ('Ben has got a sister, Grace').",
      },
      {
        id: "lp2-18-q4",
        number: 4,
        statement: "In a family tree, write Emma in the space for Anna’s mother.",
        answer: false,
        explanation: "Sai (False): Emma là mợ (vợ của cậu Zak), không phải mẹ của Anna ('that isn't my mum, it's my aunt, Emma').",
      },
      {
        id: "lp2-18-q5",
        number: 5,
        statement: "If you want to thank the person taking the photo, thank Ellie.",
        answer: true,
        explanation: "Đúng (True): Ellie chính là người đứng sau máy ảnh chụp bức hình ('Ellie is behind the camera').",
      },
    ],
  },
  {
    id: "lp2-20",
    number: 20,
    audioFile: "TN_TABT_Test20_L_P2.mp3",
    instruction: "You will listen to a guest ordering breakfast from a waiter. Listen twice. For statements 1–5, choose True or False.",
    transcript: `Waiter: Can I help you?
Guest: Oh, hello. Can I order some breakfast, please?
Waiter: Of course. What can I get for you?
Guest: Some cereal, please. With milk.
Waiter: Certainly. Anything else?
Guest: Yes. Can I have some toast?
Waiter: Toast. Yes. With butter and jam?
Guest: Yes, please.
Waiter: Any eggs?
Guest: Eggs? No, thank you. Just cereal and toast.
Waiter: And would you like some tea or some coffee?
Guest: No, thanks. Just orange juice.`,
    questions: [
      {
        id: "lp2-20-q1",
        number: 1,
        statement: "The guest would like milk on the cereal.",
        answer: true,
        explanation: "Đúng (True): Vị khách gọi: 'Some cereal, please. With milk.'",
      },
      {
        id: "lp2-20-q2",
        number: 2,
        statement: "Toast is part of the order.",
        answer: true,
        explanation: "Đúng (True): Vị khách gọi thêm bánh mì nướng ('Yes. Can I have some toast?').",
      },
      {
        id: "lp2-20-q3",
        number: 3,
        statement: "The waiter offers two things to put on toast.",
        answer: true,
        explanation: "Đúng (True): Người phục vụ gợi ý 2 món ăn kèm bánh mì nướng là bơ và mứt ('With butter and jam?').",
      },
      {
        id: "lp2-20-q4",
        number: 4,
        statement: "The cook should start making eggs for this guest.",
        answer: false,
        explanation: "Sai (False): Vị khách từ chối món trứng ('Eggs? No, thank you.').",
      },
      {
        id: "lp2-20-q5",
        number: 5,
        statement: "When you prepare the drink, choose orange juice.",
        answer: true,
        explanation: "Đúng (True): Khách không uống trà hay cà phê mà chỉ gọi nước cam ('Just orange juice').",
      },
    ],
  },
]
