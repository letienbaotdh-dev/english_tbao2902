import type { ReadingPassage } from "./types"

export const READING_PART_2: ReadingPassage[] = [
  {
    id: "rp2-01",
    number: 1,
    title: "Bài đọc 01 — What do you do in your FREE TIME?",
    instruction: "Read the passage. For questions 1–5, choose A, B or C.",
    passage: `What do you do in your FREE TIME?
Four readers tell us about their favourite activities.

Hermione
I like watching cat videos on YouTube every day. I love taking photos of them, too, cats that I see when I’m outside – I try to get photos of lots of different kinds. And I collect things with cats on them – you know, cards or notebooks or T-shirts, things like that. But we can’t have cats at home because my dad can’t stand them!

Andy
I can’t stand having nothing to do – for example, when I wait for the bus or in the queue at the fast food place – so I always have my puzzle app on my mobile. And it’s great because I never get bored.

Natalie
My favourite thing is looking at maps online. I like using ‘street view’ and I imagine myself walking in a street somewhere. My dream is to go to New York, so I often ‘walk’ in the streets there.

Lucy
I don’t really like sport – I hate running and doing exercise and all that – but I’m crazy about the New Zealand rugby team, the All Blacks. It’s because my uncle and aunt live there and they love rugby, so I watch the games and collect anything I can about them! I have a book that I put photos and newspaper articles in.`,
    questions: [
      {
        id: "rp2-01-q1",
        number: 1,
        prompt: "Which things does Hermione like to do with cats?",
        options: [
          "Look at photos",
          "Watch films",
          "Watch cat videos and take photos",
        ],
        answer: 2,
        evidence: "I like watching cat videos on YouTube every day. I love taking photos of them, too",
        explanation: "Hermione nói rõ cô thích xem video mèo trên YouTube mỗi ngày và chụp ảnh mèo.",
      },
      {
        id: "rp2-01-q2",
        number: 2,
        prompt: "Why does Andy keep a puzzle app on his phone?",
        options: [
          "It tells him when his bus will come.",
          "It gives him something to do while he waits.",
          "It helps him find a place to eat.",
        ],
        answer: 1,
        evidence: "when I wait for the bus or in the queue at the fast food place – so I always have my puzzle app on my mobile.",
        explanation: "Andy không chịu được việc rảnh rỗi không có gì làm lúc chờ xe buýt hoặc xếp hàng, nên dùng ứng dụng giải đố để không bị chán.",
      },
      {
        id: "rp2-01-q3",
        number: 3,
        prompt: "What does Natalie mean when she says she walks in New York?",
        options: [
          "She takes photos on her way to school.",
          "She visits her family there each week.",
          "She looks at streets on her screen.",
        ],
        answer: 2,
        evidence: "I like using ‘street view’ and I imagine myself walking in a street somewhere.",
        explanation: "Natalie dùng tính năng 'street view' trên bản đồ trực tuyến để ngắm các con phố ở New York trên màn hình.",
      },
      {
        id: "rp2-01-q4",
        number: 4,
        prompt: "Why would Lucy want an old photo of the All Blacks?",
        options: [
          "She likes to take photos of rugby players.",
          "She wants to play rugby like her uncle.",
          "She could add it to the book she keeps about the team.",
        ],
        answer: 2,
        evidence: "I have a book that I put photos and newspaper articles in.",
        explanation: "Lucy có một cuốn sổ sưu tầm để dán ảnh và các bài báo về đội bóng bầu dục All Blacks.",
      },
      {
        id: "rp2-01-q5",
        number: 5,
        prompt: "Which gift should Hermione’s friend give her?",
        options: [
          "A notebook with a picture of a cat on the cover.",
          "A kitten to look after in her room.",
          "A book about the All Blacks.",
        ],
        answer: 0,
        evidence: "I collect things with cats on them – you know, cards or notebooks or T-shirts... But we can’t have cats at home",
        explanation: "Hermione sưu tầm đồ vật có hình mèo (như sổ tay) và nhà cô không được nuôi mèo thật vì bố không chịu được mèo.",
      },
    ],
  },
  {
    id: "rp2-02",
    number: 2,
    title: "Bài đọc 02 — Banknotes Around the World",
    instruction: "Read the passage. For questions 1–5, choose A, B or C.",
    passage: `Banknotes Around the World

A banknote is paper money. Think about a note you know. What pictures can you see on it? The examples here show how pictures on money can tell you something about a country.

Mexico
Look at the 500-peso note with Frida Kahlo on it. Kahlo was a Mexican artist. Other Mexican notes also show people from the country’s history and places you can visit.

Europe
People in many countries use euros. The notes have the same designs in all these countries. Look at one side and you will see a gate, a window or an entrance. Turn the note over and you will see a bridge. The pictures show different kinds of buildings in Europe.

Turkey
People pay in Turkish lira. There are six different notes in the set described here. The front shows Kemal Atatürk. The person you see on the other side changes from one note to another.

Brazil
People use reais. The notes come in different colours. Look on the back and you might find a bird, a fish or another animal. The 50-real note in this set shows a jaguar, a large wild cat.`,
    questions: [
      {
        id: "rp2-02-q1",
        number: 1,
        prompt: "Which banknote shows something about art?",
        options: [
          "The Brazilian 50-real note.",
          "A euro note.",
          "The 500-peso note.",
        ],
        answer: 2,
        evidence: "Look at the 500-peso note with Frida Kahlo on it. Kahlo was a Mexican artist.",
        explanation: "Tờ 500 peso của Mexico in hình nữ họa sĩ Frida Kahlo.",
      },
      {
        id: "rp2-02-q2",
        number: 2,
        prompt: "Which is true about euro notes?",
        options: [
          "Several countries use the same designs.",
          "Each country uses a different bridge.",
          "Only one country uses euro notes.",
        ],
        answer: 0,
        evidence: "People in many countries use euros. The notes have the same designs in all these countries.",
        explanation: "Nhiều quốc gia châu Âu dùng đồng euro và thiết kế tờ tiền giống nhau ở tất cả các nước đó.",
      },
      {
        id: "rp2-02-q3",
        number: 3,
        prompt: "What is the same on all Turkish notes?",
        options: [
          "The person on the front.",
          "The person on the back.",
          "The number on the note.",
        ],
        answer: 0,
        evidence: "The front shows Kemal Atatürk. The person you see on the other side changes from one note to another.",
        explanation: "Mặt trước tất cả các tờ tiền Thổ Nhĩ Kỳ đều in hình Kemal Atatürk, chỉ mặt sau mới thay đổi nhân vật.",
      },
      {
        id: "rp2-02-q4",
        number: 4,
        prompt: "What does the text say about the colours of Brazilian notes?",
        options: [
          "They have different colours.",
          "They are all green.",
          "Only the 50-real note has any colour.",
        ],
        answer: 0,
        evidence: "The notes come in different colours.",
        explanation: "Bài đọc nêu rõ các tờ tiền real của Brazil có nhiều màu sắc khác nhau.",
      },
      {
        id: "rp2-02-q5",
        number: 5,
        prompt: "Which note shows an animal from the cat family?",
        options: [
          "The Brazilian 50-real note.",
          "A euro note.",
          "A Turkish note.",
        ],
        answer: 0,
        evidence: "The 50-real note in this set shows a jaguar, a large wild cat.",
        explanation: "Tờ 50 real của Brazil in hình báo đốm Mỹ (jaguar) – một loài mèo hoang lớn thuộc họ mèo.",
      },
    ],
  },
  {
    id: "rp2-03",
    number: 3,
    title: "Bài đọc 03 — DryBath: A Way to Save Water",
    instruction: "Read the passage. For questions 1–5, choose A, B or C.",
    passage: `DryBath: A Way to Save Water

Ludwick Marishane was talking to friends in South Africa. They wondered if you could clean your skin without taking a bath. Ludwick liked the idea, so he took out his mobile phone and began to read about water online.
He learned that millions of people had no clean water. He read about an eye disease called ‘trachoma’. People in the story washed their faces with dirty water and some became ill. Ludwick began to think about daily life in places where clean water was hard to find. How could people keep their skin clean and save the water they had?
Ludwick used his phone to write down his ideas for a gel, something soft you can put on your skin. He kept working on it at university and talked to people who could help. Three years later, he had a gel that people could use to clean their skin without a bath. He called it DryBath.
Ludwick wants to make other useful things. He also wants to help young people turn their own ideas into things that other people can use.`,
    questions: [
      {
        id: "rp2-03-q1",
        number: 1,
        prompt: "How did Ludwick know that millions of people around the world did not have clean water?",
        options: [
          "He took a bath with his friends.",
          "He used his mobile to do some research on the internet.",
          "He won prizes at university.",
        ],
        answer: 1,
        evidence: "he took out his mobile phone and began to read about water online. He learned that millions of people had no clean water.",
        explanation: "Ludwick dùng điện thoại di động để đọc thông tin về nước trên mạng internet.",
      },
      {
        id: "rp2-03-q2",
        number: 2,
        prompt: "Why does the writer mention ‘trachoma’?",
        options: [
          "To explain how to make the gel.",
          "To show one problem linked to dirty water.",
          "To say where Ludwick went to university.",
        ],
        answer: 1,
        evidence: "He read about an eye disease called ‘trachoma’. People in the story washed their faces with dirty water and some became ill.",
        explanation: "Tác giả nhắc tới bệnh đau mắt hột 'trachoma' như một ví dụ về vấn đề sức khỏe gây ra bởi nước bẩn.",
      },
      {
        id: "rp2-03-q3",
        number: 3,
        prompt: "When is DryBath gel useful?",
        options: [
          "When you want to find a river.",
          "When you don't have water to wash.",
          "When you need to clean your bath.",
        ],
        answer: 1,
        evidence: "a gel that people could use to clean their skin without a bath.",
        explanation: "DryBath là loại gel giúp làm sạch da mà không cần nước tắm.",
      },
      {
        id: "rp2-03-q4",
        number: 4,
        prompt: "How does DryBath help people save water?",
        options: [
          "It helps people fill their baths.",
          "It turns the gel into drinking water.",
          "It helps people wash without water.",
        ],
        answer: 2,
        evidence: "How could people keep their skin clean and save the water they had? ... clean their skin without a bath.",
        explanation: "Gel DryBath giúp người dùng làm sạch cơ thể mà không cần sử dụng nước.",
      },
      {
        id: "rp2-03-q5",
        number: 5,
        prompt: "Who can Ludwick help with his work?",
        options: [
          "Students who want to buy mobile phones.",
          "People who want to become doctors.",
          "Young people who have ideas for new products.",
        ],
        answer: 2,
        evidence: "He also wants to help young people turn their own ideas into things that other people can use.",
        explanation: "Ludwick muốn giúp những người trẻ biến ý tưởng của họ thành các sản phẩm hữu ích.",
      },
    ],
  },
  {
    id: "rp2-04",
    number: 4,
    title: "Bài đọc 04 — EATING Around the World (Kulusuk)",
    instruction: "Read the passage. For questions 1–5, choose A, B or C.",
    passage: `EATING Around the World

My name is Matt Silver. I’m writing this from Kulusuk, an Inuit village in Greenland. It’s a pleasant place in summer, with mild temperatures and fantastic views of the icebergs on the sea just in front of the village.
It’s a popular place for tourists in those months. But winters are long and hard, and life for the 250 people in the village isn’t easy at all. The roads are covered in ice, and the sea is frozen, too.
The Inuit don’t have a lot of choices for food. The summer is too short for the Inuit to grow vegetables. They sometimes find berries during the warmer months. And they eat seaweed. But there are no other vegetables, so they don’t eat enough greens. There is a shop in the village, but during the winter it doesn’t get any fresh vegetables.
This is why the Inuit eat lots of raw and boiled meat. They eat sea animals – seals, whales and fish – and they eat reindeer and other land animals. These animals have a lot of fat on them because it keeps them warm in the freezing temperatures.`,
    questions: [
      {
        id: "rp2-04-q1",
        number: 1,
        prompt: "Which country is Matt writing from?",
        options: ["Inuit village", "The icebergs", "Greenland."],
        answer: 2,
        evidence: "I’m writing this from Kulusuk, an Inuit village in Greenland.",
        explanation: "Matt đang viết từ ngôi làng Kulusuk ở Greenland.",
      },
      {
        id: "rp2-04-q2",
        number: 2,
        prompt: "Why is it harder to bring food to the village in winter?",
        options: [
          "Ice makes travel difficult.",
          "The village shop moves away.",
          "People only travel in summer holidays.",
        ],
        answer: 0,
        evidence: "The roads are covered in ice, and the sea is frozen, too.",
        explanation: "Mùa đông đường sá phủ đầy băng và biển cũng đóng băng khiến việc đi lại, vận chuyển thực phẩm rất khó khăn.",
      },
      {
        id: "rp2-04-q3",
        number: 3,
        prompt: "Why do people in Kulusuk grow few vegetables?",
        options: [
          "The warm season is very short.",
          "They prefer fruit from their gardens.",
          "They have no land near their homes.",
        ],
        answer: 0,
        evidence: "The summer is too short for the Inuit to grow vegetables.",
        explanation: "Mùa hè quá ngắn nên người Inuit không thể trồng rau.",
      },
      {
        id: "rp2-04-q4",
        number: 4,
        prompt: "When can visitors see the sea without ice?",
        options: [
          "In summer.",
          "When the roads are covered in ice.",
          "In the middle of winter.",
        ],
        answer: 0,
        evidence: "It’s a pleasant place in summer, with mild temperatures and fantastic views of the icebergs on the sea ... But winters ... the sea is frozen, too.",
        explanation: "Mùa đông biển bị đóng băng, còn mùa hè thời tiết ôn hòa hơn nên du khách có thể nhìn thấy mặt biển.",
      },
      {
        id: "rp2-04-q5",
        number: 5,
        prompt: "What can people in Kulusuk use to cook a meal in winter?",
        options: [
          "Fish from the area.",
          "Tomatoes from a local field.",
          "Fresh carrots from a garden.",
        ],
        answer: 0,
        evidence: "during the winter it doesn’t get any fresh vegetables. ... They eat sea animals – seals, whales and fish",
        explanation: "Mùa đông không có rau tươi, người dân chủ yếu ăn thịt các động vật biển như hải cẩu, cá voi, cá và tuần lộc.",
      },
    ],
  },
  {
    id: "rp2-05",
    number: 5,
    title: "Bài đọc 05 — FAMILY TRADITIONS",
    instruction: "Read the passage. For questions 1–5, choose A, B or C.",
    passage: `FAMILY TRADITIONS

FIRST DAY AT SCHOOL – GERMANY
For the first day of school, parents give their children a large piece of paper rolled into a cone, like the shape of an ice cream cone called a ‘Schultüte’. Inside there are things for school and sweets.

REMEMBERING YOUR ANCESTORS – JAPAN
In traditional Japanese houses you often find a ‘butsudan’. A ‘butsudan’ is a special place where you go to remember your dead relatives. People usually put things on the butsudan for family members who lived long ago: a book, some flowers or a bowl of rice, for example. Adults also tell stories about these people to their children so they are not forgotten.

LOOKING AFTER ANIMALS – INDIA
Looking after an animal helps a child learn to give it food and care every day. Every year in India there is a Hindu festival called Thai Pongal. During the festival families feed cows and birds to give thanks for these animals.

WRITING POEMS – THE NETHERLANDS
In the Netherlands people celebrate the winter holiday on the 5th December. This holiday is called Sinterklaas. Each member of the family writes their name on a piece of paper and puts it in a hat. Everyone then takes a name from the hat and writes a poem about this person. Everyone sits in a circle and reads out their poems.`,
    questions: [
      {
        id: "rp2-05-q1",
        number: 1,
        prompt: "What is a Schultüte?",
        options: [
          "A paper cone with school things and sweets.",
          "A place to remember dead relatives.",
          "A hat with names on pieces of paper.",
        ],
        answer: 0,
        evidence: "a large piece of paper rolled into a cone ... called a ‘Schultüte’. Inside there are things for school and sweets.",
        explanation: "Schultüte là chiếc phễu giấy chứa đồ dùng học tập và bánh kẹo tặng trẻ em Đức ngày đầu đi học.",
      },
      {
        id: "rp2-05-q2",
        number: 2,
        prompt: "Why do adults tell children stories at the ‘butsudan’?",
        options: [
          "To help them remember people in their family.",
          "To help them choose names for a poem.",
          "To teach them to make a school gift.",
        ],
        answer: 0,
        evidence: "Adults also tell stories about these people to their children so they are not forgotten.",
        explanation: "Người lớn kể chuyện về tổ tiên để con trẻ không quên những người thân đã khuất trong gia đình.",
      },
      {
        id: "rp2-05-q3",
        number: 3,
        prompt: "What do children learn by feeding an animal every day?",
        options: [
          "That cows make good school presents.",
          "That animals need care.",
          "That all pets eat rice.",
        ],
        answer: 1,
        evidence: "Looking after an animal helps a child learn to give it food and care every day.",
        explanation: "Việc chăm sóc động vật giúp trẻ học được rằng động vật cần được cho ăn và chăm sóc hằng ngày.",
      },
      {
        id: "rp2-05-q4",
        number: 4,
        prompt: "What should people prepare for someone at Sinterklaas?",
        options: [
          "A story about their pet cow.",
          "A school bag for them.",
          "A poem about them.",
        ],
        answer: 2,
        evidence: "Everyone then takes a name from the hat and writes a poem about this person.",
        explanation: "Vào lễ Sinterklaas ở Hà Lan, mỗi người bốc thăm một cái tên và viết một bài thơ về người đó.",
      },
      {
        id: "rp2-05-q5",
        number: 5,
        prompt: "What can people do to celebrate Thai Pongal?",
        options: [
          "Write names and put them in a hat.",
          "Give food to birds.",
          "Fill paper cones with pens.",
        ],
        answer: 1,
        evidence: "During the festival families feed cows and birds to give thanks for these animals.",
        explanation: "Trong lễ hội Thai Pongal ở Ấn Độ, các gia đình cho bò và chim ăn để bày tỏ lòng biết ơn.",
      },
    ],
  },
  {
    id: "rp2-06",
    number: 6,
    title: "Bài đọc 06 — Creepy-Crawlies: Superfood of the Future?",
    instruction: "Read the passage. For questions 1–5, choose A, B or C.",
    passage: `Creepy-Crawlies – The Superfood of the Future?

The number of people in the world is growing fast – every year there are about 70 million more people.
Many people eat too much meat – steaks, beef burgers, sausages, etc. That’s not good for us and we need big farms to produce all that meat. The farms already use 30% of all the world’s land: they make gases that warm the planet and use a lot of water and energy.
We can eat meat only one or two days a week, for example, and eat more vegetables – that’s healthy.
We can also eat some different types of meat – creepy-crawlies! That’s right, insects like grasshoppers and flies, and other small animals like worms. They’ve got a lot of protein, something in food that helps our bodies grow. Protein is very important for our health, and it’s good for our hair and our skin.
Protein keeps our muscles and bones in good condition, too.
There are two more reasons why insects are good food options: insect farms don’t need so much water and energy. Also, they don’t use so much space.
For some people in countries in Asia and Latin America, eating insects is not unusual. But for people in Europe and many other countries, it seems very strange.`,
    questions: [
      {
        id: "rp2-06-q1",
        number: 1,
        prompt: "How many more people are there each year?",
        options: [
          "About two million.",
          "About 70 million.",
          "About 30 million.",
        ],
        answer: 1,
        evidence: "every year there are about 70 million more people.",
        explanation: "Câu đầu tiên nêu rõ mỗi năm thế giới tăng thêm khoảng 70 triệu người.",
      },
      {
        id: "rp2-06-q2",
        number: 2,
        prompt: "Why is it a good idea to eat less meat?",
        options: [
          "Vegetables can only grow on meat farms.",
          "Eating less meat makes farms bigger.",
          "Meat farms need a lot of land and water.",
        ],
        answer: 2,
        evidence: "The farms already use 30% of all the world’s land: they make gases that warm the planet and use a lot of water and energy.",
        explanation: "Các trang trại chăn nuôi lấy thịt chiếm tới 30% diện tích đất thế giới và tiêu tốn rất nhiều nước, năng lượng.",
      },
      {
        id: "rp2-06-q3",
        number: 3,
        prompt: "Why does the writer talk about hair, skin and muscles?",
        options: [
          "To name the parts of an insect.",
          "To explain why farms need water.",
          "To explain how protein helps the body.",
        ],
        answer: 2,
        evidence: "Protein is very important for our health, and it’s good for our hair and our skin. Protein keeps our muscles and bones in good condition, too.",
        explanation: "Tác giả nhắc tới tóc, da và cơ bắp để giải thích lợi ích của protein đối với cơ thể.",
      },
      {
        id: "rp2-06-q4",
        number: 4,
        prompt: "Which type of farm is a good choice when there is little land and water?",
        options: [
          "A large beef farm.",
          "A small insect farm.",
          "A large dairy farm.",
        ],
        answer: 1,
        evidence: "insect farms don’t need so much water and energy. Also, they don’t use so much space.",
        explanation: "Trang trại nuôi côn trùng không tốn nhiều nước, năng lượng hay diện tích đất.",
      },
      {
        id: "rp2-06-q5",
        number: 5,
        prompt: "Where would people be more familiar with eating insects?",
        options: [
          "In every country in Europe.",
          "In places where people eat no meat.",
          "In parts of Asia and Latin America.",
        ],
        answer: 2,
        evidence: "For some people in countries in Asia and Latin America, eating insects is not unusual.",
        explanation: "Ở một số quốc gia thuộc châu Á và Mỹ Latinh, việc ăn côn trùng không hề xa lạ.",
      },
    ],
  },
  {
    id: "rp2-07",
    number: 7,
    title: "Bài đọc 07 — SUZIE SAVES HER MUM",
    instruction: "Read the passage. For questions 1–5, choose A, B or C.",
    passage: `SUZIE SAVES HER MUM

One day Suzie McCash went shopping with her mum. Suzie was four years old. Her mum didn't feel very well at the shops, so they went home.
In the house, Suzie's mum went to lie on the sofa. Her eyes were shut and it wasn't easy for her to breathe. Suzie went to the house next door, but the neighbours weren't there. So she phoned 999 – the emergency telephone number for the police.
The police officer was very kind and Suzie was calm.
OFFICER: 'What's your mummy doing now?'
SUZIE: 'Um, she's just sitting on the sofa and she's doing nothing.'
OFFICER: 'Are her eyes open?'
SUZIE: 'No, they're shut.'
Soon the police were at their house and an ambulance was there, too. About an hour later, Suzie's mum was OK again. A doctor said: 'Her mummy was very sick. Without Suzie's phone call, her mummy might be dead now.'
Suzie's story was in the newspapers and people were surprised and happy about it. She was a very brave girl and, a year later, she was in the news again because she was named a Child of Courage at the Pride of Britain Awards for helping her mother.`,
    questions: [
      {
        id: "rp2-07-q1",
        number: 1,
        prompt: "Where was Suzie’s mum when they went back to the house?",
        options: [
          "At the shops.",
          "In the house next door.",
          "On the sofa.",
        ],
        answer: 2,
        evidence: "In the house, Suzie's mum went to lie on the sofa.",
        explanation: "Khi về nhà, mẹ của Suzie nằm trên ghế sofa.",
      },
      {
        id: "rp2-07-q2",
        number: 2,
        prompt: "Why did Suzie try the house next door?",
        options: [
          "She wanted someone to help her mum.",
          "She thought her mum was next door.",
          "She wanted to go shopping.",
        ],
        answer: 0,
        evidence: "Her eyes were shut and it wasn't easy for her to breathe. Suzie went to the house next door, but the neighbours weren't there.",
        explanation: "Mẹ Suzie khó thở và nhắm mắt nên bé sang nhà hàng xóm để tìm người giúp đỡ.",
      },
      {
        id: "rp2-07-q3",
        number: 3,
        prompt: "How did Suzie help the officer understand the problem?",
        options: [
          "She asked him to phone a neighbour.",
          "She gave him her mother’s shopping list.",
          "She described what her mother was doing.",
        ],
        answer: 2,
        evidence: "SUZIE: 'Um, she's just sitting on the sofa and she's doing nothing.' ... 'No, they're shut.'",
        explanation: "Suzie bình tĩnh mô tả tình trạng của mẹ (đang ngồi bất động trên sofa, nhắm mắt) cho cảnh sát.",
      },
      {
        id: "rp2-07-q4",
        number: 4,
        prompt: "Which is the best title for Suzie’s story?",
        options: [
          "Neighbour phones police for little girl.",
          "Four-year-old calls for help and saves Mum.",
          "Doctor helps girl find her mother at shops.",
        ],
        answer: 1,
        evidence: "Suzie was four years old. ... Without Suzie's phone call, her mummy might be dead now.",
        explanation: "Nội dung chính của bài là cô bé 4 tuổi gọi cứu hộ 999 và cứu sống mẹ mình.",
      },
      {
        id: "rp2-07-q5",
        number: 5,
        prompt: "What makes Suzie a good example for other children?",
        options: [
          "She went shopping with a neighbour.",
          "She stayed calm and got help for someone who was ill.",
          "She learned to drive an ambulance.",
        ],
        answer: 1,
        evidence: "The police officer was very kind and Suzie was calm. ... She was a very brave girl",
        explanation: "Suzie giữ được bình tĩnh trong tình huống khẩn cấp và biết cách gọi người đến cứu mẹ đang bệnh nặng.",
      },
    ],
  },
  {
    id: "rp2-08",
    number: 8,
    title: "Bài đọc 08 — Sporting Fails",
    instruction: "Read the passage. For questions 1–5, choose A, B or C.",
    passage: `Sporting Fails

In 2011, French golfer Thomas Levet won the French Open. He was so happy that he jumped in a lake and broke his leg. And American skier Lindsey Vonn cut her hand badly while she was opening a glass bottle to celebrate winning at the 2009 World Championships.

1. Liam
Last year, I was playing volleyball for my school team. The ball hit the post at the side of the net; then it hit me in the face and knocked me to the floor. I had a big purple mark on my face and I couldn't play the rest of the game.

2. Connor
When I was 13, I played for the school rugby team and we won the schools championship. All the students were there to watch as we walked on to the stage to get medals from the head of our school. I got my medal, but when I was leaving the stage, I tripped and fell down the steps.

3. Eve
A few days ago I was skateboarding down my road when I saw my best friend. While I was waving to him, I rode into a street light and fell off. At the hospital, the doctor told me my leg was broken. Now I can't skateboard for at least six months, and I have to miss the local championships.`,
    questions: [
      {
        id: "rp2-08-q1",
        number: 1,
        prompt: "Why did Thomas jump into the lake?",
        options: [
          "He was celebrating a win.",
          "He dropped a golf ball there.",
          "He was starting a swimming race.",
        ],
        answer: 0,
        evidence: "Thomas Levet won the French Open. He was so happy that he jumped in a lake",
        explanation: "Thomas quá vui mừng ăn mừng chiến thắng giải French Open nên đã nhảy xuống hồ.",
      },
      {
        id: "rp2-08-q2",
        number: 2,
        prompt: "How did the American skier cut her hand?",
        options: [
          "While jumping into a lake.",
          "While competing in the World Championship.",
          "While opening a glass bottle.",
        ],
        answer: 2,
        evidence: "American skier Lindsey Vonn cut her hand badly while she was opening a glass bottle",
        explanation: "Lindsey Vonn bị đứt tay nặng trong lúc mở chai thủy tinh để ăn mừng.",
      },
      {
        id: "rp2-08-q3",
        number: 3,
        prompt: "Why did Liam have to stop playing?",
        options: [
          "He cut his hand on a bottle.",
          "The ball came back and hit his face.",
          "He fell down the steps at school.",
        ],
        answer: 1,
        evidence: "The ball hit the post at the side of the net; then it hit me in the face and knocked me to the floor.",
        explanation: "Quả bóng bật vào cột lưới rồi đập thẳng vào mặt làm Liam ngã xuống sàn và không thể chơi tiếp.",
      },
      {
        id: "rp2-08-q4",
        number: 4,
        prompt: "Whose story shows that medal ceremonies can be dangerous?",
        options: ["Eve’s.", "Liam’s.", "Connor’s."],
        answer: 2,
        evidence: "I got my medal, but when I was leaving the stage, I tripped and fell down the steps.",
        explanation: "Connor bị vấp và ngã lăn xuống bậc thang ngay khi rời sân khấu nhận huy chương.",
      },
      {
        id: "rp2-08-q5",
        number: 5,
        prompt: "Why is Eve unlikely to skateboard next month?",
        options: [
          "Her leg needs more time to get better.",
          "She has a rugby match.",
          "She is away at a golf event.",
        ],
        answer: 0,
        evidence: "the doctor told me my leg was broken. Now I can't skateboard for at least six months",
        explanation: "Eve bị gãy chân và phải nghỉ trượt ván ít nhất 6 tháng nên tháng tới chân chưa thể hồi phục.",
      },
    ],
  },
  {
    id: "rp2-09",
    number: 9,
    title: "Bài đọc 09 — Unusual Sports (Bun Festival & Camel Racing)",
    instruction: "Read the passage. For questions 1–5, choose A, B or C.",
    passage: `The Wonderful World of Sport

Sports such as football, tennis and golf are popular all over the world with millions of people playing them or watching them on TV. But there are also many unusual sports that are not so well known. Here are two interesting examples.

Every year, on a small Chinese island, thousands of people arrive to celebrate a very special event: the Cheung Chau bun festival. The highlight of the festival is a race to the top of a very strange mountain. The mountain is made of metal and covered with a type of traditional Chinese bun. Spectators watch as three teams compete to see how many buns they can take from the mountain. The climb can be quite dangerous and people who want to take part must take a special training course.

Camel racing is a popular sport in many countries around the world, including Mongolia and Australia. But it is especially popular in the Middle East and each year, from late October to early April, many big races take place in countries such as the United Arab Emirates. As many as 70 camels race along sandy desert tracks for up to 16 km. The owners of the camels drive by the side of the animals shouting at them to run faster and cross the finish line before the others.`,
    questions: [
      {
        id: "rp2-09-q1",
        number: 1,
        prompt: "What’s on the mountain in the Cheung Chau festival?",
        options: ["Sand.", "Chinese buns.", "People."],
        answer: 1,
        evidence: "The mountain is made of metal and covered with a type of traditional Chinese bun.",
        explanation: "Ngọn núi kim loại trong lễ hội Cheung Chau được phủ đầy bánh bao truyền thống Trung Hoa.",
      },
      {
        id: "rp2-09-q2",
        number: 2,
        prompt: "What makes the bun race different from a race along a road?",
        options: [
          "Teams run for sixteen kilometres.",
          "Teams climb and collect food.",
          "Teams drive beside animals.",
        ],
        answer: 1,
        evidence: "a race to the top of a very strange mountain ... compete to see how many buns they can take from the mountain.",
        explanation: "Thay vì chạy trên đường, các đội phải trèo lên tháp và thu gom bánh bao.",
      },
      {
        id: "rp2-09-q3",
        number: 3,
        prompt: "Why do people take a course before the climb?",
        options: [
          "They need to learn how to climb safely.",
          "They must learn to drive in sand.",
          "They need to learn to make the buns.",
        ],
        answer: 0,
        evidence: "The climb can be quite dangerous and people who want to take part must take a special training course.",
        explanation: "Cuộc leo núi khá nguy hiểm nên người tham gia bắt buộc phải học khóa huấn luyện đặc biệt để leo an toàn.",
      },
      {
        id: "rp2-09-q4",
        number: 4,
        prompt: "When can visitors watch a camel race in the Middle East?",
        options: ["In August.", "In June.", "In January."],
        answer: 2,
        evidence: "each year, from late October to early April, many big races take place",
        explanation: "Mùa đua lạc đà diễn ra từ cuối tháng 10 đến đầu tháng 4 → tháng 1 (January) nằm trong khoảng thời gian này.",
      },
      {
        id: "rp2-09-q5",
        number: 5,
        prompt: "Where should camel owners be during a race?",
        options: [
          "On top of a metal mountain.",
          "At a table making buns.",
          "In a vehicle beside their camels.",
        ],
        answer: 2,
        evidence: "The owners of the camels drive by the side of the animals shouting at them to run faster",
        explanation: "Các chủ lạc đà lái xe chạy song song bên cạnh những con lạc đà của họ để cổ vũ.",
      },
    ],
  },
  {
    id: "rp2-10",
    number: 10,
    title: "Bài đọc 10 — Bossaball & Chess Boxing",
    instruction: "Read the passage. For questions 1–5, choose A, B or C.",
    passage: `The Wonderful World of Sport

Bossaball is a very modern sport that was first played in 2005. The first game was in Spain, but it was the idea of a Belgian man called Filip Eyckmans. He wanted to create a sport that mixed together football, gymnastics, volleyball and the Brazilian music of bossa nova. Players jump on two trampolines (special surfaces that send you up into the air). There is a net between the teams. The idea is for one team to hit the ball over the net and the other team to try and hit it back. The trampolines let the players jump very high, making the sport very exciting to watch.

Chess boxing was the invention of Dutch artist Iepe Rubingh. The game is quite simple. Two players compete against each other at chess and boxing. Each round of chess is followed by a round of boxing with a break of a minute between each round to give the players time to put on or take off their gloves. The first person to win either the chess match or the boxing match wins the game.`,
    questions: [
      {
        id: "rp2-10-q1",
        number: 1,
        prompt: "When and where was Bossaball first played?",
        options: [
          "In Brazil in 2005.",
          "In Mexico in 2005.",
          "In Spain in 2005.",
        ],
        answer: 2,
        evidence: "Bossaball is a very modern sport that was first played in 2005. The first game was in Spain",
        explanation: "Trận đấu Bossaball đầu tiên diễn ra tại Tây Ban Nha (Spain) vào năm 2005.",
      },
      {
        id: "rp2-10-q2",
        number: 2,
        prompt: "Why can Bossaball players go so high?",
        options: [
          "The net lifts them up.",
          "They jump on trampolines.",
          "They hold on to each other.",
        ],
        answer: 1,
        evidence: "The trampolines let the players jump very high",
        explanation: "Người chơi bật nhảy trên các tấm bạt lò xo (trampolines) nên có thể bay rất cao.",
      },
      {
        id: "rp2-10-q3",
        number: 3,
        prompt: "How does a chess boxing match change after a round of chess?",
        options: [
          "The players put on gloves to box.",
          "Two new players take their places.",
          "The players move to a tennis court.",
        ],
        answer: 0,
        evidence: "Each round of chess is followed by a round of boxing with a break of a minute between each round to give the players time to put on or take off their gloves.",
        explanation: "Sau mỗi hiệp cờ vua, hai đấu thủ có 1 phút nghỉ để đeo găng tay vào và thi đấu quyền anh.",
      },
      {
        id: "rp2-10-q4",
        number: 4,
        prompt: "What happens if a player wins at chess during a chess boxing match?",
        options: [
          "The player must win at boxing too.",
          "The players start another round of chess.",
          "The match ends and the player wins.",
        ],
        answer: 2,
        evidence: "The first person to win either the chess match or the boxing match wins the game.",
        explanation: "Ai thắng trước ở cờ vua HOẶC quyền anh sẽ thắng luôn cả trận đấu.",
      },
      {
        id: "rp2-10-q5",
        number: 5,
        prompt: "Which sport can you play with boxing gloves and a chess set?",
        options: ["Volleyball.", "Chess boxing.", "Bossaball."],
        answer: 1,
        evidence: "Two players compete against each other at chess and boxing.",
        explanation: "Chess boxing kết hợp cả cờ vua (chess set) và quyền anh (boxing gloves).",
      },
    ],
  },
  {
    id: "rp2-11",
    number: 11,
    title: "Bài đọc 11 — Old Films, Great Families",
    instruction: "Read the passage. For questions 1–5, choose A, B or C.",
    passage: `Old Films, Great Families
Which film family do you remember best? Three readers tell us about the families they like watching together at home.

Emma, Brighton
In Home Alone, Kevin’s parents go away for Christmas and leave him at home by mistake. At first he’s happy. His brothers and sisters aren’t there to bother him, and the house is his. Then two men try to take things from the house. Kevin has some very funny ideas for stopping them! By Christmas morning he wants something quite different. He wants his family back. I still laugh every time I watch this film.

Max, Birmingham
The Parrs in The Incredibles are a family of superheroes. The dad is very strong. Violet can make herself disappear so nobody can see her. Dash runs very fast, and little Jack-Jack can send light from his eyes. At home they sometimes argue, just like my family.

Moira, Edinburgh
My favourite family is the Addams family. They wear black and live in a big old house. Other people in town sometimes feel afraid of them. At home, though, the parents and children are happy together. They like being different.`,
    questions: [
      {
        id: "rp2-11-q1",
        number: 1,
        prompt: "In Home Alone, how does Kevin feel at first when his parents forget him?",
        options: ["Happy.", "Scary.", "Strange."],
        answer: 0,
        evidence: "At first he’s happy. His brothers and sisters aren’t there to bother him",
        explanation: "Lúc đầu Kevin cảm thấy vui vẻ ('happy') vì không bị anh chị em làm phiền.",
      },
      {
        id: "rp2-11-q2",
        number: 2,
        prompt: "How do Emma’s words about laughing help us understand her opinion?",
        options: [
          "She thinks the first film is too sad.",
          "She likes the film only at Christmas.",
          "She still finds the film funny.",
        ],
        answer: 2,
        evidence: "I still laugh every time I watch this film.",
        explanation: "Emma vẫn cười mỗi lần xem lại phim, cho thấy cô vẫn thấy bộ phim rất hài hước.",
      },
      {
        id: "rp2-11-q3",
        number: 3,
        prompt: "How are the Parrs like other families?",
        options: [
          "They sometimes disagree at home.",
          "They all wear black clothes.",
          "All of them can run very fast.",
        ],
        answer: 0,
        evidence: "At home they sometimes argue, just like my family.",
        explanation: "Ở nhà họ cũng thỉnh thoảng cãi nhau/bất đồng ('argue' = 'disagree') như bao gia đình khác.",
      },
      {
        id: "rp2-11-q4",
        number: 4,
        prompt: "Which child has the power to hide from everyone without going anywhere?",
        options: ["Violet.", "Jack-Jack.", "Dash."],
        answer: 0,
        evidence: "Violet can make herself disappear so nobody can see her.",
        explanation: "Violet có siêu năng lực tàng hình ('make herself disappear') nên không ai nhìn thấy cô.",
      },
      {
        id: "rp2-11-q5",
        number: 5,
        prompt: "What could people wear to look like the Addams family?",
        options: [
          "Black clothes.",
          "Christmas clothes.",
          "Bright sports clothes.",
        ],
        answer: 0,
        evidence: "My favourite family is the Addams family. They wear black",
        explanation: "Gia đình Addams đặc trưng bởi việc mặc trang phục màu đen.",
      },
    ],
  },
  {
    id: "rp2-12",
    number: 12,
    title: "Bài đọc 12 — A Special Friendship",
    instruction: "Read the passage. For questions 1–5, choose A, B or C.",
    passage: `A Special Friendship

Joe Hoagland was three years old when he first met Fonzie, a dolphin. Before they met, Joe spent a lot of time in hospital. He was born with a heart problem. He needed operations: doctors had to open his body to fix his heart. After one operation, he couldn’t move the left side of his body.
When the family moved to Florida, Joe’s mother, Deena, looked for a place for him to swim. He liked being in water. At Dolphin Plus in Key Largo, visitors could swim with dolphins. That was where Joe met Fonzie. Soon he wanted to go back every day.
Fonzie came to meet Joe when he arrived. Deena asked Joe to give Fonzie food with his left hand. He enjoyed feeding his friend and used his hand more and more. Slowly he got better. Later Joe wrote that Fonzie always made him smile.
Deena wanted other people with health problems to have a chance to spend time with dolphins, too. Her family opened Island Dolphin Care next to Dolphin Plus.`,
    questions: [
      {
        id: "rp2-12-q1",
        number: 1,
        prompt: "How old was Joe when the friendship started?",
        options: [
          "Thirty years old.",
          "Three years old.",
          "Seventeen years old.",
        ],
        answer: 1,
        evidence: "Joe Hoagland was three years old when he first met Fonzie, a dolphin.",
        explanation: "Joe mới 3 tuổi khi lần đầu gặp cá heo Fonzie.",
      },
      {
        id: "rp2-12-q2",
        number: 2,
        prompt: "Why did Joe need operations when he was little?",
        options: [
          "He hurt himself at Dolphin Plus.",
          "He could not swim as fast as Fonzie.",
          "His heart did not work properly.",
        ],
        answer: 2,
        evidence: "He was born with a heart problem. He needed operations: doctors had to open his body to fix his heart.",
        explanation: "Joe sinh ra đã mắc bệnh tim nên cần phẫu thuật để chữa tim.",
      },
      {
        id: "rp2-12-q3",
        number: 3,
        prompt: "Why did Deena ask Joe to feed Fonzie with his left hand?",
        options: [
          "Joe wanted to teach other visitors to swim.",
          "Fonzie only ate from people’s left hands.",
          "It gave him a reason to use that hand.",
        ],
        answer: 2,
        evidence: "he couldn’t move the left side of his body. ... He enjoyed feeding his friend and used his hand more and more. Slowly he got better.",
        explanation: "Bên trái cơ thể Joe bị liệt sau phẫu thuật, nên việc cho cá heo ăn bằng tay trái khuyến khích cậu bé cử động tay đó thường xuyên hơn.",
      },
      {
        id: "rp2-12-q4",
        number: 4,
        prompt: "Where can families go to get the kind of help Joe received?",
        options: [
          "Island Dolphin Care.",
          "Joe’s old hospital.",
          "A pool at a hotel.",
        ],
        answer: 0,
        evidence: "Deena wanted other people with health problems to have a chance to spend time with dolphins, too. Her family opened Island Dolphin Care",
        explanation: "Gia đình Deena mở trung tâm Island Dolphin Care để những người có vấn đề sức khỏe khác cũng nhận được sự hỗ trợ tương tự.",
      },
      {
        id: "rp2-12-q5",
        number: 5,
        prompt: "Which action shows how Fonzie helped Joe get better?",
        options: [
          "Joe watching Fonzie from his hotel window.",
          "Joe teaching a doctor to look after Fonzie.",
          "Joe using his left hand to feed Fonzie.",
        ],
        answer: 2,
        evidence: "He enjoyed feeding his friend and used his hand more and more. Slowly he got better.",
        explanation: "Việc Joe dùng tay trái cho Fonzie ăn ngày càng nhiều đã giúp cậu dần phục hồi khả năng vận động.",
      },
    ],
  },
  {
    id: "rp2-13",
    number: 13,
    title: "Bài đọc 13 — Trendy-wise & DreamCatcher",
    instruction: "Read the passage. For questions 1–5, choose A, B or C.",
    passage: `1. Trendy-wise
Before you can use it, you have to take photos of all the clothes in your wardrobe. And you mustn’t forget to take photos of all your shoes and socks, too.
Then all you have to do is click on a photo of, for example, a blue T-shirt. The Trendy-wise selects photos of trousers or skirts, shoes, socks, etc., from your wardrobe to go with this T-shirt. Each time it creates a different outfit for you and the outfits are all very trendy. You also have to type in the kind of event/occasion, for example: a concert or a birthday party.

2. DreamCatcher
Do you sometimes have bad dreams?
This is how it works: Put the machine on your head before you go to bed. Tell it what you want or don’t want by speaking into the microphone – for example: ‘I want dreams where I win a singing competition’ or ‘I don’t want dreams about falling.’
When you are asleep, DreamCatcher will follow your dreams and make sure you get what you want.
But you mustn’t use the machine every night. It will only work every three days.`,
    questions: [
      {
        id: "rp2-13-q1",
        number: 1,
        prompt: "What do users have to do before they can use Trendy-wise?",
        options: [
          "Put the machine on their head.",
          "Speak into a microphone.",
          "Take photos of their clothes, shoes and socks.",
        ],
        answer: 2,
        evidence: "Before you can use it, you have to take photos of all the clothes in your wardrobe. And you mustn’t forget to take photos of all your shoes and socks, too.",
        explanation: "Trước khi dùng Trendy-wise, người dùng phải chụp ảnh toàn bộ quần áo, giày và tất trong tủ.",
      },
      {
        id: "rp2-13-q2",
        number: 2,
        prompt: "Why does Trendy-wise need pictures of the user's things?",
        options: [
          "It puts together clothes the user already owns.",
          "It sells the pictures to a shop.",
          "It shows what other people are wearing.",
        ],
        answer: 0,
        evidence: "The Trendy-wise selects photos of trousers or skirts, shoes, socks, etc., from your wardrobe to go with this T-shirt.",
        explanation: "Máy phối hợp các trang phục có sẵn trong chính tủ đồ của người dùng.",
      },
      {
        id: "rp2-13-q3",
        number: 3,
        prompt: "Why does a user tell Trendy-wise about the event?",
        options: [
          "Clothes for a concert may be different from clothes for a party.",
          "The event tells the machine when to stop.",
          "The machine buys a ticket for the user.",
        ],
        answer: 0,
        evidence: "You also have to type in the kind of event/occasion, for example: a concert or a birthday party.",
        explanation: "Trang phục phù hợp cho từng sự kiện (như hòa nhạc hay tiệc sinh nhật) sẽ khác nhau nên cần nhập loại sự kiện.",
      },
      {
        id: "rp2-13-q4",
        number: 4,
        prompt: "Which machine could help someone who often has bad dreams?",
        options: [
          "Both machines together.",
          "Trendy-wise.",
          "DreamCatcher.",
        ],
        answer: 2,
        evidence: "DreamCatcher: Do you sometimes have bad dreams?",
        explanation: "DreamCatcher được thiết kế dành riêng cho người hay gặp ác mộng.",
      },
      {
        id: "rp2-13-q5",
        number: 5,
        prompt: "If someone uses DreamCatcher on Monday night, when can they use it again?",
        options: [
          "Wednesday night.",
          "Tuesday night.",
          "Thursday night.",
        ],
        answer: 2,
        evidence: "It will only work every three days.",
        explanation: "Máy chỉ hoạt động mỗi 3 ngày một lần ('every three days'): Thứ Hai + 3 ngày = Thứ Năm (Thursday night).",
      },
    ],
  },
  {
    id: "rp2-14",
    number: 14,
    title: "Bài đọc 14 — UNUSUAL HOBBIES",
    instruction: "Read the passage. For questions 1–5, choose A, B or C.",
    passage: `UNUSUAL HOBBIES

1. Gina Jones
Gina and her sister Karen take photographs of other people taking photographs! They write a blog about their hobby and you can see all their photos on it. The sisters don’t know the people in their photos. But they always ask them if they can use the photos for their blog.

2. Dan Baker
58-year-old Dan Baker loves roller coasters. Every Saturday he visits the Alton Towers theme park and spends all day on them. He doesn’t take his wife with him – she hates roller coasters – but he often takes his grandchildren or brother. He also collects postcards of roller coasters. He wants to ride every roller coaster in the world.

3. Adam Roberts
He has a spider from Brazil, a lizard from Australia and a snake from South Africa. He buys them from his local pet shop. He spends all his pocket money on his pets, and he also spends a lot of his time looking after them. He wants to work in the insect house at a zoo.`,
    questions: [
      {
        id: "rp2-14-q1",
        number: 1,
        prompt: "Why do Gina and Karen ask people before putting pictures online?",
        options: [
          "The sisters need to borrow their cameras.",
          "They only take photos of people they know.",
          "The people in the pictures may not want them there.",
        ],
        answer: 2,
        evidence: "The sisters don’t know the people in their photos. But they always ask them if they can use the photos for their blog.",
        explanation: "Vì chụp ảnh người lạ, hai chị em luôn xin phép trước phòng trường hợp người trong ảnh không muốn hình mình bị đăng lên blog.",
      },
      {
        id: "rp2-14-q2",
        number: 2,
        prompt: "Where can people see Gina Jones’s photos?",
        options: [
          "At a local pet shop.",
          "On postcards.",
          "On their blog.",
        ],
        answer: 2,
        evidence: "They write a blog about their hobby and you can see all their photos on it.",
        explanation: "Mọi người có thể xem toàn bộ ảnh của Gina và Karen trên blog của họ.",
      },
      {
        id: "rp2-14-q3",
        number: 3,
        prompt: "Why does Dan usually go on rides without his wife?",
        options: [
          "She does not enjoy them.",
          "She works at a pet shop.",
          "She collects photos of the riders.",
        ],
        answer: 0,
        evidence: "He doesn’t take his wife with him – she hates roller coasters",
        explanation: "Vợ của Dan rất ghét tàu lượn siêu tốc nên ông không đưa bà đi cùng.",
      },
      {
        id: "rp2-14-q4",
        number: 4,
        prompt: "Which item would Dan like to add to his collection?",
        options: [
          "A photo of a snake.",
          "A postcard of a roller coaster.",
          "A book about street photography.",
        ],
        answer: 1,
        evidence: "He also collects postcards of roller coasters.",
        explanation: "Dan có sở thích sưu tầm bưu thiếp về tàu lượn siêu tốc.",
      },
      {
        id: "rp2-14-q5",
        number: 5,
        prompt: "Who would enjoy working with small animals that have many legs?",
        options: ["Adam.", "Karen.", "Dan."],
        answer: 0,
        evidence: "Adam Roberts: He has a spider from Brazil ... He wants to work in the insect house at a zoo.",
        explanation: "Adam nuôi nhện và mơ ước làm việc tại nhà côn trùng (các loài vật nhỏ nhiều chân) ở sở thú.",
      },
    ],
  },
  {
    id: "rp2-15",
    number: 15,
    title: "Bài đọc 15 — CELEBRATING WITH FOOD!",
    instruction: "Read the passage. For questions 1–5, choose A, B or C.",
    passage: `CELEBRATING WITH FOOD!

CHILE EN NOGADA
Hi, I'm Alejandra and I'm from Mexico.
On 16 September, we celebrate Independence Day with a special dish called chile en nogada. We eat it on this day because this dish has the same colours as the Mexican flag: green, white and red! The main ingredient is a large green chilli pepper with meat, vegetables, fruit and spices inside it. There's a white sauce over the pepper and some red fruit seeds on top.

MOONCAKES
I'm Li-Na from China.
We have a festival for the first full moon of autumn and some people call it the Mooncake Festival! Mooncakes are round like the moon and they look beautiful. Inside there is a sweet cream which is often made from red beans. Families get together on this special day. At night, we go outside to look at the moon, eat mooncakes and drink tea – lots of tea.

HAGGIS
I'm Duncan from Scotland.
We always eat haggis on 25 January, Burns' Night, to celebrate the birthday of a Scottish poet, Robert Burns. Haggis is simple food made with cheap ingredients: sheep meat, vegetables and cereals – boiled in a sheep's stomach!
My dad reads a famous Robert Burns' poem about a haggis, then we sit down and enjoy a good dinner.`,
    questions: [
      {
        id: "rp2-15-q1",
        number: 1,
        prompt: "When is Mexican Independence Day?",
        options: [
          "The first full moon of autumn.",
          "16 September.",
          "25 January.",
        ],
        answer: 1,
        evidence: "On 16 September, we celebrate Independence Day",
        explanation: "Ngày Quốc khánh Mexico diễn ra vào ngày 16 tháng 9.",
      },
      {
        id: "rp2-15-q2",
        number: 2,
        prompt: "Why does Alejandra describe the colours of the Mexican dish?",
        options: [
          "They show the date of the festival.",
          "They match the colours of the national flag.",
          "They name the people who cook it.",
        ],
        answer: 1,
        evidence: "this dish has the same colours as the Mexican flag: green, white and red!",
        explanation: "Màu xanh lá, trắng và đỏ của món chile en nogada trùng khớp với màu quốc kỳ Mexico.",
      },
      {
        id: "rp2-15-q3",
        number: 3,
        prompt: "What do the mooncake and the moon have in common in the text?",
        options: [
          "Both are red inside.",
          "Both are round.",
          "Both are made from rice.",
        ],
        answer: 1,
        evidence: "Mooncakes are round like the moon",
        explanation: "Bánh trung thu có hình tròn giống như mặt trăng.",
      },
      {
        id: "rp2-15-q4",
        number: 4,
        prompt: "What do people usually do while enjoying mooncakes?",
        options: [
          "Read a poem about haggis.",
          "Drink tea and look at the moon.",
          "Make a Mexican flag.",
        ],
        answer: 1,
        evidence: "At night, we go outside to look at the moon, eat mooncakes and drink tea",
        explanation: "Mọi người thường ra ngoài ngắm trăng, ăn bánh trung thu và uống trà.",
      },
      {
        id: "rp2-15-q5",
        number: 5,
        prompt: "Which dish should people serve to celebrate Burns’ Night?",
        options: ["Haggis.", "Chile en nogada.", "Mooncakes."],
        answer: 0,
        evidence: "We always eat haggis on 25 January, Burns' Night",
        explanation: "Người Scotland luôn ăn món haggis vào Đêm Burns (25/1).",
      },
    ],
  },
  {
    id: "rp2-16",
    number: 16,
    title: "Bài đọc 16 — Watching TV families watching TV",
    instruction: "Read the passage. For questions 1–5, choose A, B or C.",
    passage: `Watching TV families watching TV

We're Watching You is a simple but brilliant idea: put a tiny camera on the front of the TV in several family homes and record them, and then make it into a TV programme.

There are the Collins family from Huddersfield. Mike, the dad, can never find the remote control, and soon starts shouting at his kids, Joe and Lucy, to find it. Of course, as his wife, Anna, says, he always finds it – he is usually sitting on it! Anna only wants to watch sport, but her husband wants cooking programmes, Joe wants cartoons and Lucy wants a quiet house without TV.

And then there's the Lawson family from Taunton. They sit down together and watch a film every Saturday night. Grandpa John can't hear very well. He always wants to turn the volume up. This upsets his daughter, Georgia, who hates the loud noise. So Grandpa turns it down, but then he asks his grandson, Paul, to tell him what people are saying.`,
    questions: [
      {
        id: "rp2-16-q1",
        number: 1,
        prompt: "How do they make the show ‘We’re Watching You’?",
        options: [
          "They record families cooking in the kitchen.",
          "They record families playing sport.",
          "They record families watching TV at home.",
        ],
        answer: 2,
        evidence: "put a tiny camera on the front of the TV in several family homes and record them",
        explanation: "Chương trình gắn camera nhỏ trước TV tại nhà của nhiều gia đình để ghi hình họ lúc đang xem TV.",
      },
      {
        id: "rp2-16-q2",
        number: 2,
        prompt: "Why is it hard for the Collins family to choose one programme?",
        options: [
          "They do not know how to use the TV.",
          "They cannot see the screen.",
          "They want to watch different things.",
        ],
        answer: 2,
        evidence: "Anna only wants to watch sport, but her husband wants cooking programmes, Joe wants cartoons and Lucy wants a quiet house without TV.",
        explanation: "Mỗi thành viên trong nhà Collins lại muốn xem một thể loại chương trình hoàn toàn khác nhau.",
      },
      {
        id: "rp2-16-q3",
        number: 3,
        prompt: "Why does Georgia want the sound lower?",
        options: [
          "The loud sound bothers her.",
          "She cannot hear the film.",
          "She wants to hear the football next door.",
        ],
        answer: 0,
        evidence: "This upsets his daughter, Georgia, who hates the loud noise.",
        explanation: "Georgia rất ghét tiếng ồn lớn nên cô khó chịu khi ông bật âm lượng to.",
      },
      {
        id: "rp2-16-q4",
        number: 4,
        prompt: "What could help Paul and Grandpa follow the film?",
        options: [
          "Pictures of the Collins family.",
          "The list of next week’s films.",
          "The words the actors are saying on the screen.",
        ],
        answer: 2,
        evidence: "Grandpa John can't hear very well. ... he asks his grandson, Paul, to tell him what people are saying.",
        explanation: "Phụ đề (lời thoại của diễn viên hiện trên màn hình) sẽ giúp ông nội nghe kém hiểu được nhân vật đang nói gì mà không cần mở loa to.",
      },
      {
        id: "rp2-16-q5",
        number: 5,
        prompt: "Where should Mike look first if he loses the remote again?",
        options: [
          "In the kitchen near Georgia’s tea.",
          "Under his seat.",
          "On top of the camera.",
        ],
        answer: 1,
        evidence: "he always finds it – he is usually sitting on it!",
        explanation: "Mike thường xuyên ngồi đè lên chiếc điều khiển từ xa nên cần tìm ngay dưới chỗ ngồi của mình.",
      },
    ],
  },
  {
    id: "rp2-17",
    number: 17,
    title: "Bài đọc 17 — It's Sunday afternoon",
    instruction: "Read the passage. For questions 1–5, choose A, B or C.",
    passage: `It's Sunday afternoon — What can I do?

Annie, 7 May
This time is valuable, but I'm sitting here with nothing to do and no money to spend! So I need ideas for things to do. Important: they need to be fun and free.

Austin08 (Five minutes ago)
Go for a walk. I always go for a walk on Sunday.

MonsterMunch4342 (20 minutes ago)
I'm writing my weekly poetry blog post. Well, I was – now I'm writing to you. Maybe you don't want to write a poem or even a blog, so try a story.

Cool656Carl (25 minutes ago)
I live in Liverpool and we have the best museums and they're all free. They're too big for just one visit, so one Sunday every month I go and check out a different room. Today it's the insect room – I want to see what unusual bugs they have!

SillyMilly (32 minutes ago)
Read something. I read for at least four hours on a Sunday – books, magazines, websites, newspapers – anything. It's free and best of all – you can do it anywhere.`,
    questions: [
      {
        id: "rp2-17-q1",
        number: 1,
        prompt: "Why does Annie ask for free ideas?",
        options: [
          "She needs a job on Sunday.",
          "She has time but no money to spend.",
          "She has already paid for a museum ticket.",
        ],
        answer: 1,
        evidence: "I'm sitting here with nothing to do and no money to spend!",
        explanation: "Annie đang rảnh rỗi không có việc gì làm nhưng cũng không có tiền để tiêu.",
      },
      {
        id: "rp2-17-q2",
        number: 2,
        prompt: "How often does Austin say he goes for a walk?",
        options: [
          "Every day.",
          "One Sunday every month.",
          "Every Sunday.",
        ],
        answer: 2,
        evidence: "I always go for a walk on Sunday.",
        explanation: "Austin nói cậu luôn đi dạo vào ngày Chủ nhật ('always ... on Sunday' = Every Sunday).",
      },
      {
        id: "rp2-17-q3",
        number: 3,
        prompt: "Why does MonsterMunch suggest a story as well as a poem?",
        options: [
          "Annie has already written fifteen poems.",
          "Annie might like a different kind of writing.",
          "Stories are the only free activity.",
        ],
        answer: 1,
        evidence: "Maybe you don't want to write a poem or even a blog, so try a story.",
        explanation: "MonsterMunch nghĩ có thể Annie không thích viết thơ hay blog nên gợi ý thử viết truyện (một thể loại viết khác).",
      },
      {
        id: "rp2-17-q4",
        number: 4,
        prompt: "What could Annie do at home on a rainy day without using a screen?",
        options: [
          "Walk around the park.",
          "Visit the insect room.",
          "Read a book.",
        ],
        answer: 2,
        evidence: "Read something. ... books, magazines, websites, newspapers ... you can do it anywhere.",
        explanation: "Đọc sách giấy có thể làm ở nhà vào ngày mưa mà không cần dùng màn hình điện tử.",
      },
      {
        id: "rp2-17-q5",
        number: 5,
        prompt: "What would Carl suggest to someone who has little time to visit a museum?",
        options: [
          "Wait until they have time to see it all.",
          "Choose one room to visit.",
          "Buy a ticket for every room.",
        ],
        answer: 1,
        evidence: "They're too big for just one visit, so one Sunday every month I go and check out a different room.",
        explanation: "Vì bảo tàng quá rộng cho một lần tham quan, Carl mỗi lần chỉ chọn khám phá một phòng trưng bày khác nhau.",
      },
    ],
  },
  {
    id: "rp2-18",
    number: 18,
    title: "Bài đọc 18 — The 21st Century Caveman",
    instruction: "Read the passage. For questions 1–5, choose A, B or C.",
    passage: `The 21st Century Caveman

One day in 2007, Angelo Mastropietro was walking in the woods in England when it began to rain. He looked for somewhere dry and found an old home inside a rock. People had lived there for hundreds of years, but the last people left around 1962.
Angelo often thought about that house. In 2010, he bought it. He had worked as a businessman and wanted a quiet place near trees and fresh air. Getting the house ready took nine months. He planned the rooms himself and worked for many hours to make them comfortable.
What is it like inside? There is one bedroom, a living room, a kitchen and a bathroom with a shower. Although the walls are rock, the house has electricity, hot water and wi-fi. You can sit in the living room and write to your friends just as you can in a city flat.
Angelo stays there when he wants a break from life in the city. At other times visitors can rent it for a weekend and enjoy the woods, too.`,
    questions: [
      {
        id: "rp2-18-q1",
        number: 1,
        prompt: "Why did Angelo first go inside the cave house?",
        options: [
          "He had bought it that morning.",
          "He was visiting friends who lived there.",
          "He wanted to stay dry.",
        ],
        answer: 2,
        evidence: "when it began to rain. He looked for somewhere dry and found an old home inside a rock.",
        explanation: "Trời bắt đầu mưa nên Angelo tìm chỗ khô ráo để trú mưa.",
      },
      {
        id: "rp2-18-q2",
        number: 2,
        prompt: "When did Angelo buy the rock-house?",
        options: ["In 2010.", "In 2007.", "In 1962."],
        answer: 0,
        evidence: "In 2010, he bought it.",
        explanation: "Angelo phát hiện ngôi nhà năm 2007 và mua lại nó vào năm 2010.",
      },
      {
        id: "rp2-18-q3",
        number: 3,
        prompt: "Why did the old house interest Angelo after years in business?",
        options: [
          "He wanted to run a big city hotel.",
          "He wanted a quieter place near nature.",
          "He needed more space for an office.",
        ],
        answer: 1,
        evidence: "He had worked as a businessman and wanted a quiet place near trees and fresh air.",
        explanation: "Sau nhiều năm làm kinh doanh, ông muốn một nơi yên tĩnh gần cây cối và không khí trong lành.",
      },
      {
        id: "rp2-18-q4",
        number: 4,
        prompt: "Who would most enjoy staying at Angelo’s house?",
        options: [
          "Someone who enjoys shopping in busy streets.",
          "Someone who likes spending time in nature.",
          "Someone who wants to meet many new people.",
        ],
        answer: 1,
        evidence: "visitors can rent it for a weekend and enjoy the woods, too.",
        explanation: "Ngôi nhà nằm trong rừng, yên tĩnh nên rất phù hợp với người yêu thích thiên nhiên.",
      },
      {
        id: "rp2-18-q5",
        number: 5,
        prompt: "What can we learn from Angelo’s story?",
        options: [
          "An old home can become a comfortable modern home.",
          "It is easier to build a house in the woods.",
          "People need to live in cities to enjoy modern life.",
        ],
        answer: 0,
        evidence: "Although the walls are rock, the house has electricity, hot water and wi-fi.",
        explanation: "Một hang đá cổ hàng trăm năm vẫn có thể được cải tạo thành ngôi nhà tiện nghi, hiện đại với điện, nước nóng và wi-fi.",
      },
    ],
  },
  {
    id: "rp2-19",
    number: 19,
    title: "Bài đọc 19 — DAY 6: Our Holiday Castle",
    instruction: "Read the passage. For questions 1–5, choose A, B or C.",
    passage: `DAY 6 – Our Holiday Castle

We’re still in Ireland. We arrived in Dublin four days ago. Then yesterday, after lunch, Dad hired a car and we travelled to the west of Ireland – it didn’t take very long, just about two and a half hours, but that was a bit boring. But, after two hours, Dad turned round to us and said: ‘We’ve got a surprise for you. Tonight our hotel is a castle! How exciting is that!’ A joke, right? Wrong! We didn’t think he was serious, but he was!
At the end of the journey, we stopped outside a real castle. A nice lady welcomed us and started to show us around. Can you believe that we walked up fifty stone steps to get to the living room?
The castle is over 600 years old, but it had everything we needed. There was a bedroom for our parents and we each had a bedroom, too. But I didn’t sleep very well last night – I was so excited to be in a real castle!
This morning we had breakfast and then we climbed up to the top of the castle.
This afternoon we want to go to Limerick, so we’re packing our bags again!`,
    questions: [
      {
        id: "rp2-19-q1",
        number: 1,
        prompt: "Where were they before they travelled to the west of Ireland?",
        options: ["Limerick.", "The castle.", "Dublin."],
        answer: 2,
        evidence: "We arrived in Dublin four days ago. Then yesterday, after lunch, Dad hired a car and we travelled to the west of Ireland",
        explanation: "Trước khi lái xe sang phía tây Ireland, cả gia đình đang ở Dublin.",
      },
      {
        id: "rp2-19-q2",
        number: 2,
        prompt: "Why did the children think Dad was joking?",
        options: [
          "They knew he had booked a city flat.",
          "They did not expect to sleep in a castle.",
          "They had stayed in this castle before.",
        ],
        answer: 1,
        evidence: "Tonight our hotel is a castle! ... A joke, right? Wrong! We didn’t think he was serious",
        explanation: "Bọn trẻ không hề nghĩ mình sẽ thực sự được ngủ qua đêm trong một tòa lâu đài thật.",
      },
      {
        id: "rp2-19-q3",
        number: 3,
        prompt: "Why did the writer sleep badly?",
        options: [
          "Staying in the castle was so exciting.",
          "There were not enough bedrooms.",
          "Rain came through the window.",
        ],
        answer: 0,
        evidence: "I didn’t sleep very well last night – I was so excited to be in a real castle!",
        explanation: "Người viết quá hào hứng khi được ở trong một lâu đài thật nên khó ngủ.",
      },
      {
        id: "rp2-19-q4",
        number: 4,
        prompt: "Why might the castle be difficult for people who cannot walk up stairs easily?",
        options: [
          "Every room is on the ground floor.",
          "There are fifty steps to each bed.",
          "There are fifty steps to the living room.",
        ],
        answer: 2,
        evidence: "we walked up fifty stone steps to get to the living room",
        explanation: "Để lên được phòng khách phải leo tới 50 bậc thang đá.",
      },
      {
        id: "rp2-19-q5",
        number: 5,
        prompt: "Where should the family go after leaving the castle?",
        options: ["Limerick.", "The top of the castle.", "Dublin."],
        answer: 0,
        evidence: "This afternoon we want to go to Limerick, so we’re packing our bags again!",
        explanation: "Chiều nay gia đình thu dọn hành lý để đi tiếp tới Limerick.",
      },
    ],
  },
  {
    id: "rp2-20",
    number: 20,
    title: "Bài đọc 20 — Big Houses, Small Houses",
    instruction: "Read the passage. For questions 1–5, choose A, B or C.",
    passage: `Big Houses, Small Houses

In Pennsylvania in the US, you can see a house shaped like a shoe. Mahlon N. Haines, who made shoes, had it built for guests. Later it was an ice cream shop. At the time of this story, visitors went there to see a museum.

In California, two people worked for seven months to make the One Log House. They took wood out of the middle of one very large tree until there was enough space for a small home with one bedroom.

Two other American homes look like things that fly. Joanne bought an old plane for $2,000. She paid $4,000 to move it to her land and another $24,000 to turn it into a home. In Tennessee there is a round white house that looks like a spaceship. It stands on four legs.

One house in Denmark can actually move. Danish artists and scientists made it together. It stands on six metal legs, and the legs can carry it to a different place. You can change the view from your window and take the whole house with you!`,
    questions: [
      {
        id: "rp2-20-q1",
        number: 1,
        prompt: "Why might someone who remembers buying ice cream at the shoe house be surprised on a later visit in the story?",
        options: [
          "It has become a museum.",
          "It has become a shoe shop.",
          "It has become a home inside a tree.",
        ],
        answer: 0,
        evidence: "Later it was an ice cream shop. At the time of this story, visitors went there to see a museum.",
        explanation: "Trước kia ngôi nhà hình chiếc giày là tiệm kem, nhưng sau này đã trở thành một bảo tàng.",
      },
      {
        id: "rp2-20-q2",
        number: 2,
        prompt: "How many people built the One Log House?",
        options: ["Two.", "Four.", "Six."],
        answer: 0,
        evidence: "In California, two people worked for seven months to make the One Log House.",
        explanation: "Có 2 người đã làm việc suốt 7 tháng để tạo ra ngôi nhà One Log House.",
      },
      {
        id: "rp2-20-q3",
        number: 3,
        prompt: "Which part of making Joanne’s home cost the most?",
        options: [
          "Turning the plane into a home.",
          "Buying the old plane.",
          "Moving the plane to her land.",
        ],
        answer: 0,
        evidence: "bought an old plane for $2,000. She paid $4,000 to move it ... and another $24,000 to turn it into a home.",
        explanation: "Chi phí cải tạo máy bay thành nhà ở là 24.000 đô la — cao nhất so với tiền mua (2.000 đô) và vận chuyển (4.000 đô).",
      },
      {
        id: "rp2-20-q4",
        number: 4,
        prompt: "Which house would be best for someone who wants to live in different places without buying a new home?",
        options: [
          "The One Log House.",
          "The spaceship house.",
          "The house in Denmark.",
        ],
        answer: 2,
        evidence: "One house in Denmark can actually move. ... the legs can carry it to a different place. ... take the whole house with you!",
        explanation: "Ngôi nhà 6 chân ở Đan Mạch có thể tự di chuyển tới những địa điểm khác nhau.",
      },
      {
        id: "rp2-20-q5",
        number: 5,
        prompt: "What do the words about Danish artists and scientists tell us about the walking house?",
        options: [
          "The artists only painted it after it was sold.",
          "People with different jobs worked on it together.",
          "One scientist built it for an artist.",
        ],
        answer: 1,
        evidence: "Danish artists and scientists made it together.",
        explanation: "Các nghệ sĩ và nhà khoa học (những người làm ngành nghề khác nhau) đã cùng hợp tác chế tạo ngôi nhà biết đi này.",
      },
    ],
  },
]
