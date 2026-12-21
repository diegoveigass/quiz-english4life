// Conteúdo da aba Férias (21/12/2026 a 31/01/2027, 42 dias). Quem monta o treino é js/vacation.js.
// Tudo original. Formatos compactos, expandidos pelo vacation.js:
//   decks[].cards:  "inglês|português|frase de exemplo" (a frase precisa conter o termo em inglês).
//                   São 14 baralhos de 15 cartas; cada baralho rende 3 dias de 5 palavras novas.
//   readings / listenings: q = [pergunta, certa, errada, errada, trecho do texto que prova a resposta].
//   duo: 7 conjuntos de cada atividade em dupla (o "adivinhe a palavra" usa as cartas dos baralhos).
(function () {
  window.QUIZ_FERIAS = {
    start: "2026-12-21",
    end: "2027-01-31",

    // from/to = índice do dia (0 = 21/12). aulas/topics = de onde sai a maior parte do aquecimento.
    // texts = aulas dos textos de revisão, quando não são as mesmas do aquecimento.
    themes: [
      { from: 0, to: 0, title: "Passado simples: -ed e irregulares", aulas: ["aula14"],
        tip: "Passado em TODOS os verbos: stay → stayed, have → had, leave → left." },
      { from: 1, to: 14, title: "Modo leve de Natal e Ano-Novo", light: true,
        tip: "Dia corrido? Um bloco só já vale como dia feito." },
      { from: 15, to: 21, title: "Preposições: on Sunday, at home, go home",
        topics: ["verb-preposition", "vocab-prepositions", "there-prepositions", "preposition-gerund"],
        tip: "on + dia (on Sunday), at home, at a restaurant, mas go home, sem to." },
      { from: 22, to: 28, title: "There is / there are / there was + to be", aulas: ["aula12", "aula13"],
        tip: "\"Tem\" um = there is. \"Tem\" vários = there are. No passado: there was / there were." },
      { from: 29, to: 35, title: "Pronomes: she x her, his x her, mine x yours", aulas: ["aula8", "aula9", "aula10"],
        tip: "Antes do verbo: she, he, they. Depois do verbo ou da preposição: her, him, them." },
      { from: 36, to: 41, title: "Revisão geral", texts: ["aula11", "aula14"],
        tip: "Reta final: misture tudo e chegue aquecido na aula de 01/02." }
    ],

    decks: [
      { id: "xmas", title: "Natal e Ano-Novo", icon: "🎄", cards: [
        "gift|presente|I bought a gift for my mother.",
        "wrap|embrulhar|Can you help me wrap this box?",
        "Christmas Eve|véspera de Natal|We have a big dinner on Christmas Eve.",
        "turkey|peru (ave)|My aunt made a delicious turkey.",
        "candle|vela|She lit a candle on the table.",
        "midnight|meia-noite|We opened the presents at midnight.",
        "fireworks|fogos de artifício|The fireworks were beautiful.",
        "New Year's Eve|véspera de Ano-Novo|What are you doing on New Year's Eve?",
        "wish|desejo|Close your eyes and make a wish.",
        "relatives|parentes|All my relatives came to the party.",
        "decorate|decorar|We decorate the house in December.",
        "toast|brinde|My father made a toast before dinner.",
        "hug|abraço|She gave me a big hug.",
        "leftovers|sobras de comida|We ate the leftovers the next day.",
        "resolution|promessa de Ano-Novo|My resolution is to read more in English."
      ] },
      { id: "travel", title: "Viagem", icon: "🧳", cards: [
        "trip|viagem|We had a great trip last year.",
        "suitcase|mala|My suitcase is too heavy.",
        "pack|fazer as malas|I need to pack tonight.",
        "traffic|trânsito|There was a lot of traffic on the road.",
        "gas station|posto de gasolina|We stopped at a gas station.",
        "seat belt|cinto de segurança|Please put on your seat belt.",
        "toll|pedágio|We paid the toll and continued.",
        "arrive|chegar|What time did you arrive?",
        "ticket|passagem, ingresso|I lost my ticket at the station.",
        "delay|atraso|There was a two-hour delay.",
        "luggage|bagagem|Where can I leave my luggage?",
        "map|mapa|Let's look at the map.",
        "sightseeing|passeio turístico|We went sightseeing in the morning.",
        "journey|trajeto, jornada|It was a long journey by bus.",
        "abroad|no exterior|My cousin lives abroad."
      ] },
      { id: "hotel", title: "Hotel", icon: "🏨", cards: [
        "booking|reserva|I have a booking for two nights.",
        "front desk|recepção do hotel|Ask at the front desk.",
        "key card|cartão-chave|My key card doesn't work.",
        "towel|toalha|Could I have a clean towel?",
        "pillow|travesseiro|I need another pillow, please.",
        "blanket|cobertor|The blanket is in the closet.",
        "floor|andar|Our room is on the third floor.",
        "elevator|elevador|The elevator is next to the stairs.",
        "included|incluído|Is breakfast included?",
        "double room|quarto de casal|We'd like a double room.",
        "air conditioning|ar-condicionado|The air conditioning is very noisy.",
        "available|disponível|Is there a room available tonight?",
        "stay|estadia|Enjoy your stay!",
        "view|vista|The room has a view of the sea.",
        "noisy|barulhento|The street is noisy at night."
      ] },
      { id: "beach", title: "Praia e natureza", icon: "🏖️", cards: [
        "sand|areia|The sand is very hot today.",
        "wave|onda|A big wave took my hat.",
        "sunscreen|protetor solar|Don't forget the sunscreen.",
        "sunburn|queimadura de sol|I got a sunburn on my back.",
        "umbrella|guarda-sol, guarda-chuva|Let's sit under the umbrella.",
        "shell|concha|She found a pink shell.",
        "swim|nadar|Can you swim well?",
        "shade|sombra|I prefer to sit in the shade.",
        "waterfall|cachoeira|The waterfall is near the village.",
        "trail|trilha|The trail is five kilometers long.",
        "lake|lago|We rented a boat on the lake.",
        "island|ilha|We visited a small island.",
        "sunset|pôr do sol|We watched the sunset together.",
        "barefoot|descalço|I love walking barefoot on the beach.",
        "flip-flops|chinelos|My flip-flops are in the car."
      ] },
      { id: "restaurant", title: "Restaurante", icon: "🍽️", cards: [
        "order|pedir (comida)|Are you ready to order?",
        "bill|conta do restaurante|Can we have the bill, please?",
        "waiter|garçom|The waiter was very friendly.",
        "starter|entrada (prato)|We shared a starter.",
        "main course|prato principal|I had fish for my main course.",
        "dessert|sobremesa|What's for dessert?",
        "tip|gorjeta|We left a tip on the table.",
        "spicy|apimentado|This sauce is too spicy for me.",
        "sparkling water|água com gás|A sparkling water, please.",
        "fork|garfo|Could you bring me a fork?",
        "spoon|colher|I dropped my spoon.",
        "knife|faca|This knife isn't very sharp.",
        "tasty|saboroso|The soup was really tasty.",
        "full|satisfeito, cheio|No, thank you. I'm full.",
        "takeaway|comida para viagem|We got a takeaway last night."
      ] },
      { id: "weather", title: "Clima", icon: "⛅", cards: [
        "weather|tempo, clima|What's the weather like today?",
        "sunny|ensolarado|It was sunny in the morning.",
        "cloudy|nublado|It's cloudy, but it isn't cold.",
        "storm|tempestade|There was a storm last night.",
        "windy|com muito vento|It's too windy to use the umbrella.",
        "heat|calor|I can't sleep in this heat.",
        "forecast|previsão do tempo|The forecast says rain for tomorrow.",
        "degrees|graus|It's thirty-five degrees today.",
        "wet|molhado|My shoes are wet.",
        "dry|seco|The air is very dry in winter.",
        "cool|fresco|The nights are cool here.",
        "fog|neblina|We drove slowly because of the fog.",
        "lightning|relâmpago|Did you see that lightning?",
        "freezing|congelante|Close the window, it's freezing!",
        "season|estação do ano|Summer is my favorite season."
      ] },
      { id: "past", title: "Verbos irregulares no passado", icon: "⏪", cards: [
        "went|foi, fui (go)|We went to the beach on Friday.",
        "had|teve, tive (have)|We had lunch at one o'clock.",
        "left|saiu, deixou (leave)|She left the party early.",
        "made|fez, fabricou (make)|I made a chocolate cake.",
        "bought|comprou, comprei (buy)|He bought a new phone.",
        "ate|comeu, comi (eat)|We ate pizza on Saturday.",
        "saw|viu, vi (see)|I saw your brother at the mall.",
        "took|pegou, levou (take)|They took a taxi to the hotel.",
        "drank|bebeu, bebi (drink)|I drank two cups of coffee.",
        "slept|dormiu, dormi (sleep)|He slept for ten hours.",
        "drove|dirigiu, dirigi (drive)|She drove all night.",
        "came|veio, vim (come)|My parents came for dinner.",
        "spent|gastou, passou (spend)|We spent three days in the country.",
        "met|encontrou, conheceu (meet)|I met my best friend at school.",
        "forgot|esqueceu, esqueci (forget)|I forgot my keys again."
      ] },
      { id: "city", title: "Cidade e direções", icon: "🗺️", cards: [
        "corner|esquina|The bakery is on the corner.",
        "block|quarteirão|Walk one block and turn left.",
        "straight ahead|sempre em frente|Go straight ahead for two minutes.",
        "turn right|vire à direita|At the bank, turn right.",
        "crosswalk|faixa de pedestres|Use the crosswalk, please.",
        "traffic light|semáforo|Stop at the traffic light.",
        "bridge|ponte|The bridge is very old.",
        "sidewalk|calçada|There are chairs on the sidewalk.",
        "square|praça|There is a church in the square.",
        "downtown|centro da cidade|We parked downtown.",
        "nearby|por perto|Is there a pharmacy nearby?",
        "across from|em frente a, do outro lado de|The hotel is across from the park.",
        "far|longe|Is the museum far from here?",
        "bus stop|ponto de ônibus|I'm waiting at the bus stop.",
        "neighborhood|bairro|We live in a quiet neighborhood."
      ] },
      { id: "time", title: "Expressões de tempo e lugar", icon: "🕒", cards: [
        "at home|em casa|We stayed at home on Sunday.",
        "go home|ir para casa|I want to go home now.",
        "on Sunday|no domingo|We rested on Sunday.",
        "in the morning|de manhã|I run in the morning.",
        "at night|à noite|The city is beautiful at night.",
        "on time|na hora, pontualmente|The bus arrived on time.",
        "in January|em janeiro|We are on vacation in January.",
        "at work|no trabalho|She is still at work.",
        "on the way|no caminho|We bought bread on the way.",
        "until late|até tarde|We talked until late.",
        "the day before yesterday|anteontem|I called him the day before yesterday.",
        "a week ago|há uma semana|They arrived a week ago.",
        "next weekend|no próximo fim de semana|We are traveling next weekend.",
        "at the end of|no final de|There is a café at the end of the street.",
        "in the middle of|no meio de|I woke up in the middle of the night."
      ] },
      { id: "home", title: "Casa", icon: "🏠", cards: [
        "closet|armário, guarda-roupa|Your jacket is in the closet.",
        "drawer|gaveta|The spoons are in the first drawer.",
        "couch|sofá|The dog is sleeping on the couch.",
        "shelf|prateleira|There are ten books on the shelf.",
        "sink|pia|There are dirty dishes in the sink.",
        "stove|fogão|The pan is on the stove.",
        "fridge|geladeira|There is some juice in the fridge.",
        "curtain|cortina|Open the curtain, please.",
        "rug|tapete|There was a rug on the floor.",
        "backyard|quintal|We had a barbecue in the backyard.",
        "laundry|roupa para lavar|I do the laundry on Saturdays.",
        "sweep|varrer|Can you sweep the kitchen?",
        "trash|lixo|Who took out the trash?",
        "mirror|espelho|There is a mirror in the bathroom.",
        "stairs|escada|Be careful on the stairs."
      ] },
      { id: "shopping", title: "Compras", icon: "🛍️", cards: [
        "mall|shopping|We went to the mall on Friday.",
        "try on|experimentar (roupa)|Can I try on this shirt?",
        "fitting room|provador|The fitting room is over there.",
        "size|tamanho|What size are you?",
        "tight|apertado|These jeans are too tight.",
        "loose|largo, folgado|This T-shirt is a bit loose.",
        "on sale|em promoção|These shoes are on sale.",
        "receipt|recibo, nota|Keep the receipt, please.",
        "refund|reembolso|I'd like a refund.",
        "cash|dinheiro vivo|Can I pay in cash?",
        "change|troco|Here is your change.",
        "expensive|caro|That watch is very expensive.",
        "cheap|barato|This market is really cheap.",
        "queue|fila|There was a long queue at the store.",
        "bargain|pechincha|This bag was a bargain."
      ] },
      { id: "feelings", title: "Sentimentos e pessoas", icon: "😊", cards: [
        "excited|animado, empolgado|I'm excited about the trip.",
        "tired|cansado|They were tired after the walk.",
        "bored|entediado|He gets bored at home.",
        "proud|orgulhoso|I'm proud of you.",
        "worried|preocupado|She was worried about her son.",
        "upset|chateado|Why are you upset with him?",
        "surprised|surpreso|We were surprised by the news.",
        "shy|tímido|My nephew is very shy.",
        "funny|engraçado|Her stories are always funny.",
        "kind|gentil|Your parents are very kind.",
        "lazy|preguiçoso|I feel lazy on Sundays.",
        "jealous|ciumento|His cat is jealous of the baby.",
        "lonely|solitário|She felt lonely in the big city.",
        "grateful|grato|We are grateful for your help.",
        "stubborn|teimoso|My grandfather is so stubborn."
      ] },
      { id: "health", title: "Corpo e saúde", icon: "🩺", cards: [
        "headache|dor de cabeça|I have a headache today.",
        "stomachache|dor de barriga|The boy had a stomachache.",
        "fever|febre|Does she have a fever?",
        "cough|tosse|That cough sounds bad.",
        "sore throat|dor de garganta|I had a sore throat last week.",
        "medicine|remédio|Take this medicine after lunch.",
        "drugstore|farmácia|The drugstore closes at ten.",
        "hurt|doer, machucar|Does your foot hurt?",
        "knee|joelho|He fell and cut his knee.",
        "shoulder|ombro|My shoulder is better now.",
        "allergic|alérgico|Are you allergic to anything?",
        "appointment|consulta marcada|I have an appointment at three.",
        "healthy|saudável|They have a healthy life.",
        "rest|descansar|You need to rest today.",
        "get better|melhorar|I hope you get better soon."
      ] },
      { id: "everyday", title: "Expressões do dia a dia", icon: "💬", cards: [
        "wake up|acordar|I wake up at six.",
        "look for|procurar|I need to look for my glasses.",
        "find out|descobrir|How did you find out?",
        "give up|desistir|Don't give up!",
        "run out of|ficar sem|Did we run out of milk?",
        "hang out|passar tempo com amigos|We hang out on Fridays.",
        "pick up|buscar (alguém)|I'll pick up the kids at five.",
        "turn off|desligar|Please turn off the lights.",
        "by the way|a propósito|By the way, I saw your sister yesterday.",
        "never mind|deixa para lá|Never mind, it's not important.",
        "it depends|depende|Well, it depends on the price.",
        "of course|claro|Yes, of course you can come.",
        "actually|na verdade|I actually prefer tea.",
        "hurry up|apresse-se|Hurry up, we're late!",
        "sounds good|parece ótimo, boa ideia|Dinner at eight sounds good to me."
      ] }
    ],

    readings: [
      { id: "r1", title: "The last day of work",
        tf: [["T", "Paul finished work at five o'clock.", "Paul finished work on Friday at five o'clock"], ["F", "Paul remembered his phone charger.", "Paul forgot his phone charger"], ["T", "They drove for three hours.", "They drove for three hours"]],
        text: "Paul finished work on Friday at five o'clock. He turned off his computer, said goodbye to his team and left the office. He was very happy because his vacation started that day. On the way home, he stopped at a supermarket and bought cheese, bread and a bottle of wine. When he arrived, his wife was on the couch with two suitcases next to her. \"Surprise!\" she said. \"We leave tonight.\" They drove for three hours and arrived at a small house near a lake. Paul forgot his phone charger, but he didn't care.",
        q: [
          ["Why was Paul happy?", "His vacation started that day.", "He got a new job.", "He bought a new computer.", "his vacation started that day"],
          ["What was next to his wife?", "Two suitcases", "A bottle of wine", "A phone charger", "two suitcases next to her"],
          ["Where did they go?", "To a house near a lake", "To a hotel at the beach", "To the supermarket", "a small house near a lake"]
        ] },
      { id: "r2", title: "A Christmas without lights",
        tf: [["F", "Only five people came for lunch.", "twelve people came to Laura's house for lunch"], ["T", "Laura's uncle cut the turkey.", "her uncle cut the turkey into small pieces"], ["F", "The lights came back at noon.", "The lights came back at seven"]],
        text: "Last Christmas, twelve people came to Laura's house for lunch. The turkey was in the oven and the table was ready. Suddenly, the lights went out. There was no music, no fan and no oven! Everybody looked at Laura. She laughed and said, \"OK, let's have a barbecue!\" Her brothers made a fire in the backyard, and her uncle cut the turkey into small pieces. They ate under a big tree and sang songs until the evening. The lights came back at seven, but nobody wanted to go inside. Now the family has a barbecue every Christmas.",
        q: [
          ["What happened before lunch?", "The lights went out.", "The turkey burned.", "The guests left.", "the lights went out"],
          ["Where did they eat?", "Under a big tree", "In the kitchen", "At a restaurant", "They ate under a big tree"],
          ["What does the family do every Christmas now?", "They have a barbecue.", "They travel.", "They order pizza.", "Now the family has a barbecue every Christmas"]
        ] },
      { id: "r3", title: "The wrong beach",
        tf: [["T", "They followed the map for two hours.", "they followed the map for two hours"], ["F", "The farmer was angry with them.", "An old farmer smiled at them"], ["T", "The farmer gave them cold juice.", "He gave them cold juice"]],
        text: "Mark and Julia wanted to visit a famous beach called Long Beach. Mark typed the name into his phone and they followed the map for two hours. The road got smaller and smaller, and in the end they arrived at a farm. There were cows everywhere, but there was no sea. An old farmer smiled at them. \"You want Long Beach,\" he said. \"This is Long Beach Farm. It happens every week!\" He gave them cold juice and showed them a river behind the house. They swam there all afternoon. It was the best day of their trip.",
        q: [
          ["Where did they arrive?", "At a farm", "At a famous beach", "At a hotel", "in the end they arrived at a farm"],
          ["Was the farmer surprised?", "No, it happens every week.", "Yes, he was angry.", "Yes, he never sees tourists.", "It happens every week!"],
          ["What did they do in the afternoon?", "They swam in a river.", "They drove home.", "They worked on the farm.", "They swam there all afternoon"]
        ] },
      { id: "r4", title: "Twelve grapes",
        tf: [["F", "In Brazil, people eat twelve grapes at midnight.", "In Brazil, many people wear white and jump seven waves at the beach"], ["T", "People say the grapes bring good luck.", "People say the grapes bring good luck"], ["F", "You have a lot of time for each grape.", "you only have a few seconds for each grape"]],
        text: "In Spain, people have an interesting tradition on New Year's Eve. When the clock strikes midnight, they eat twelve grapes, one for each month of the new year. It sounds easy, but you only have a few seconds for each grape! People say the grapes bring good luck. In Brazil, many people wear white and jump seven waves at the beach. In Denmark, some people stand on a chair and jump into the new year. The traditions are different, but the idea is the same: everybody wants to start the year with good luck.",
        q: [
          ["How many grapes do people eat in Spain?", "Twelve", "Seven", "One", "they eat twelve grapes"],
          ["What do some people do in Denmark?", "They jump from a chair.", "They jump seven waves.", "They wear white.", "some people stand on a chair and jump into the new year"],
          ["What do all the traditions have in common?", "People want good luck.", "People eat fruit.", "People go to the beach.", "everybody wants to start the year with good luck"]
        ] },
      { id: "r5", title: "Thirty days of walking",
        tf: [["T", "The first week was difficult for Nina.", "The first week was difficult"], ["F", "Mrs. Green walked slowly.", "Mrs. Green walked fast!"], ["T", "They talked about books, food and family.", "talk about books, food and family"]],
        text: "On January 1st, Nina made a resolution: a thirty-minute walk every day. The first week was difficult. Her legs hurt and she wanted to stay in bed. In the second week, she met a neighbor in the park, Mrs. Green, who was seventy-two years old. Mrs. Green walked fast! They started to walk together and talk about books, food and family. At the end of the month, Nina wasn't tired in the morning anymore. \"The secret isn't strong legs,\" she says. \"The secret is a friend who waits for you.\"",
        q: [
          ["What was Nina's resolution?", "To walk every day", "To read more books", "To wake up late", "a thirty-minute walk every day"],
          ["Who did she meet in the park?", "A neighbor", "A doctor", "Her grandmother", "she met a neighbor in the park"],
          ["What is the secret, in Nina's opinion?", "A friend who waits for you", "Strong legs", "Good shoes", "The secret is a friend who waits for you"]
        ] },
      { id: "r6", title: "A busy Saturday",
        tf: [["F", "Tom got up at nine on Saturday.", "Tom got up at seven in the morning"], ["T", "Tom went to a football game with his son.", "he went to a football game with his son"], ["F", "Tom watched the whole film.", "he fell asleep on the couch at nine o'clock"]],
        text: "On Saturday, Tom got up at seven in the morning. At eight, he was at the market on Green Street. He met his sister at a café and they had breakfast together. In the afternoon, he went to a football game with his son. The game finished at five, and they went home by bus. At night, Tom wanted to watch a film on TV, but he fell asleep on the couch at nine o'clock. On Sunday, he stayed at home all day.",
        q: [
          ["Where did Tom have breakfast?", "At a café", "At home", "At the market", "He met his sister at a café"],
          ["How did they go home?", "By bus", "By car", "On foot", "they went home by bus"],
          ["What did he do on Sunday?", "He stayed at home.", "He went to a game.", "He visited his sister.", "On Sunday, he stayed at home all day"]
        ] },
      { id: "r7", title: "Lost in the station",
        tf: [["T", "Emma's train left on time.", "the train left on time"], ["F", "Emma sat next to the door.", "sat next to the window"], ["T", "Emma's real train was on platform five.", "Your train was on platform five"]],
        text: "Emma arrived at the train station at ten to nine. Her train was at nine o'clock. She looked at the screen: platform six. She ran down the stairs, got on the train and sat next to the window. She put her bag under the seat and opened her book. At nine, the train left on time. Then a man said, \"Excuse me, you are in my seat.\" Emma showed him her ticket. \"Your seat number is right,\" the man said, \"but this train goes to the north. Your train was on platform five.\"",
        q: [
          ["What time was Emma's train?", "At nine o'clock", "At ten o'clock", "At six o'clock", "Her train was at nine o'clock"],
          ["Where did she put her bag?", "Under the seat", "On the seat", "Next to the window", "She put her bag under the seat"],
          ["What was the problem?", "She was on the wrong train.", "She lost her ticket.", "The train was late.", "Your train was on platform five"]
        ] },
      { id: "r8", title: "The smallest hotel",
        tf: [["T", "The hotel is in the mountains.", "a village in the mountains"], ["F", "There are phones in the room.", "there aren't any phones"], ["T", "Mr. Costa was a student in that room.", "The owner, Mr. Costa, was one of them"]],
        text: "There is a very small hotel in a village in the mountains. There is only one room! In the room, there is a double bed, a chair and a big window. There isn't a TV, and there aren't any phones. But there are thousands of stars at night. Fifty years ago, the building was a school and there were twenty students in that room. The owner, Mr. Costa, was one of them. \"There was a clock on this wall,\" he says, \"and I looked at it all day. Now my guests never want to know the time.\"",
        q: [
          ["How many rooms are there in the hotel?", "One", "Twenty", "Fifty", "There is only one room!"],
          ["What isn't there in the room?", "A TV", "A chair", "A window", "There isn't a TV"],
          ["What was the building in the past?", "A school", "A church", "A house", "the building was a school"]
        ] },
      { id: "r9", title: "Our street in 1990",
        tf: [["F", "There was a supermarket on the street in 1990.", "There wasn't a supermarket"], ["T", "There were two bakeries on the street.", "there were two bakeries"], ["F", "Today there isn't much traffic.", "there is a lot of traffic"]],
        text: "My grandmother likes to talk about our street in 1990. There weren't many cars, so the children played outside every day. There was a small cinema on the corner and there were two bakeries. There wasn't a supermarket. People bought vegetables from a man with a horse! Today, there is a big parking lot where the cinema was. There are three supermarkets and there is a lot of traffic. \"Was it better in the past?\" I asked her. She thought for a moment. \"There were better cakes,\" she said, \"but there wasn't any internet.\"",
        q: [
          ["Why did the children play outside?", "There weren't many cars.", "There wasn't a school.", "There were two bakeries.", "There weren't many cars, so the children played outside"],
          ["What is there now in the place of the cinema?", "A parking lot", "A bakery", "A supermarket", "there is a big parking lot where the cinema was"],
          ["What was better in the past, for the grandmother?", "The cakes", "The internet", "The traffic", "There were better cakes"]
        ] },
      { id: "r10", title: "The house with a problem",
        tf: [["T", "The house had two bathrooms.", "there were two bathrooms"], ["F", "The agent looked calm.", "but he looked nervous"], ["T", "A train passes every fifteen minutes.", "There is one every fifteen minutes"]],
        text: "Ben and Lucy visited a house last week. The kitchen was big and there were two bathrooms. There was a beautiful garden with apple trees. The price was very low, so Ben was happy. \"Is there a problem with the house?\" Lucy asked. \"No, there isn't,\" said the agent, but he looked nervous. Then there was a terrible noise and the windows shook. \"What was that?\" shouted Ben. \"That was the train,\" said the agent. \"There is one every fifteen minutes. But there aren't any trains on Christmas Day!\"",
        q: [
          ["What was there in the garden?", "Apple trees", "A train", "Two bathrooms", "a beautiful garden with apple trees"],
          ["Why was the price low?", "Because of the train", "Because it was small", "Because there wasn't a kitchen", "There is one every fifteen minutes"],
          ["When aren't there any trains?", "On Christmas Day", "At night", "On Sundays", "there aren't any trains on Christmas Day"]
        ] },
      { id: "r11", title: "Whose phone is it?",
        tf: [["F", "Leo and Max have different phones.", "have the same phone"], ["T", "Leo showed the message to Anna.", "he showed it to his friend Anna"], ["F", "Max gave the milk to his mother.", "Max gave the milk to his brother"]],
        text: "Two brothers, Leo and Max, have the same phone. One morning, Leo took Max's phone to school and left his at home. At ten o'clock, Max's girlfriend sent a message: \"I love you! See you tonight?\" Leo read it and was confused, so he showed it to his friend Anna. \"Is this message for you?\" she asked him. \"I don't know her!\" he said. At home, Max opened Leo's phone and found a message from their mother: \"Please buy some milk.\" That evening, Max gave the milk to his brother. \"This is yours,\" he said. \"And that girlfriend is mine!\"",
        q: [
          ["Whose phone did Leo take?", "Max's", "Anna's", "His mother's", "Leo took Max's phone to school"],
          ["Who sent the message about milk?", "Their mother", "Max's girlfriend", "Anna", "a message from their mother"],
          ["What did Max say was his?", "The girlfriend", "The milk", "The school bag", "that girlfriend is mine!"]
        ] },
      { id: "r12", title: "A letter to her son",
        tf: [["T", "Mrs. Silva's son lives in Canada.", "Mrs. Silva's son lives in Canada"], ["F", "Her son prefers emails.", "he loves her letters"], ["T", "Last month, he didn't get a letter.", "Last month, he didn't get a letter"]],
        text: "Mrs. Silva's son lives in Canada. She misses him a lot, so every month she writes him a letter. She tells him about her garden, her neighbors and their cats. He could read an email in one minute, but he loves her letters. He keeps them in a blue box next to his bed. Last month, he didn't get a letter, so he was worried and called her. \"Didn't you write to me?\" he asked. \"No,\" she said. \"I'm bringing it to you myself. Open your door!\"",
        q: [
          ["How often does she write to him?", "Every month", "Every day", "Every year", "every month she writes him a letter"],
          ["Where does he keep the letters?", "In a blue box", "Under his bed", "In the garden", "He keeps them in a blue box"],
          ["Where was his mother at the end?", "At his door", "In her garden", "At the post office", "I'm bringing it to you myself. Open your door!"]
        ] },
      { id: "r13", title: "The man who learned with songs",
        tf: [["T", "Carlos is a taxi driver.", "Carlos is a taxi driver"], ["F", "A passenger gave Carlos a book.", "a passenger left a CD in his car"], ["F", "Carlos learned all the songs in one month.", "After six months, he could sing all the songs"]],
        text: "Carlos is a taxi driver in a tourist city. Five years ago, he didn't speak any English, and he was sad because he couldn't talk to his passengers. One day, a passenger left a CD in his car. It was an old album of love songs. Carlos listened to it every day and wrote down the words he didn't know. After six months, he could sing all the songs. Now he talks to tourists from many countries. Sometimes they laugh, because he says things like \"I will always love you\" when they pay him.",
        q: [
          ["Why was Carlos sad?", "He couldn't talk to his passengers.", "He lost his CD.", "He didn't like his city.", "he couldn't talk to his passengers"],
          ["What did he do with the words he didn't know?", "He wrote them down.", "He forgot them.", "He asked his wife.", "wrote down the words he didn't know"],
          ["Why do tourists laugh?", "He uses words from love songs.", "He sings very badly.", "He drives slowly.", "he says things like \"I will always love you\""]
        ] },
      { id: "r14", title: "Back from vacation",
        tf: [["T", "The sea was calm in the morning.", "the sea was calm"], ["F", "Her husband's favorite moment was the dinner.", "His was the boat trip"], ["T", "There was a lot of traffic on the way home.", "On the way home, there was a lot of traffic"]],
        text: "Yesterday was the last day of our vacation. We woke up early and had breakfast on the balcony for the last time. There were birds in the trees and the sea was calm. My husband took one more photo, and I put a shell in my bag. On the way home, there was a lot of traffic, but we didn't mind. We talked about our favorite moments. His was the boat trip, and mine was the dinner under the stars. When we got home, there was no food in the fridge, so we ordered a pizza. Next week, we start again, but with new energy.",
        q: [
          ["Where did they have breakfast?", "On the balcony", "On a boat", "In the kitchen", "had breakfast on the balcony"],
          ["What was her favorite moment?", "The dinner under the stars", "The boat trip", "The pizza", "mine was the dinner under the stars"],
          ["Why did they order a pizza?", "There was no food at home.", "It was a birthday.", "The restaurant was closed.", "there was no food in the fridge, so we ordered a pizza"]
        ] }
    ],

    listenings: [
      { id: "l1", title: "A voice message from Kate",
        tf: [["F", "The table is for seven o'clock.", "The restaurant is full at seven"], ["T", "The restaurant is on Park Street.", "It's on Park Street"], ["F", "Kate says to bring the car.", "Don't bring the car"]],
        text: "Hi, it's Kate! I'm calling about dinner tomorrow. The restaurant is full at seven, so I booked a table for half past eight. It's on Park Street, next to the cinema. Don't bring the car, because there isn't a parking lot. See you there!",
        q: [
          ["What time is the dinner?", "At 8:30", "At 7:00", "At 8:00", "a table for half past eight"],
          ["Where is the restaurant?", "Next to the cinema", "Next to the park", "Next to the station", "next to the cinema"],
          ["Why shouldn't they bring the car?", "There isn't a parking lot.", "The street is closed.", "It's very near.", "there isn't a parking lot"]
        ] },
      { id: "l2", title: "Christmas Eve plans",
        tf: [["T", "Dinner is at grandma's house.", "Dinner is at nine o'clock at grandma's house"], ["F", "Dad is making the turkey.", "dad is buying the drinks"], ["T", "The speaker needs two people to help.", "I need two people to help me"]],
        text: "Good morning, everybody! Here is the plan for tonight. Dinner is at nine o'clock at grandma's house. My sister is making the turkey, and dad is buying the drinks. I need two people to help me with the decoration at four. And please, don't open any presents before midnight!",
        q: [
          ["Who is making the turkey?", "The sister", "The father", "The grandmother", "My sister is making the turkey"],
          ["What happens at four?", "The decoration", "The dinner", "The presents", "help me with the decoration at four"],
          ["When can they open the presents?", "At midnight", "At nine", "In the morning", "don't open any presents before midnight"]
        ] },
      { id: "l3", title: "Beach announcement",
        tf: [["F", "Children can swim alone.", "Children must stay with an adult"], ["T", "It's dangerous to swim near the rocks.", "Do not swim near the rocks"], ["F", "People need to pay for the water.", "Free water is available"]],
        text: "Attention, please. The sea is dangerous today because of the strong wind. Do not swim near the rocks. Children must stay with an adult. Free water is available next to the red tower. We close at six o'clock this evening. Thank you, and have a nice day.",
        q: [
          ["Why is the sea dangerous?", "Because of the wind", "Because of the rain", "Because of the fish", "because of the strong wind"],
          ["What is there next to the red tower?", "Free water", "A restaurant", "A bathroom", "Free water is available next to the red tower"],
          ["What time does it close?", "At six", "At seven", "At five", "We close at six o'clock"]
        ] },
      { id: "l4", title: "The weather for the weekend",
        tf: [["T", "Tomorrow will be hot.", "Tomorrow will be sunny and hot"], ["F", "There will be a storm on Sunday.", "On Saturday, there will be some clouds in the morning and a storm at night"], ["F", "Sunday will be hotter than tomorrow.", "On Sunday, it will be cooler"]],
        text: "And now, the weather. Tomorrow will be sunny and hot, with thirty-four degrees in the afternoon. On Saturday, there will be some clouds in the morning and a storm at night, so stay at home after dinner. On Sunday, it will be cooler, with twenty-two degrees. Take a jacket!",
        q: [
          ["What will the weather be like tomorrow?", "Sunny and hot", "Cloudy", "Cold", "Tomorrow will be sunny and hot"],
          ["When will the storm be?", "On Saturday night", "On Saturday morning", "On Sunday", "a storm at night"],
          ["What temperature will it be on Sunday?", "22 degrees", "34 degrees", "32 degrees", "with twenty-two degrees"]
        ] },
      { id: "l5", title: "Checking in at the hotel",
        tf: [["T", "The room is on the third floor.", "on the third floor"], ["F", "Breakfast costs extra.", "and it's included"], ["T", "The pool closes at nine at night.", "The pool is open until nine at night"]],
        text: "Welcome to the Sea Hotel. Your room is number three one five, on the third floor. The elevator is behind you. Breakfast is from seven to ten, and it's included. The pool is open until nine at night. The Wi-Fi password is on your key card. Enjoy your stay!",
        q: [
          ["What is the room number?", "315", "350", "513", "number three one five"],
          ["What time does breakfast finish?", "At ten", "At seven", "At nine", "Breakfast is from seven to ten"],
          ["Where is the Wi-Fi password?", "On the key card", "In the elevator", "In the room", "The Wi-Fi password is on your key card"]
        ] },
      { id: "l6", title: "What did you do on Sunday?",
        tf: [["F", "The speaker got up early on Sunday.", "I got up late"], ["T", "They went to church at eleven.", "At eleven, I went to church with my parents"], ["T", "The speaker met a friend at the park.", "I met a friend at the park"]],
        text: "On Sunday, I got up late and had breakfast at home. At eleven, I went to church with my parents. We had lunch at a restaurant on Lake Street. After that, my parents went home, and I met a friend at the park. We walked until six in the evening. At night, I was very tired.",
        q: [
          ["Where did they have lunch?", "At a restaurant", "At home", "At the park", "We had lunch at a restaurant"],
          ["Where did the parents go after lunch?", "Home", "To church", "To the park", "my parents went home"],
          ["When did the walk finish?", "At six", "At eleven", "At seven", "We walked until six in the evening"]
        ] },
      { id: "l7", title: "How to get to the museum",
        tf: [["T", "You need to walk two blocks.", "Walk two blocks"], ["F", "The museum is next to a bank.", "next to a bakery"], ["F", "The museum opens at nine.", "It opens at ten"]],
        text: "The museum? It's easy. Go straight ahead and turn left at the traffic light. Walk two blocks. You will see a church on the corner. The museum is across from the church, next to a bakery. It opens at ten, but it isn't open on Mondays.",
        q: [
          ["Where do you turn left?", "At the traffic light", "At the church", "At the bakery", "turn left at the traffic light"],
          ["What is next to the museum?", "A bakery", "A church", "A bank", "next to a bakery"],
          ["When is the museum closed?", "On Mondays", "On Sundays", "At ten", "it isn't open on Mondays"]
        ] },
      { id: "l8", title: "A change of plans",
        tf: [["T", "The speaker can't leave work before seven.", "I can't leave before seven"], ["F", "The kids finish school at four.", "They finish at half past five"], ["T", "The speaker will take a taxi home.", "I'll take a taxi"]],
        text: "Hi, it's me. I'm still at work, and I can't leave before seven. Can you pick up the kids at school? They finish at half past five. There's some soup in the fridge, and there's bread on the table. Don't wait for me for dinner. I'll take a taxi and go home at eight. Thanks!",
        q: [
          ["Where is the speaker?", "At work", "At home", "At school", "I'm still at work"],
          ["What time does school finish?", "At 5:30", "At 7:00", "At 8:00", "They finish at half past five"],
          ["Where is the soup?", "In the fridge", "On the table", "On the stove", "There's some soup in the fridge"]
        ] },
      { id: "l9", title: "My new apartment",
        tf: [["F", "The apartment is very big.", "My new apartment is small"], ["T", "There's a couch next to the window.", "There's a couch next to it"], ["F", "There are curtains in the apartment.", "There aren't any curtains yet"]],
        text: "My new apartment is small, but I love it. There are two bedrooms and there is one bathroom. There isn't a balcony, but there's a big window in the living room. There's a couch next to it, and there are some plants on the floor. There aren't any curtains yet, so I wake up very early!",
        q: [
          ["How many bedrooms are there?", "Two", "One", "Three", "There are two bedrooms"],
          ["What isn't there in the apartment?", "A balcony", "A couch", "A bathroom", "There isn't a balcony"],
          ["Why does the speaker wake up early?", "There aren't any curtains.", "There is a lot of noise.", "The couch is uncomfortable.", "There aren't any curtains yet, so I wake up very early"]
        ] },
      { id: "l10", title: "The party last night",
        tf: [["T", "There was a band in the garden.", "there was a band in the garden"], ["F", "The food was bad.", "The food was delicious"], ["T", "There was a big cake at midnight.", "At midnight, there was a big cake"]],
        text: "The party last night was great! There were about thirty people, and there was a band in the garden. The food was delicious, but there weren't enough chairs, so we ate standing up. My brother was there, but his wife wasn't. She was at home with a headache. At midnight, there was a big cake.",
        q: [
          ["How many people were there?", "About thirty", "About thirteen", "About twenty", "There were about thirty people"],
          ["What was the problem?", "There weren't enough chairs.", "The food was cold.", "The band was late.", "there weren't enough chairs"],
          ["Where was the brother's wife?", "At home", "In the garden", "At work", "She was at home with a headache"]
        ] },
      { id: "l11", title: "A family photo",
        tf: [["T", "Rose's husband is called Peter.", "His name is Peter"], ["F", "The two girls are the speaker's daughters.", "The two girls are their daughters"], ["F", "The black dog belongs to the speaker.", "The black dog isn't ours"]],
        text: "Look at this photo. This is my sister Rose with her husband. His name is Peter. The two girls are their daughters. The tall boy next to them isn't their son. He's mine! And this is my dog. The black dog isn't ours. It's our neighbor's dog, but it loves us.",
        q: [
          ["Who is Peter?", "Rose's husband", "Rose's son", "Rose's brother", "my sister Rose with her husband. His name is Peter"],
          ["Whose son is the tall boy?", "The speaker's", "Rose's", "The neighbor's", "He's mine!"],
          ["Whose dog is the black one?", "The neighbor's", "The speaker's", "Peter's", "It's our neighbor's dog"]
        ] },
      { id: "l12", title: "The wrong bag",
        tf: [["T", "Both bags are blue.", "Yours is blue too"], ["F", "Sarah's bag has a green ribbon.", "mine has a red ribbon"], ["T", "The speaker's name is Sarah Brown.", "that's my name, Sarah Brown"]],
        text: "Excuse me, I think you have my bag. Yours is blue too, but mine has a red ribbon. Look, that's my name, Sarah Brown. Your bag is over there, next to that man. Oh no, he's taking it! Sir! Sir! That bag isn't yours, it's hers!",
        q: [
          ["What color are the bags?", "Blue", "Red", "Brown", "Yours is blue too"],
          ["What is different about Sarah's bag?", "It has a red ribbon.", "It is bigger.", "It is new.", "mine has a red ribbon"],
          ["What is the man doing?", "Taking the wrong bag", "Buying a bag", "Looking for Sarah", "That bag isn't yours, it's hers!"]
        ] },
      { id: "l13", title: "A phone call to the doctor",
        tf: [["T", "The husband has a fever.", "He has a fever and a sore throat"], ["F", "The medicine helped a lot.", "it didn't help"], ["F", "The husband is allergic to something.", "he isn't allergic to anything"]],
        text: "Good morning. I'd like to make an appointment for my husband. He has a fever and a sore throat. He took some medicine last night, but it didn't help. Is there anything today? Four o'clock? That's perfect. Our last name is Miller. No, he isn't allergic to anything. Thank you!",
        q: [
          ["Who is sick?", "The husband", "The speaker", "The doctor", "an appointment for my husband"],
          ["What is the problem?", "A fever and a sore throat", "A headache", "A stomachache", "He has a fever and a sore throat"],
          ["What time is the appointment?", "At four", "At five", "In the morning", "Four o'clock? That's perfect"]
        ] },
      { id: "l14", title: "The best day of the vacation",
        tf: [["F", "It was sunny all day.", "In the morning, it rained a lot"], ["T", "They found a small restaurant.", "found a small restaurant"], ["F", "The restaurant had forty tables.", "There were only four tables!"]],
        text: "The best day of our vacation was a Tuesday. In the morning, it rained a lot, so we stayed at the hotel and played cards. After lunch, the sun came out, and we rented two bikes. We went along the beach and found a small restaurant. There were only four tables! We ate fresh fish and watched the sunset. It was perfect.",
        q: [
          ["What did they do in the morning?", "They played cards.", "They rode bikes.", "They swam.", "we stayed at the hotel and played cards"],
          ["What did they rent?", "Two bikes", "A boat", "A car", "we rented two bikes"],
          ["What did they eat?", "Fish", "Pizza", "Chicken", "We ate fresh fish"]
        ] }
    ],

    // Sorteios extras das atividades em dupla (perguntas da entrevista e desafios do diálogo).
    duoExtras: {
      "questions": [
            "What did you have for breakfast today?",
            "What was the last film you watched?",
            "Where did you go on your last vacation?",
            "What do you usually do on Sunday mornings?",
            "What is your favorite place in our city?",
            "What did you do last New Year's Eve?",
            "What song do you love right now?",
            "What do you want to learn this year?",
            "What did you do yesterday evening?",
            "Who did you talk to today?",
            "What is your favorite season? Why?",
            "What was your first job?",
            "What do you like to cook?",
            "What was the best gift you ever got?",
            "What time did you wake up today?",
            "What do you do when it rains?",
            "Where were you at this time yesterday?",
            "What makes you laugh?",
            "What was difficult for you this week?",
            "Where do you want to travel next?"
      ],
      "twists": [
            "Façam de novo, mas a Pessoa A está com muita pressa.",
            "Façam de novo bem educados: please, thank you, could you...?",
            "Um dos dois não entende e pede para repetir: Sorry, could you repeat that?",
            "Troquem um detalhe: o lugar, o horário ou o preço.",
            "Façam de novo sem olhar para a tela.",
            "A Pessoa B está de mau humor e reclama de tudo.",
            "Contem a cena no passado: Yesterday, we went to...",
            "Acrescentem uma pergunta nova no meio da conversa."
      ]
    },

    duo: {
      interview: [
        { title: "Your last weekend", a: ["What did you do on Saturday?", "Where did you have lunch on Sunday?", "What time did you go to bed?"], b: ["Did you stay at home on Saturday?", "Who did you see?", "What was the best part of your weekend?"], starters: ["I went to...", "I had lunch at...", "The best part was..."] },
        { title: "Food and restaurants", a: ["What did you eat yesterday?", "What is your favorite dessert?", "Can you cook? What do you make?"], b: ["What was the best meal of your life?", "What food do you hate?", "Do you prefer to eat at home or at a restaurant?"], starters: ["I ate...", "I can't stand...", "I prefer to..."] },
        { title: "When you were a child", a: ["Where did you live when you were ten?", "What did you use to play?", "Were you a good student?"], b: ["Who was your best friend at school?", "What were you afraid of?", "What did you want to be?"], starters: ["I lived in...", "I used to...", "I wanted to be..."] },
        { title: "Time and routines", a: ["What do you do on Friday nights?", "What time do you wake up on Sundays?", "Do you prefer to be at home or at the beach?"], b: ["What do you do in the morning before work?", "When is your birthday?", "Where do you want to go next weekend?"], starters: ["On Fridays, I...", "I wake up at...", "It's on / in..."] },
        { title: "Your town and your house", a: ["What is there near your house?", "Is there a good restaurant in our town?", "What was there in your bedroom when you were a child?"], b: ["What isn't there in our town?", "Are there any parks near here?", "How many people were there in your class at school?"], starters: ["There is a...", "There aren't any...", "There was / were..."] },
        { title: "Family and friends", a: ["Who is the funniest person in your family? Why?", "What do your parents like to do?", "How did you meet your best friend?"], b: ["Who do you call when you have a problem?", "What is your best friend like?", "What gift did you give your mother last year?"], starters: ["My brother, because he...", "They like...", "I met him / her..."] },
        { title: "The vacation is ending", a: ["What was the best day of your vacation?", "What did you learn in English?", "What did you watch or listen to?"], b: ["Where did we go in January?", "What was the funniest moment?", "What do you want to do this year?"], starters: ["The best day was...", "I learned...", "This year, I want to..."] }
      ],
      dictation: [
        { title: "Christmas", a: ["We opened the presents at midnight.", "My aunt made a cake.", "The children were very happy."], b: ["We had dinner at nine o'clock.", "My brother bought a new game.", "There were candles on the table."] },
        { title: "At the beach", a: ["We arrived early and swam in the sea.", "I forgot my hat at the hotel.", "The water was cold but clean."], b: ["She found a shell in the sand.", "We ate ice cream under a tree.", "It rained at the end of the day."] },
        { title: "New year", a: ["I want to sleep eight hours a night.", "We watched the fireworks together.", "He called his parents at midnight."], b: ["She wants to learn how to swim.", "They stayed at home and cooked.", "I didn't drink coffee this morning."] },
        { title: "On, in, at", a: ["We stayed at home on Sunday.", "The keys are on the kitchen table.", "I went home at eleven at night."], b: ["We are traveling on Friday morning.", "She works at a school in the city.", "My birthday is in January."] },
        { title: "There is, there are", a: ["There is a bank across from the hotel.", "There weren't any chairs in the room.", "Is there any milk in the fridge?"], b: ["There are two parks near my house.", "There was a lot of traffic yesterday.", "There isn't a mall in my town."] },
        { title: "Pronouns", a: ["She gave him her old phone.", "This jacket isn't mine, it's yours.", "They love their new house."], b: ["He called her on his way home.", "Our car is red and theirs is black.", "I saw them at their mother's house."] },
        { title: "Everything together", a: ["We went to the beach and stayed for a week.", "There was a good restaurant on the corner.", "He forgot his bag, so I gave him mine."], b: ["On Saturday, we had lunch at her house.", "She didn't bring her phone with her.", "There were many people at the party."] }
      ],
      dialogue: [
        { title: "At the restaurant", lines: ["Good evening. Are you ready to order?", "Yes. I'd like the fish, please.", "Would you like rice or potatoes with it?", "Rice, please. Is the sauce spicy?", "A little. I can bring it on the side.", "Perfect. And a sparkling water, please.", "Of course. Anything else?", "No, thank you. That's all."], twist: "Agora o cliente é alérgico a peixe e precisa pedir outra coisa." },
        { title: "Hotel check-in", lines: ["Good afternoon. Welcome to the hotel.", "Hi. We have a booking for two nights.", "Can I have your last name, please?", "It's Martins. Is breakfast included?", "Yes, it is. It's from seven to ten.", "Great. Is there a pool?", "Yes, there is. It's on the first floor.", "Wonderful. Thank you very much."], twist: "Agora a reserva sumiu. Resolvam o problema em inglês." },
        { title: "Asking for directions", lines: ["Excuse me. Is there a drugstore near here?", "Yes, there is one on Green Street.", "How do I get there?", "Go straight ahead and turn right at the bank.", "Is it far?", "No, it's a five-minute walk.", "Is it open on Sundays?", "Yes, but it closes at noon."], twist: "Agora expliquem o caminho da casa de vocês até a padaria mais próxima." },
        { title: "Buying clothes", lines: ["Hello. Can I help you?", "Yes, please. How much is this shirt?", "It's twenty dollars. It's on sale.", "Can I try it on?", "Sure. The fitting room is on the left.", "It's a bit tight. Do you have a bigger size?", "Yes, here you are.", "This one is perfect. I'll take it."], twist: "Agora o cliente quer devolver a roupa, mas perdeu a nota (receipt)." },
        { title: "Renting a beach house", lines: ["Hi. I'm calling about the beach house.", "Sure. What would you like to know?", "How many bedrooms are there?", "There are three bedrooms and two bathrooms.", "Is there a supermarket nearby?", "Yes, there's one on the corner.", "Were there any problems with noise last year?", "No, there weren't. It's a quiet street."], twist: "Agora a casa tem três defeitos. Quem aluga precisa descobrir quais são." },
        { title: "Whose bag is this?", lines: ["Is this bag yours?", "No, it isn't mine. Maybe it's Julia's.", "I asked her. Hers is black.", "What about Daniel? Did you ask him?", "Yes. He has his bag with him.", "Let's open it. Is there a name inside?", "Yes, there is. It says... your name!", "Oh! You're right. It is mine!"], twist: "Agora repitam trocando a bolsa por chaves (keys): these, they, them." },
        { title: "How was your vacation?", lines: ["Hi! How was your vacation?", "It was amazing. We went to the beach.", "Nice! How long did you stay?", "We stayed for ten days.", "What did you do there?", "We swam, ate fish and slept a lot.", "Did you study English?", "Yes, we did. We practiced every day!"], twist: "Agora respondam com as férias de vocês, de verdade." }
      ],
      listening: [
        { title: "Two friends and a pizza", text: "Last night, Dan and Ricky ordered a pizza. It arrived at nine, but it was the wrong one. There was pineapple on it! Dan hates pineapple, but Ricky loves it. So Ricky ate the pizza, and Dan ate a banana.", q: [["What time did the pizza arrive?", "At nine."], ["What was the problem?", "It was the wrong pizza. There was pineapple on it."], ["What did Dan eat?", "A banana."]] },
        { title: "The new neighbor", text: "We have a new neighbor. Her name is Olga and she is from Russia. She moved here in December with her two cats. She teaches piano, and her music is beautiful. But she practices at six in the morning!", q: [["Where is Olga from?", "Russia."], ["What pets does she have?", "Two cats."], ["When does she practice?", "At six in the morning."]] },
        { title: "A day in the mountains", text: "On Friday, we drove to the mountains. It was sunny when we left, but there was fog on the road. We walked for two hours and saw a waterfall. The water was freezing, so only my cousin swam. After that, we drank hot chocolate at a small café.", q: [["What was there on the road?", "Fog."], ["Who swam?", "Only the cousin."], ["What did they drink?", "Hot chocolate."]] },
        { title: "Where are my keys?", text: "I lost my keys this morning. They weren't on the table and they weren't in my bag. I looked under the couch and behind the door. I was late for work, so I called my wife. She laughed. The keys were in the fridge, next to the milk!", q: [["Name two places where the speaker looked.", "Under the couch and behind the door (or: on the table, in the bag)."], ["Why did the speaker call?", "Because they were late for work and couldn't find the keys."], ["Where were the keys?", "In the fridge, next to the milk."]] },
        { title: "The old school", text: "I visited my old school yesterday. There is a new library and there are computers in every room. In my time, there was only one computer in the whole school! The big tree is still there. My name is still there too, on the third desk near the window.", q: [["What is new at the school?", "A library, and computers in every room."], ["How many computers were there in the past?", "Only one."], ["Where is the speaker's name?", "On the third desk, near the window."]] },
        { title: "The birthday present", text: "It was Helen's birthday, and her brother gave her a book. Her sister gave her the same book! Helen didn't tell them. She kept one for herself and gave the other to her friend Bruno. Bruno was surprised, because he wrote that book.", q: [["What did her brother give her?", "A book."], ["What did her sister give her?", "The same book."], ["Why was Bruno surprised?", "Because he wrote the book."]] },
        { title: "The last bus", text: "We were at a concert on Saturday. It finished at midnight, and the last bus was at ten past twelve. We ran to the bus stop, but the bus wasn't there. We waited for forty minutes and then walked home. At home, we read the paper: on Saturdays, there are buses all night!", q: [["What time was the last bus, in their opinion?", "At 12:10."], ["How did they go home?", "They walked."], ["What did they find out at home?", "On Saturdays, there are buses all night."]] }
      ],
      // Cada fato: [o que descobrir, resposta, pergunta-modelo].
      infogap: [
        { title: "A Christmas party", a: [["the time", "It starts at 7:30.", "What time does the party start?"], ["the place", "It's at a restaurant on Lake Street.", "Where is the party?"], ["the food", "There is turkey and pasta.", "What food is there?"]], b: [["the number of guests", "There are 25 guests.", "How many guests are there?"], ["the music", "There is a live band.", "What kind of music is there?"], ["the price", "It's 40 dollars per person.", "How much is it?"]] },
        { title: "A bus trip", a: [["the destination", "The bus goes to Santos.", "Where does the bus go?"], ["the departure time", "It leaves at 8:15.", "What time does it leave?"], ["the price", "The ticket is 60 reais.", "How much is the ticket?"]], b: [["the length", "The trip takes two hours.", "How long does the trip take?"], ["the seat", "Your seat is number 14.", "What is my seat number?"], ["the stops", "There is one stop, at a gas station.", "Are there any stops?"]] },
        { title: "A lost suitcase", a: [["the color", "It's dark green.", "What color is it?"], ["the size", "It's very big.", "What size is it?"], ["the name on it", "The name is Taylor.", "What name is on it?"]], b: [["the things inside", "There are clothes and two books inside.", "What is there inside?"], ["the place", "Someone lost it at the airport.", "Where did they lose it?"], ["the day", "They lost it on Monday.", "When did they lose it?"]] },
        { title: "A day with a friend", a: [["the breakfast", "She had breakfast at a café.", "Where did she have breakfast?"], ["the afternoon", "She went to the cinema at three.", "What did she do in the afternoon?"], ["the transport", "She went home by bus.", "How did she go home?"]], b: [["the company", "She was with her cousin.", "Who was she with?"], ["the dinner", "She ate soup at home.", "What did she eat for dinner?"], ["the bedtime", "She went to bed at eleven.", "What time did she go to bed?"]] },
        { title: "Two hotel rooms", a: [["the beds", "There are two beds.", "How many beds are there?"], ["the view", "There is a view of the sea.", "Is there a view?"], ["the floor", "It's on the fifth floor.", "What floor is it on?"]], b: [["the bathroom", "There is a big bathtub.", "What is there in the bathroom?"], ["the TV", "There isn't a TV.", "Is there a TV?"], ["the price", "It's 90 dollars a night.", "How much is it?"]] },
        { title: "Who is he? Who is she?", a: [["his job", "He is a cook.", "What does he do?"], ["his wife's name", "Her name is Diana.", "What is his wife's name?"], ["his children", "He has three sons.", "Does he have any children?"]], b: [["her city", "She lives in Lisbon.", "Where does she live?"], ["her parents", "Her parents are teachers.", "What do her parents do?"], ["her car", "Hers is a small yellow car.", "What is her car like?"]] },
        { title: "Their vacation", a: [["the place", "They went to an island.", "Where did they go?"], ["the length", "They stayed for a week.", "How long did they stay?"], ["the weather", "It was hot and windy.", "What was the weather like?"]], b: [["the hotel", "Their hotel was near the beach.", "Where was their hotel?"], ["the best day", "The best day was the boat trip.", "What was the best day?"], ["the problem", "They lost their camera.", "Was there a problem?"]] }
      ]
    }
  };
})();
