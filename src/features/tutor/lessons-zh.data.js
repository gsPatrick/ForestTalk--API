// Aulas de chinês: o tutor fala só chinês (simples, nível iniciante). Formato: ver tutor-script.js.
const ex = (prompt, options, correct, why) => ({ prompt, options, correct, why });
const PRACTICE = '很好！我们开始练习吧。';
const DOUBT = '练习之前有问题吗？';
const INTRO = '太好了，{name}！我们马上开始。';

module.exports = {
  ui: {
    right: '答对了，{name}！我们继续下一题。',
    wrong: '差一点，{name}。正确答案是 {key}) {text}。',
    pick: '请选择 A、B 或 C，{name}。',
  },
  lessons: [
    {
      id: 'wenhou', title: '问候', icon: 'chat', order: 1,
      newWords: ['你好', '早上好', '谢谢', '不客气', '再见'],
      greeting: '你好，{name}！你今天怎么样？今天我们来学习用中文打招呼。准备好了吗？',
      intro: INTRO,
      explanations: [
        '早上见面时说"早上好"。',
        '表示感谢时说"谢谢"，别人谢你时可以说"不客气"。',
        '分别的时候说"再见"。',
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex('选择正确的答案：早上见到朋友，我说"___"。', ['再见', '早上好', '不客气'], 'B',
          '"早上好"在早上说，"再见"在分别时说。'),
        ex('选择正确的答案：别人对我说"谢谢"，我回答"___"。', ['你好', '再见', '不客气'], 'C',
          '别人说"谢谢"，我们回答"不客气"。'),
      ],
      closing: '课程结束了，{name}！今天你练习了问候语。下次见！',
    },
    {
      id: 'zijie-jiaren', title: '自我介绍和家人', icon: 'thumb_up', order: 2,
      newWords: ['我叫', '名字', '家', '爸爸', '妈妈'],
      greeting: '你好，{name}！今天我们来学习自我介绍和说说家人。准备好了吗？',
      intro: INTRO,
      explanations: [
        '自我介绍时说"我叫……"，后面说自己的名字。',
        '问别人的名字，说"你叫什么名字？"。',
        '"爸爸"是父亲，"妈妈"是母亲，"家"是我们住的地方，也指家人。',
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex('选择正确的答案：问朋友的名字，说"你叫什么___？"', ['爸爸', '妈妈', '名字'], 'C',
          '问名字说"你叫什么名字？"。"爸爸"和"妈妈"是家人。'),
        ex('选择正确的答案：我的父亲，我叫他"___"。', ['爸爸', '名字', '妈妈'], 'A',
          '父亲叫"爸爸"，母亲叫"妈妈"。'),
      ],
      closing: '课程结束了，{name}！今天你练习了自我介绍。下次见！',
    },
    {
      id: 'shiwu-canting', title: '食物和餐厅', icon: 'coffee', order: 3,
      newWords: ['米饭', '水', '好吃', '菜单', '请给我'],
      greeting: '你好，{name}！今天我们来学习在餐厅里说的话。准备好了吗？',
      intro: INTRO,
      explanations: [
        '"米饭"是吃的，"水"是喝的。',
        '在餐厅点东西时说"请给我菜单"或"请给我一杯水"。',
        '东西味道很好，就说"好吃"。',
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex('选择正确的答案：我很渴，我说"请给我一杯___"。', ['米饭', '水', '菜单'], 'B',
          '渴了要喝，所以说"水"。"米饭"是吃的，"菜单"是看的。'),
        ex('选择正确的答案：这道菜味道很好，我说"这个菜很___！"', ['菜单', '米饭', '好吃'], 'C',
          '味道很好说"好吃"。"菜单"和"米饭"是名词。'),
      ],
      closing: '课程结束了，{name}！今天你练习了餐厅用语。下次见！',
    },
    {
      id: 'shuzi-goumai', title: '数字和购物', icon: 'flight', order: 4,
      newWords: ['一', '二', '三', '多少钱', '买'],
      greeting: '你好，{name}！今天我们来学习数字和购物。准备好了吗？',
      intro: INTRO,
      explanations: [
        '数字：一是1，二是2，三是3。',
        '问价格时说"这个多少钱？"。',
        '想要某个东西时说"我想买这个"。',
      ],
      doubt: DOUBT, practice: PRACTICE,
      exercises: [
        ex('选择正确的答案：我想知道价格，我问"这个___？"', ['多少钱', '好吃', '早上好'], 'A',
          '问价格说"多少钱"。'),
        ex('数字"二"是哪一个？', ['1', '2', '3'], 'B',
          '一是1，二是2，三是3。'),
      ],
      closing: '课程结束了，{name}！今天你练习了数字和购物。下次见！',
    },
  ],
};
