(function () {
  const words = {
    people: ["my sister", "Ken", "our teacher", "my father", "Aya", "my cousin", "Mr. Brown", "my friend", "Yuki", "our coach"],
    places: ["the library", "the museum", "the park", "the station", "the zoo", "the school gym", "the supermarket", "the hospital", "the beach", "the community center"],
    activities: ["play tennis", "read English books", "practice the piano", "cook dinner", "study science", "take pictures", "clean the room", "ride a bicycle", "watch movies", "help my family"],
    objects: ["a book", "a picture", "some flowers", "a new bag", "a cake", "a letter", "a bicycle", "a camera", "a map", "a lunch box"]
  };
  const pick = (list, day, shift = 0) => list[(day + shift) % list.length];
  const choice = (id, title, prompt, choices, answer, hint, explanation) => ({ id, section: "単語・文法4択", type: "choice", title, prompt, choices, answer, hint, explanation });

  function makeChoiceSet(day) {
    const p = pick(words.people, day), place = pick(words.places, day, 2), activity = pick(words.activities, day, 3), object = pick(words.objects, day, 4);
    const bank = [
      choice(`d${day + 1}-v1`, "頻度の答え方", `A: How often does ${p} ${activity}?\nB: (   )`, ["At four o'clock.", "Three times a week.", "For an hour.", "Last Sunday."], 1, "How often は回数・頻度をたずねます。", "How often には once a day、twice a week、three times a month など、頻度で答えます。"),
      choice(`d${day + 1}-v2`, "現在完了の経験", `${p[0].toUpperCase() + p.slice(1)} has (   ) to ${place} twice.`, ["go", "went", "been", "going"], 2, "has の後ろは過去分詞です。『行ったことがある』の形を思い出そう。", "have/has been to ～ は『～へ行ったことがある』という経験を表します。"),
      choice(`d${day + 1}-v3`, "目的を表す不定詞", `I went to ${place} (   ) ${object}.`, ["get", "to get", "getting", "got"], 1, "『～するために』という目的は to + 動詞の原形です。", "to get が正解です。to + 動詞の原形は、行動の目的『～するために』を表せます。"),
      choice(`d${day + 1}-v4`, "接続詞を選ぶ", `I wanted to ${activity}, (   ) I was too busy.`, ["but", "so", "because", "if"], 0, "『したかった』のに『忙しかった』。反対の内容をつなぐ語です。", "but は『しかし』と反対の内容をつなぎます。so は結果、because は理由、if は条件です。"),
      choice(`d${day + 1}-v5`, "比較級", `This ${object} is (   ) than that one.`, ["useful", "more useful", "most useful", "as useful"], 1, "than があるので、2つを比べる比較級です。", "more useful than ～ で『～より役に立つ』です。長めの形容詞は more + 形容詞で比較級を作ります。"),
      choice(`d${day + 1}-v6`, "助動詞の後ろ", `You should (   ) your homework before dinner.`, ["finish", "finished", "finishing", "to finish"], 0, "should の後ろは動詞の原形です。", "助動詞 should の後ろには動詞の原形 finish を置きます。should は『～した方がよい』です。"),
      choice(`d${day + 1}-v7`, "受け身", `English is (   ) in many countries.`, ["speak", "spoke", "spoken", "speaking"], 2, "『話されている』なので be動詞 + 過去分詞です。", "is spoken は受け身で『話されている』です。be動詞 + 過去分詞で作ります。"),
      choice(`d${day + 1}-v8`, "動名詞", `${p[0].toUpperCase() + p.slice(1)} enjoys (   ) pictures.`, ["draw", "drew", "drawing", "to drew"], 2, "enjoy の後ろは動詞の -ing 形です。", "enjoy + 動名詞（-ing）で『～することを楽しむ』です。enjoy to do とはしません。"),
      choice(`d${day + 1}-v9`, "過去進行形", `I was (   ) dinner when my friend called me.`, ["make", "made", "making", "to make"], 2, "was の後ろに -ing を置き、『その時していた』を表します。", "was making は過去進行形です。過去のある時点で進行中だった動作を表します。"),
      choice(`d${day + 1}-v10`, "疑問詞", `A: (   ) did you buy ${object}?\nB: At the new shop near the station.`, ["When", "Where", "Why", "How many"], 1, "答えが場所なので、場所を聞く疑問詞です。", "場所をたずねる疑問詞は Where です。答えの At the new shop が手がかりです。")
    ];
    return Array.from({ length: 6 }, (_, i) => bank[(day + i) % bank.length]);
  }

  const writingSpecs = [
    ["放課後の過ごし方", "What do you usually do after school?", ["図書館へ行く go to the library", "部活動をする practice with my club", "宿題をする do my homework"], "I usually ... after school.", "I like it because + 主語 + 動詞 ... .", ["I usually go to the library after school. I like it because I can read many interesting books there.", "I usually practice tennis after school. First, it is exciting. Second, I can spend time with my friends.", "I usually do my homework after school. I do it early because I want to relax after dinner."]],
    ["週末の予定", "What are you going to do this weekend?", ["映画を見る watch a movie", "絵を描く draw pictures", "祖父母を訪ねる visit my grandparents"], "I am going to + 動詞の原形 + this weekend.", "I am excited because + 主語 + 動詞 ... .", ["I am going to watch a movie this weekend. I like movies because they are exciting.", "I am going to draw pictures this weekend. First, drawing is relaxing. Second, I want to make a picture for my mother.", "I am going to visit my grandparents this weekend. I am excited because I can talk with them."]],
    ["好きな季節", "Which season do you like the best?", ["春 spring", "夏 summer", "冬 winter"], "I like ... the best.", "First, ... . Second, ... .", ["I like spring the best. First, I can see beautiful flowers. Second, the weather is warm.", "I like summer the best. I can swim in the sea, and I enjoy the long summer vacation.", "I like winter the best because I can play in the snow and enjoy hot food with my family."]],
    ["行きたい場所", "Where do you want to visit?", ["京都 Kyoto", "北海道 Hokkaido", "外国 a foreign country"], "I want to visit ... .", "I want to ... because + 主語 + 動詞 ... .", ["I want to visit Kyoto. I want to see old temples because I am interested in Japanese history.", "I want to visit Hokkaido. First, I want to see the snow. Second, I want to eat fresh food.", "I want to visit Canada because I want to see its beautiful nature and use English there."]],
    ["好きな学校行事", "What school event do you like?", ["文化祭 school festival", "運動会 sports day", "修学旅行 school trip"], "I like our ... .", "I like it because + 主語 + 動詞 ... .", ["I like our school festival. I like it because I can work with my classmates and meet many people.", "I like sports day. First, I enjoy running. Second, everyone cheers for each other.", "I like our school trip because I can visit new places and make good memories with my friends."]],
    ["おすすめの趣味", "What hobby do you recommend?", ["料理 cooking", "読書 reading", "写真 photography"], "I think ... is a good hobby.", "First, ... . Second, ... .", ["I think cooking is a good hobby. You can make food for your family and learn about other countries.", "I think reading is a good hobby. First, books teach us new things. Second, we can enjoy many stories.", "I think photography is a good hobby because you can visit new places and keep special memories."]],
    ["家での手伝い", "How do you help your family at home?", ["皿を洗う wash the dishes", "掃除する clean the rooms", "夕食を作る cook dinner"], "I help my family by + 動詞ing ... .", "I do it because + 主語 + 動詞 ... .", ["I help my family by washing the dishes. I do it because my parents are busy after dinner.", "I clean the living room every Saturday. First, it helps my family. Second, I feel good in a clean room.", "I sometimes cook dinner for my family because I enjoy cooking and want to help my mother."]],
    ["大切な持ち物", "What is important to you?", ["本 a book", "写真 a picture", "贈り物 a gift"], "My ... is important to me.", "It is important because + 主語 + 動詞 ... .", ["My photo album is important to me because it has many pictures of my family.", "A book from my friend is important to me. First, the story is interesting. Second, it reminds me of my friend.", "My watch is important to me because my grandfather gave it to me on my birthday."]],
    ["健康のためにすること", "What do you do to stay healthy?", ["歩く walk", "早く寝る go to bed early", "野菜を食べる eat vegetables"], "I ... to stay healthy.", "First, ... . Second, ... .", ["I walk for thirty minutes every day to stay healthy. I enjoy it because I can see my town.", "I try to go to bed early. First, I can sleep well. Second, I feel better in the morning.", "I eat vegetables every day because they are good for me, and I also play sports on weekends."]],
    ["将来の夢", "What do you want to be in the future?", ["先生 a teacher", "料理人 a cook", "獣医 a vet"], "I want to be ... in the future.", "I want to ... because + 主語 + 動詞 ... .", ["I want to be a teacher in the future because I like helping children learn new things.", "I want to be a cook. First, I enjoy making food. Second, I want to make people happy.", "I want to be a vet because I love animals and want to help sick pets."]]
  ];

  function makeWriting(day) {
    const [title, question, examples, form1, form2, models] = writingSpecs[day];
    return {
      id: `d${day + 1}-w1`, section: "Eメール／英作文", type: "writing", title,
      prompt: `Question: ${question}\n\n自分の答えと理由を、英語で2～3文書きましょう。`,
      hint: `① 内容の例\n・${examples.join("\n・")} など\n\n② 文の形の例\n${form1} First, 理由1の文. Second, 理由2の文.\nもしくは\n${form1.replace(/\.$/, "")} because 理由1. Also, 理由2の文.`,
      models, checkpoints: [day % 2 ? "because" : "i"],
      explanation: `まず質問に直接答え、その後に理由を加えます。「${form1}」を土台にし、because または First / Second で理由を分かりやすく示しましょう。質問文にある時を表す語も、必要なら答えに入れます。`
    };
  }

  const readingSpecs = [
    ["A New Saturday Club", "Mika likes reading books, but she did not often visit the town library. Last month, her friend Sara told her about a new Saturday club there. Students read a short English story and talk about their favorite part. Mika joined for the first time last Saturday. At first, she was nervous because she did not know the other students. However, Ken spoke to her, and they found that they both liked animal stories. Mika plans to return next Saturday.", [
      ["Who told Mika about the club?", ["Her teacher", "Sara", "Ken", "Her mother"], 1, "her friend Sara told her が根拠です。"],
      ["Why was Mika nervous?", ["She was late.", "She did not like books.", "She did not know the students.", "She lost her picture."], 2, "because she did not know the other students が根拠です。"],
      ["What will Mika probably do next Saturday?", ["Visit the club again", "Buy a dog", "Teach Ken", "Stay home"], 0, "plans to return next Saturday が根拠です。"]]],
    ["The School Garden", "Tom's class started a small garden behind the school in April. Each group chose a vegetable to grow. Tom's group chose tomatoes because they are easy to use in many dishes. The students water the plants before class. Last week, they found five red tomatoes. Their teacher said they could use them in a cooking lesson next Friday. Tom wants to make tomato soup.", [
      ["What did Tom's group choose to grow?", ["Carrots", "Tomatoes", "Potatoes", "Beans"], 1, "Tom's group chose tomatoes が根拠です。"],
      ["When do the students water the plants?", ["Before class", "After lunch", "On Sunday", "At night"], 0, "water the plants before class が根拠です。"],
      ["What does Tom want to make?", ["A salad", "A sandwich", "Tomato soup", "A cake"], 2, "Tom wants to make tomato soup が根拠です。"]]],
    ["A Lost Wallet", "Yuna found a wallet near a bus stop on her way home. There was no one around, so she took it to the police station. A police officer asked her where she found it and wrote down her name. Two days later, the owner called Yuna to thank her. The wallet had an important family photo inside. Yuna was happy that she had helped someone.", [
      ["Where did Yuna find the wallet?", ["At school", "Near a bus stop", "In a store", "At the police station"], 1, "near a bus stop が根拠です。"],
      ["What did Yuna do with it?", ["She kept it.", "She gave it to a friend.", "She took it to the police.", "She left it there."], 2, "took it to the police station が根拠です。"],
      ["Why was the wallet important to the owner?", ["It was new.", "It had a family photo.", "It had a ticket.", "It was expensive."], 1, "an important family photo inside が根拠です。"]]],
    ["Cooking for a Neighbor", "Mr. Hill lives next door to Emi's family. He hurt his leg last week and cannot go shopping easily. Emi and her father decided to make dinner for him on Sunday. They cooked chicken, vegetables, and rice. Mr. Hill enjoyed the meal and told them a funny story about his first job. Emi wants to visit him again soon.", [
      ["Why is shopping difficult for Mr. Hill?", ["He is busy.", "He hurt his leg.", "He has no car.", "The store is closed."], 1, "He hurt his leg が根拠です。"],
      ["When did Emi make dinner?", ["Friday", "Saturday", "Sunday", "Monday"], 2, "make dinner for him on Sunday が根拠です。"],
      ["What did Mr. Hill do after dinner?", ["He sang a song.", "He told a funny story.", "He went shopping.", "He called a doctor."], 1, "told them a funny story が根拠です。"]]],
    ["The Photo Contest", "Leo enjoys taking pictures of birds. His science teacher told him about a town photo contest. Leo chose a picture of a small blue bird in his garden. He did not win first prize, but his picture was shown at the town hall. Many visitors wrote kind comments about it. Leo now wants to learn more about cameras.", [
      ["Who told Leo about the contest?", ["His father", "His friend", "His science teacher", "A visitor"], 2, "His science teacher told him が根拠です。"],
      ["Where was Leo's picture shown?", ["At school", "At the town hall", "In a shop", "At a station"], 1, "shown at the town hall が根拠です。"],
      ["What does Leo want to learn about?", ["Bird food", "Town history", "Painting", "Cameras"], 3, "learn more about cameras が根拠です。"]]],
    ["An Early Train", "Nana and her mother planned to visit an art museum in another city. Their train left at 7:20, so Nana got up at six. At the station, her mother noticed that she had left the tickets at home. They quickly used an app to buy new tickets. They arrived at the museum before it opened and had breakfast at a small cafe nearby.", [
      ["Why did Nana get up at six?", ["To study", "To catch an early train", "To make breakfast", "To buy an app"], 1, "train left at 7:20 が理由です。"],
      ["What did Nana's mother forget?", ["Her phone", "Her bag", "The tickets", "The map"], 2, "left the tickets at home が根拠です。"],
      ["Where did they have breakfast?", ["On the train", "At home", "In the museum", "At a cafe"], 3, "at a small cafe nearby が根拠です。"]]],
    ["A Helpful App", "Riku started using a study app three weeks ago. The app gives him five English words every morning. He reviews them on the bus and takes a short quiz at night. At first, he often forgot the words. Now he writes one sentence with each word, and this helps him remember. He has studied seventy words so far.", [
      ["When does Riku get new words?", ["Every morning", "At lunch", "After school", "Every Sunday"], 0, "five English words every morning が根拠です。"],
      ["Where does he review them?", ["In class", "On the bus", "At the library", "In bed"], 1, "reviews them on the bus が根拠です。"],
      ["What helps him remember words?", ["Drawing pictures", "Writing sentences", "Calling a friend", "Singing songs"], 1, "writes one sentence with each word が根拠です。"]]],
    ["The Beach Clean-up", "On Saturday morning, thirty students met at Green Beach. They wore gloves and collected bottles, cans, and plastic bags. The work took two hours. Afterward, a local fisherman talked about sea animals and plastic waste. Mai was tired, but she felt proud when she saw the clean beach. She decided to bring fewer plastic bottles to school.", [
      ["How many students joined?", ["Thirteen", "Twenty", "Thirty", "Forty"], 2, "thirty students が根拠です。"],
      ["How long did the work take?", ["One hour", "Two hours", "Three hours", "All day"], 1, "took two hours が根拠です。"],
      ["What did Mai decide to do?", ["Become a fisherman", "Visit another beach", "Use fewer plastic bottles", "Buy new gloves"], 2, "bring fewer plastic bottles が根拠です。"]]],
    ["Grandma's Video Call", "Sota's grandmother lives far away. She recently learned how to make video calls. Every Wednesday evening, Sota calls her and shows her something from his week. Yesterday, he showed her a model airplane he made at school. His grandmother asked many questions and showed him an old picture of Sota's grandfather with a real airplane.", [
      ["When does Sota call his grandmother?", ["Every Wednesday", "Every Friday", "Every morning", "Once a month"], 0, "Every Wednesday evening が根拠です。"],
      ["What did Sota show yesterday?", ["A school book", "A model airplane", "An old camera", "A family meal"], 1, "a model airplane が根拠です。"],
      ["What did his grandmother show him?", ["A new phone", "A map", "An old picture", "A letter"], 2, "showed him an old picture が根拠です。"]]],
    ["The Rainy Picnic", "Kei's family planned a picnic in the mountains, but it rained on Sunday morning. Instead of canceling everything, they put a blanket on the living room floor and made sandwiches together. Kei's little brother drew trees and birds on paper and put the pictures on the walls. They played card games after lunch. Kei said it was the funniest indoor picnic ever.", [
      ["Why did the family stay home?", ["It was too hot.", "It rained.", "They were sick.", "The car was broken."], 1, "it rained on Sunday morning が根拠です。"],
      ["What did Kei's brother draw?", ["Food", "Cars", "Trees and birds", "Mountains and trains"], 2, "drew trees and birds が根拠です。"],
      ["What did they do after lunch?", ["Played card games", "Watched a movie", "Went shopping", "Cleaned the room"], 0, "played card games after lunch が根拠です。"]]]
  ];

  function makeReading(day) {
    const [title, passage, raw] = readingSpecs[day];
    return {
      id: `d${day + 1}-r1`, section: "長文読解", type: "reading", title, passage,
      prompt: "文章を読んで、3つの質問に答えましょう。",
      hint: "先に質問の Who / When / Where / Why / What を確認し、本文の同じ意味の一文を探すでおじゃ。",
      explanation: "設問の疑問詞とキーワードを先に確認し、本文中の根拠となる一文から答えます。",
      subquestions: raw.map(([q, choices, answer, explanation]) => ({ q, choices, answer, explanation }))
    };
  }

  const interviewQuestions = [
    ["What do you like to do after school?", "I like to listen to music after school. It helps me relax.", "I like to + 動詞の原形 で答えます。"],
    ["What did you do last Sunday?", "I visited my grandmother last Sunday. We cooked lunch together.", "過去の質問なので動詞を過去形にします。"],
    ["What are you going to do this weekend?", "I am going to play tennis this weekend. I want to practice with my friend.", "be going to + 動詞の原形で予定を答えます。"],
    ["Which season do you like the best?", "I like spring the best because I can see many flowers.", "答えの後に because で理由を加えます。"],
    ["How do you usually come to school?", "I usually come to school by bus. It takes about twenty minutes.", "交通手段は by bus / by train / on foot が使えます。"],
    ["What subject do you like?", "I like science because I enjoy learning about animals and nature.", "I like + 教科 + because ... で答えます。"],
    ["Do you often help your family?", "Yes, I do. I usually wash the dishes after dinner.", "Yes/No の後に具体例を1文加えます。"],
    ["Where do you want to visit?", "I want to visit Kyoto because I want to see old temples.", "I want to visit + 場所 で答えます。"],
    ["What food can you cook?", "I can cook curry and rice. My family likes it.", "I can cook + 料理名 で答えます。"],
    ["What do you want to be in the future?", "I want to be a vet because I like helping animals.", "I want to be + 職業名 で答えます。"]
  ];
  const readingAloud = [
    "Many people enjoy visiting parks on weekends. They walk, play sports, or have lunch with their families. Parks are also good places to learn about trees and birds.",
    "Our school library opens at eight every morning. Students can read books, study together, and use computers. The library is quiet, so it is a good place to work.",
    "Some students ride bicycles to school. They should wear helmets and follow traffic rules. Riding a bicycle is useful, but everyone must be careful.",
    "Many families cook together on weekends. Children can wash vegetables or set the table. Cooking together is a good way to learn and talk with family members.",
    "Animals need clean water, food, and safe places to live. People can help animals by protecting forests and keeping rivers clean.",
    "Taking pictures is a popular hobby. People use cameras or phones to keep memories of trips, family events, and beautiful places.",
    "Learning a new language takes time. Reading short stories, listening every day, and using new words can make learning easier and more enjoyable.",
    "Many towns have festivals in summer. People enjoy music, food, and traditional dances. Festivals bring families and neighbors together.",
    "A healthy breakfast gives us energy for the morning. Fruit, eggs, bread, and milk are common choices. Eating slowly is also important.",
    "Volunteers help their communities in many ways. They clean parks, visit older people, and collect food. Small actions can make a big difference."
  ];

  function makeSelf(day) {
    const [question, model, explanation] = interviewQuestions[day];
    return [
      { id: `d${day + 1}-i1`, section: "面接練習", type: "self", title: "自分のことを答えよう", prompt: `質問を声に出して読み、英語で答えてみましょう。\n\n${question}`, hint: `${explanation} 最初は1～2文で十分でおじゃ。`, model, explanation },
      { id: `d${day + 1}-p1`, section: "音読練習", type: "self", title: "落ち着いて音読しよう", prompt: `次の英文を声に出して読んでください。\n\n${readingAloud[day]}`, hint: "句読点と意味のまとまりで少し区切るでおじゃ。速さより、語尾まで声に出すことが大切です。", model: "音読のポイント：文の終わりで一度止まり、動詞や大切な名詞をはっきり読みましょう。", explanation: "全部を速く読む必要はありません。意味のまとまりで区切り、語尾まで声に出せれば十分です。" }
    ];
  }

  window.createEikenDays = function (dayOne) {
    return Array.from({ length: 10 }, (_, day) => day === 0 ? dayOne : [...makeChoiceSet(day), makeWriting(day), makeReading(day), ...makeSelf(day)]);
  };
})();
