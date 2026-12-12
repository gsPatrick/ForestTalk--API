// Roteiro de teste (sem OPENAI_API_KEY), portado de chat_script_*.dart. Cicla quando acaba.
const L = (text, translation, transliteration) => (transliteration ? { text, translation, transliteration } : { text, translation });

module.exports = {
  en: {
    greeting: L("Hi! I'm happy to talk with you. What is your name?", 'Oi! Fico feliz em conversar com você. Qual é o seu nome?'),
    turns: [
      { user: L('My name is Ana. Nice to meet you!', 'Meu nome é Ana. Prazer em conhecer você!'), ai: L('Nice to meet you, Ana! How are you today?', 'Prazer, Ana! Como você está hoje?') },
      { user: L('I am fine, thank you. And you?', 'Estou bem, obrigada. E você?'), ai: L('I am great! Do you like animals?', 'Estou ótimo! Você gosta de animais?') },
      { user: L('Yes, I love animals!', 'Sim, eu adoro animais!'), ai: L("Me too! Let's talk again soon. Bye!", 'Eu também! Vamos conversar de novo em breve. Tchau!') },
    ],
  },
  es: {
    greeting: L('¡Hola! Me alegra hablar contigo. ¿Cómo te llamas?', 'Olá! Fico feliz em falar com você. Qual é o seu nome?'),
    turns: [
      { user: L('Me llamo Ana. ¡Mucho gusto!', 'Meu nome é Ana. Muito prazer!'), ai: L('¡Mucho gusto, Ana! ¿Cómo estás hoy?', 'Muito prazer, Ana! Como você está hoje?') },
      { user: L('Estoy bien, gracias. ¿Y tú?', 'Estou bem, obrigada. E você?'), ai: L('¡Muy bien! ¿Te gustan los animales?', 'Muito bem! Você gosta de animais?') },
      { user: L('¡Sí, me encantan los animales!', 'Sim, eu adoro os animais!'), ai: L('¡A mí también! Hablamos pronto. ¡Adiós!', 'Eu também! Falamos em breve. Tchau!') },
    ],
  },
  fr: {
    greeting: L('Salut ! Je suis content de parler avec toi. Comment tu t\'appelles ?', 'Oi! Fico feliz em falar com você. Como você se chama?'),
    turns: [
      { user: L("Je m'appelle Ana. Enchantée !", 'Meu nome é Ana. Muito prazer!'), ai: L('Enchanté, Ana ! Comment ça va aujourd\'hui ?', 'Prazer, Ana! Como vai você hoje?') },
      { user: L('Ça va bien, merci. Et toi ?', 'Vou bem, obrigada. E você?'), ai: L('Très bien ! Tu aimes les animaux ?', 'Muito bem! Você gosta de animais?') },
      { user: L("Oui, j'adore les animaux !", 'Sim, eu adoro animais!'), ai: L('Moi aussi ! À bientôt. Au revoir !', 'Eu também! Até breve. Tchau!') },
    ],
  },
  it: {
    greeting: L('Ciao! Sono felice di parlare con te. Come ti chiami?', 'Oi! Fico feliz em falar com você. Qual é o seu nome?'),
    turns: [
      { user: L('Mi chiamo Ana. Piacere!', 'Meu nome é Ana. Prazer!'), ai: L('Piacere, Ana! Come stai oggi?', 'Prazer, Ana! Como você está hoje?') },
      { user: L('Sto bene, grazie. E tu?', 'Estou bem, obrigada. E você?'), ai: L('Benissimo! Ti piacciono gli animali?', 'Ótimo! Você gosta de animais?') },
      { user: L('Sì, adoro gli animali!', 'Sim, eu adoro os animais!'), ai: L('Anch\'io! A presto. Ciao!', 'Eu também! Até breve. Tchau!') },
    ],
  },
  ru: {
    greeting: L("Привет! Я рад поговорить с тобой. Как тебя зовут?", 'Oi! Fico feliz em falar com você. Qual é o seu nome?', "Privet! Ya rad pogovorit' s toboy. Kak tebya zovut?"),
    turns: [
      { user: L('Меня зовут Ана. Очень приятно!', 'Meu nome é Ana. Muito prazer!', "Menya zovut Ana. Ochen' priyatno!"), ai: L('Очень приятно, Ана! Как дела сегодня?', 'Muito prazer, Ana! Como vai você hoje?', "Ochen' priyatno, Ana! Kak dela segodnya?") },
      { user: L('Хорошо, спасибо. А у тебя?', 'Bem, obrigada. E você?', 'Khorosho, spasibo. A u tebya?'), ai: L('Отлично! Ты любишь животных?', 'Ótimo! Você gosta de animais?', "Otlichno! Ty lyubish' zhivotnykh?") },
      { user: L('Да, я люблю животных!', 'Sim, eu amo animais!', 'Da, ya lyublyu zhivotnykh!'), ai: L('Я тоже! До скорой встречи. Пока!', 'Eu também! Até breve. Tchau!', 'Ya tozhe! Do skoroy vstrechi. Poka!') },
    ],
  },
  de: {
    greeting: L('Hallo! Ich freue mich, mit dir zu sprechen. Wie heißt du?', 'Oi! Fico feliz em falar com você. Qual é o seu nome?'),
    turns: [
      { user: L('Ich heiße Ana. Freut mich!', 'Meu nome é Ana. Prazer!'), ai: L('Freut mich, Ana! Wie geht es dir heute?', 'Prazer, Ana! Como você está hoje?') },
      { user: L('Mir geht es gut, danke. Und dir?', 'Estou bem, obrigada. E você?'), ai: L('Sehr gut! Magst du Tiere?', 'Muito bem! Você gosta de animais?') },
      { user: L('Ja, ich liebe Tiere!', 'Sim, eu adoro animais!'), ai: L('Ich auch! Bis bald. Tschüss!', 'Eu também! Até breve. Tchau!') },
    ],
  },
  th: {
    greeting: L('สวัสดี! ฉันดีใจที่ได้คุยกับคุณ คุณชื่ออะไร', 'Oi! Fico feliz em falar com você. Qual é o seu nome?', 'Sawatdi! Chan di chai thi dai khui kap khun. Khun chue arai?'),
    turns: [
      { user: L('ฉันชื่ออานา ยินดีที่ได้รู้จัก', 'Meu nome é Ana. Prazer!', 'Chan chue Ana. Yindi thi dai ru chak.'), ai: L('ยินดีที่ได้รู้จักเหมือนกัน อานา วันนี้เป็นอย่างไรบ้าง', 'Prazer, Ana! Como você está hoje?', 'Yindi thi dai ru chak muean kan, Ana. Wan ni pen yangrai bang?') },
      { user: L('สบายดี ขอบคุณ แล้วคุณล่ะ', 'Estou bem, obrigada. E você?', 'Sabai di, khop khun. Laeo khun la?'), ai: L('ดีมาก! คุณชอบสัตว์ไหม', 'Muito bem! Você gosta de animais?', 'Di mak! Khun chop sat mai?') },
      { user: L('ชอบ ฉันรักสัตว์!', 'Sim, eu adoro animais!', 'Chop, chan rak sat!'), ai: L('ฉันก็เหมือนกัน! แล้วคุยกันใหม่นะ ลาก่อน', 'Eu também! Até breve. Tchau!', 'Chan ko muean kan! Laeo khui kan mai na. La kon.') },
    ],
  },
  ja: {
    greeting: L('こんにちは！あなたと話せてうれしいです。お名前は？', 'Oi! Fico feliz em falar com você. Qual é o seu nome?', 'Konnichiwa! Anata to hanasete ureshii desu. O-namae wa?'),
    turns: [
      { user: L('アナです。はじめまして！', 'Meu nome é Ana. Prazer!', 'Ana desu. Hajimemashite!'), ai: L('はじめまして、アナさん！今日は元気ですか？', 'Prazer, Ana! Como você está hoje?', 'Hajimemashite, Ana-san! Kyō wa genki desu ka?') },
      { user: L('元気です、ありがとう。あなたは？', 'Estou bem, obrigada. E você?', 'Genki desu, arigatō. Anata wa?'), ai: L('とても元気です！動物は好きですか？', 'Muito bem! Você gosta de animais?', 'Totemo genki desu! Dōbutsu wa suki desu ka?') },
      { user: L('はい、動物が大好きです！', 'Sim, eu adoro animais!', 'Hai, dōbutsu ga daisuki desu!'), ai: L('私もです！また話しましょう。さようなら！', 'Eu também! Até breve. Tchau!', 'Watashi mo desu! Mata hanashimashō. Sayōnara!') },
    ],
  },
  zh: {
    greeting: L('你好！很高兴和你聊天。你叫什么名字？', 'Oi! Fico feliz em falar com você. Qual é o seu nome?', 'Nǐ hǎo! Hěn gāoxìng hé nǐ liáotiān. Nǐ jiào shénme míngzi?'),
    turns: [
      { user: L('我叫安娜。很高兴认识你！', 'Meu nome é Ana. Prazer!', 'Wǒ jiào Ānnà. Hěn gāoxìng rènshi nǐ!'), ai: L('很高兴认识你，安娜！你今天怎么样？', 'Prazer, Ana! Como você está hoje?', 'Hěn gāoxìng rènshi nǐ, Ānnà! Nǐ jīntiān zěnmeyàng?') },
      { user: L('我很好，谢谢。你呢？', 'Estou bem, obrigada. E você?', 'Wǒ hěn hǎo, xièxie. Nǐ ne?'), ai: L('我也很好！你喜欢动物吗？', 'Muito bem! Você gosta de animais?', 'Wǒ yě hěn hǎo! Nǐ xǐhuan dòngwù ma?') },
      { user: L('喜欢，我爱动物！', 'Sim, eu adoro animais!', 'Xǐhuan, wǒ ài dòngwù!'), ai: L('我也是！下次再聊。再见！', 'Eu também! Até breve. Tchau!', 'Wǒ yě shì! Xià cì zài liáo. Zàijiàn!') },
    ],
  },
  ar: {
    greeting: L('مرحباً! يسعدني أن أتحدث معك. ما اسمك؟', 'Oi! Fico feliz em falar com você. Qual é o seu nome?', "marhaban! yas'iduni an atahadath ma'ak. ma ismuk?"),
    turns: [
      { user: L('اسمي آنا. تشرفت بمعرفتك!', 'Meu nome é Ana. Muito prazer!', "ismi Ana. tasharraftu bima'rifatik!"), ai: L('تشرفت بمعرفتك يا آنا! كيف حالك اليوم؟', 'Prazer, Ana! Como você está hoje?', "tasharraftu bima'rifatik ya Ana! kayfa haluki alyawm?") },
      { user: L('أنا بخير، شكراً. وأنت؟', 'Estou bem, obrigada. E você?', 'ana bikhayr, shukran. wa anta?'), ai: L('أنا بخير! هل تحبين الحيوانات؟', 'Estou ótimo! Você gosta de animais?', 'ana bikhayr! hal tuhibbin alhayawanat?') },
      { user: L('نعم، أحب الحيوانات كثيراً!', 'Sim, eu adoro animais!', "na'am, uhibbu alhayawanat kathiran!"), ai: L('وأنا أيضاً! سنتحدث قريباً. إلى اللقاء!', 'Eu também! Vamos conversar de novo em breve. Tchau!', "wa ana aydan! sanatahadath qariban. ila allika'!") },
    ],
  },
  ko: {
    greeting: L('안녕하세요! 만나서 반가워요. 이름이 뭐예요?', 'Oi! Fico feliz em falar com você. Qual é o seu nome?', 'annyeonghaseyo! mannaseo bangawoyo. ireumi mwoyeyo?'),
    turns: [
      { user: L('제 이름은 아나예요. 만나서 반가워요!', 'Meu nome é Ana. Muito prazer!', 'je ireumeun anayeyo. mannaseo bangawoyo!'), ai: L('만나서 반가워요, 아나! 오늘 기분이 어때요?', 'Prazer, Ana! Como você está hoje?', 'mannaseo bangawoyo, ana! oneul gibuni eottaeyo?') },
      { user: L('잘 지내요, 고마워요. 당신은요?', 'Estou bem, obrigada. E você?', 'jal jinaeyo, gomawoyo. dangsineunyo?'), ai: L('저도 아주 좋아요! 동물을 좋아해요?', 'Estou ótimo! Você gosta de animais?', 'jeodo aju joayo! dongmureul joahaeyo?') },
      { user: L('네, 저는 동물을 정말 좋아해요!', 'Sim, eu adoro animais!', 'ne, jeoneun dongmureul jeongmal joahaeyo!'), ai: L('저도요! 곧 또 이야기해요. 안녕!', 'Eu também! Vamos conversar de novo em breve. Tchau!', 'jeodoyo! gotto tto iyagihaeyo. annyeong!') },
    ],
  },
  fa: {
    greeting: L('سلام! از صحبت با تو خوشحالم. اسمت چیست؟', 'Oi! Fico feliz em falar com você. Qual é o seu nome?', 'salam! az sohbat ba to khoshhalam. esmet chist?'),
    turns: [
      { user: L('اسم من آنا است. از آشنایی با تو خوشحالم!', 'Meu nome é Ana. Muito prazer!', 'esm-e man Ana ast. az ashnai ba to khoshhalam!'), ai: L('از آشنایی با تو خوشحالم، آنا! امروز حالت چطور است؟', 'Prazer, Ana! Como você está hoje?', 'az ashnai ba to khoshhalam, Ana! emruz halet chetor ast?') },
      { user: L('خوبم، ممنون. تو چطوری؟', 'Estou bem, obrigada. E você?', 'khubam, mamnun. to chetori?'), ai: L('من هم عالی\u200cام! آیا حیوانات را دوست داری؟', 'Estou ótimo! Você gosta de animais?', 'man ham ali-am! aya heyvanat ra dust dari?') },
      { user: L('بله، من حیوانات را خیلی دوست دارم!', 'Sim, eu adoro animais!', 'bale, man heyvanat ra kheili dust daram!'), ai: L('من هم! به\u200cزودی دوباره صحبت می\u200cکنیم. خداحافظ!', 'Eu também! Vamos conversar de novo em breve. Tchau!', 'man ham! be-zudi dobare sohbat mikonim. khodahafez!') },
    ],
  },
  pl: {
    greeting: L('Cześć! Cieszę się, że mogę z tobą rozmawiać. Jak masz na imię?', 'Oi! Fico feliz em falar com você. Qual é o seu nome?'),
    turns: [
      { user: L('Mam na imię Ana. Miło cię poznać!', 'Meu nome é Ana. Muito prazer!'), ai: L('Miło cię poznać, Ano! Jak się dzisiaj masz?', 'Prazer, Ana! Como você está hoje?') },
      { user: L('Dobrze, dziękuję. A ty?', 'Estou bem, obrigada. E você?'), ai: L('Świetnie! Lubisz zwierzęta?', 'Estou ótimo! Você gosta de animais?') },
      { user: L('Tak, uwielbiam zwierzęta!', 'Sim, eu adoro animais!'), ai: L('Ja też! Niedługo znowu pogadamy. Pa!', 'Eu também! Vamos conversar de novo em breve. Tchau!') },
    ],
  },
};
