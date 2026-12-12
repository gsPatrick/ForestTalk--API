// Trilha de coreano (padrão moderno): o tutor fala só coreano, em nível iniciante. Formato: ver tutor-script.js.
const ex = (prompt, options, correct, why) => ({ prompt, options, correct, why });
const PRACTICE = '좋아요! 연습해 봐요.';
const DOUBT = '연습하기 전에 궁금한 점이 있나요?';
const INTRO = '좋아요, {name}님! 바로 시작해 봐요.';

module.exports = {
  ui: {
    right: '맞아요, {name}님! 다음으로 넘어가요.',
    wrong: '아깝네요, {name}님. 정답은 {key}) {text}입니다.',
    pick: '{name}님, A, B, C 중에서 골라 주세요.',
  },
  lessons: [
    {
      id: 'ko-greetings', title: '인사하기', icon: 'chat', order: 1,
      newWords: ['안녕하세요', '감사합니다', '죄송합니다', '네', '안녕히 가세요'],
      greeting: '안녕하세요, {name}님! 오늘 기분이 어때요? 오늘은 한국어로 인사하는 방법을 배워요. 준비됐나요?',
      intro: INTRO,
      explanations: [
        '사람을 만나면 "안녕하세요"라고 말해요.',
        '고마울 때는 "감사합니다", 미안할 때는 "죄송합니다"라고 말해요.',
        '떠나는 사람에게는 "안녕히 가세요"라고 말해요. "네"는 yes라는 뜻이에요.',
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex('알맞은 답을 고르세요: 친구를 처음 만났어요. "___"', ['감사합니다', '안녕하세요', '안녕히 가세요'], 'B',
          '만날 때는 "안녕하세요"라고 해요. "안녕히 가세요"는 헤어질 때 써요.'),
        ex('문장을 완성하세요: 도와줘서 고마워요. "___"', ['죄송합니다', '안녕하세요', '감사합니다'], 'C',
          '"감사합니다"는 고마운 마음을 전할 때 써요.'),
      ],
      closing: '수업이 끝났어요, {name}님! 오늘은 인사를 연습했어요. 다음에 또 만나요!',
    },
    {
      id: 'ko-introductions', title: '소개와 가족', icon: 'thumb_up', order: 2,
      newWords: ['이름', '저는', '가족', '아버지', '어머니'],
      greeting: '안녕하세요, {name}님! 오늘은 자기소개와 가족 이야기를 배워요. 준비됐나요?',
      intro: INTRO,
      explanations: [
        '이름을 말할 때는 "저는 사라입니다"라고 말해요.',
        '이름을 물을 때는 "이름이 뭐예요?"라고 말해요.',
        '"아버지"는 father, "어머니"는 mother, "가족"은 family라는 뜻이에요.',
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex('문장을 완성하세요: "___ 사라입니다."', ['가족', '아버지', '저는'], 'C',
          '"저는 사라입니다"는 자기소개를 할 때 쓰는 말이에요.'),
        ex('"어머니"는 무슨 뜻이에요?', ['엄마', '아빠', '가족 모두'], 'A',
          '"어머니"는 엄마라는 뜻이에요. "아버지"는 아빠, "가족"은 가족 모두예요.'),
      ],
      closing: '수업이 끝났어요, {name}님! 오늘은 소개와 가족을 연습했어요. 다음에 또 만나요!',
    },
    {
      id: 'ko-food', title: '음식과 식당', icon: 'coffee', order: 3,
      newWords: ['물', '밥', '커피', '주세요', '계산'],
      greeting: '안녕하세요, {name}님! 배고파요? 오늘은 음식 단어와 식당에서 주문하는 방법을 배워요. 시작할까요?',
      intro: INTRO,
      explanations: [
        '"물", "밥", "커피"는 먹고 마시는 것이에요.',
        '주문할 때는 "커피 주세요"처럼 "주세요"를 써요.',
        '식사가 끝나면 "계산해 주세요"라고 말해서 돈을 내요.',
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex('목이 말라요. 이렇게 말해요: "___ 주세요."', ['밥', '계산', '물'], 'C',
          '목이 마를 때는 "물 주세요"라고 해요. "밥"은 먹는 것이고 "계산"은 돈을 내는 것이에요.'),
        ex('식사가 끝났어요. 돈을 내고 싶어요: "___해 주세요."', ['계산', '커피', '밥'], 'A',
          '"계산해 주세요"는 돈을 내고 싶을 때 하는 말이에요.'),
      ],
      closing: '수업이 끝났어요, {name}님! 오늘은 음식과 식당을 연습했어요. 다음에 또 만나요!',
    },
    {
      id: 'ko-city', title: '숫자와 도시', icon: 'flight', order: 4,
      newWords: ['하나', '둘', '셋', '어디', '오른쪽'],
      greeting: '안녕하세요, {name}님! 오늘은 숫자와 도시에서 길을 묻는 방법을 배워요. 준비됐나요?',
      intro: INTRO,
      explanations: [
        '처음 세 숫자는 "하나, 둘, 셋"이에요.',
        '장소를 물을 때는 "어디"를 써요. 예: "역이 어디예요?"',
        '방향은 "오른쪽"과 "왼쪽"이에요. 예: "역은 오른쪽에 있어요."',
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex('숫자 2는 한국어로 무엇이에요?', ['하나', '셋', '둘'], 'C',
          '2는 "둘"이에요. "하나"는 1이고 "셋"은 3이에요.'),
        ex('역의 위치를 묻고 싶어요: "역이 ___예요?"', ['어디', '오른쪽', '커피'], 'A',
          '"어디"는 장소를 묻는 말이에요. "오른쪽"은 방향이고 "커피"는 음료예요.'),
      ],
      closing: '수업이 끝났어요, {name}님! 오늘은 숫자와 도시를 연습했어요. 다음에 또 만나요!',
    },
  ],
};
