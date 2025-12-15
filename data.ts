import { LessonData, ExerciseItem, ExerciseType } from './types';

export const lessons: LessonData[] = [
  {
    id: '16',
    title: 'Lesson 16',
    subTitle: 'Know / Learn',
    vocabulary: [
      { en: 'to fly', pt: 'voar' },
      { en: 'to sing', pt: 'cantar' },
      { en: 'to cook', pt: 'cozinhar' },
      { en: 'to dance', pt: 'dançar' },
      { en: 'to play an instrument', pt: 'tocar um instrumento' },
      { en: 'to paint', pt: 'pintar' },
      { en: 'to draw', pt: 'desenhar' },
      { en: 'to fix a computer', pt: 'consertar um computador' },
      { en: 'to ride a bike', pt: 'andar de bicicleta' },
      { en: 'to read', pt: 'ler' },
      { en: 'to write', pt: 'escrever' },
    ],
    phrases: [
      { en: 'I know how to cook.', pt: 'Eu sei cozinhar.' },
      { en: 'I don’t know how to dance.', pt: 'Eu não sei dançar.' },
      { en: 'Do you know how to paint?', pt: 'Você sabe pintar?' },
      { en: 'I learn how to fix a computer.', pt: 'Eu aprendo a consertar um computador.' },
      { en: 'I don’t learn how to fly.', pt: 'Eu não aprendo a voar.' },
      { en: 'Do you learn how to play an instrument?', pt: 'Você aprende a tocar um instrumento?' },
      { en: 'What do you know how to do?', pt: 'O que você sabe fazer?' },
      { en: 'She knows how to write well.', pt: 'Ela sabe escrever bem.' },
    ],
    grammarNotes: [
      'Present Simple: Use "Know how to" para habilidades.',
      'Perguntas com DO/DOES.',
    ]
  },
  {
    id: '17',
    title: 'Lesson 17',
    subTitle: 'Travel / Go',
    vocabulary: [
      { en: 'car', pt: 'carro' },
      { en: 'bike', pt: 'bicicleta' },
      { en: 'bus', pt: 'ônibus' },
      { en: 'plane', pt: 'avião' },
      { en: 'truck', pt: 'caminhão' },
      { en: 'train', pt: 'trem' },
      { en: 'helicopter', pt: 'helicóptero' },
      { en: 'subway', pt: 'metrô' },
      { en: 'motorcycle', pt: 'moto' },
      { en: 'ship', pt: 'navio' },
      { en: 'boat', pt: 'barco' },
      { en: 'on foot', pt: 'a pé' },
      { en: 'school', pt: 'escola' },
      { en: 'library', pt: 'biblioteca' },
      { en: 'work', pt: 'trabalho' },
      { en: 'restaurant', pt: 'restaurante' },
      { en: 'abroad', pt: 'no exterior' },
    ],
    phrases: [
      { en: 'I am going to travel by car.', pt: 'Eu vou viajar de carro.' },
      { en: 'She is not going to go by bus.', pt: 'Ela não vai de ônibus.' },
      { en: 'Are you going to go on foot?', pt: 'Você vai a pé?' },
      { en: 'Where are you going to go?', pt: 'Onde você vai?' },
      { en: 'We are going to the library.', pt: 'Nós vamos para a biblioteca.' },
      { en: 'He is going to travel abroad.', pt: 'Ele vai viajar para o exterior.' },
      { en: 'They are going to go by train.', pt: 'Eles vão de trem.' },
    ],
    grammarNotes: [
      'Going to: Futuro planejado.',
      'Preposições: BY car/bus/plane, mas ON foot.',
    ]
  },
  {
    id: '18',
    title: 'Lesson 18',
    subTitle: 'Try / Begin',
    vocabulary: [
      { en: 'T-shirt', pt: 'camiseta' },
      { en: 'coat', pt: 'casaco' },
      { en: 'shoes', pt: 'sapatos' },
      { en: 'again', pt: 'de novo' },
      { en: 'your best', pt: 'seu melhor' },
      { en: 'the show', pt: 'o show' },
      { en: 'to rain', pt: 'chover' },
      { en: 'the project', pt: 'o projeto' },
      { en: 'my day', pt: 'meu dia' },
    ],
    phrases: [
      { en: 'I am going to try on this T-shirt.', pt: 'Eu vou provar esta camiseta.' },
      { en: 'She is going to begin the project.', pt: 'Ela vai começar o projeto.' },
      { en: 'It is going to rain again.', pt: 'Vai chover de novo.' },
      { en: 'Are you going to try your best?', pt: 'Você vai tentar o seu melhor?' },
      { en: 'When is the show going to begin?', pt: 'Quando o show vai começar?' },
      { en: 'He is not going to try on the shoes.', pt: 'Ele não vai experimentar os sapatos.' },
    ],
    grammarNotes: [
      'Try on: Usado para roupas (experimentar/provar).',
      'Begin: Começar.',
      'Perguntas com WHEN (Quando).',
    ]
  },
  {
    id: '19',
    title: 'Lesson 19',
    subTitle: 'Modal Should',
    vocabulary: [
      { en: 'to say', pt: 'dizer' },
      { en: 'bad words', pt: 'palavras ruins' },
      { en: 'swear words', pt: 'palavrões' },
      { en: 'invite', pt: 'convidar' },
      { en: 'think', pt: 'pensar' },
      { en: 'come', pt: 'vir' },
      { en: 'hurry', pt: 'apressar' },
      { en: 'give up', pt: 'desistir' },
      { en: 'leave', pt: 'sair' },
      { en: 'watch out', pt: 'cuidado' },
      { en: 'have studied', pt: 'ter estudado' },
      { en: 'have listened', pt: 'ter escutado' },
      { en: 'hesitate', pt: 'hesitar' },
    ],
    phrases: [
      { en: 'You should say sorry.', pt: 'Você deveria pedir desculpas (dizer desculpa).' },
      { en: 'You should not say bad words.', pt: 'Você não deveria dizer palavras ruins.' },
      { en: 'Should I invite him?', pt: 'Eu deveria convidá-lo?' },
      { en: 'What should I do?', pt: 'O que eu deveria fazer?' },
      { en: 'We should not give up.', pt: 'Nós não deveríamos desistir.' },
      { en: 'They should hurry.', pt: 'Eles deveriam se apressar.' },
      { en: 'Why should I leave?', pt: 'Por que eu deveria sair?' },
    ],
    grammarNotes: [
      'Should: Usado para conselhos e recomendações.',
      'Não muda com he/she/it.',
    ]
  },
  {
    id: '20',
    title: 'Lesson 20',
    subTitle: 'Would Like',
    vocabulary: [
      { en: 'to see', pt: 'ver' },
      { en: 'to order food', pt: 'pedir comida' },
      { en: 'to understand', pt: 'entender' },
      { en: 'to live', pt: 'morar' },
      { en: 'to stay', pt: 'ficar' },
    ],
    phrases: [
      { en: 'I would like to see the menu.', pt: 'Eu gostaria de ver o cardápio.' },
      { en: 'I would like to order now.', pt: 'Eu gostaria de pedir agora.' },
      { en: 'I would like to say something.', pt: 'Eu gostaria de dizer algo.' },
      { en: 'I would like to understand it.', pt: 'Eu gostaria de entender isso.' },
      { en: 'I would like to live abroad.', pt: 'Eu gostaria de morar no exterior.' },
      { en: 'I would like to stay for dinner.', pt: 'Eu gostaria de ficar para o jantar.' },
      { en: 'Would you like to come?', pt: 'Você gostaria de vir?' },
      { en: 'She would not like to stay.', pt: 'Ela não gostaria de ficar.' },
    ],
    grammarNotes: [
      'Would like: Forma polida de "want" (querer).',
      'Contração: I\'d like.',
    ]
  },
];

export const exercises: ExerciseItem[] = [
  // --- Lesson 16 Exercises ---
  {
    id: 'l16-ord-1',
    type: ExerciseType.ORDER,
    question: 'know / how / cook / I / to',
    answer: 'I know how to cook',
    hint: 'Eu sei cozinhar'
  },
  {
    id: 'l16-ord-2',
    type: ExerciseType.ORDER,
    question: 'how / She / well / to / knows / write',
    answer: 'She knows how to write well',
    hint: 'Ela sabe escrever bem'
  },
  {
    id: 'l16-ord-3',
    type: ExerciseType.ORDER,
    question: 'instrument / to / learn / play / how / an / Do / you',
    answer: 'Do you learn how to play an instrument?',
    hint: 'Você aprende a tocar um instrumento?'
  },
  {
    id: 'l16-com-1',
    type: ExerciseType.COMPLETE,
    question: 'I don’t ___ how to dance.',
    answer: 'know',
    hint: 'Eu não (sei) dançar.'
  },
  {
    id: 'l16-com-2',
    type: ExerciseType.COMPLETE,
    question: 'I ___ how to fix a computer.',
    answer: 'learn',
    hint: 'Eu (aprendo) a consertar um computador.'
  },
  {
    id: 'l16-com-3',
    type: ExerciseType.COMPLETE,
    question: 'What do you know ___ to do?',
    answer: 'how',
    hint: 'O que você sabe fazer?'
  },

  // --- Lesson 17 Exercises ---
  {
    id: 'l17-ord-1',
    type: ExerciseType.ORDER,
    question: 'travel / I / going / car / am / to / by',
    answer: 'I am going to travel by car',
    hint: 'Eu vou viajar de carro'
  },
  {
    id: 'l17-ord-2',
    type: ExerciseType.ORDER,
    question: 'foot / go / you / to / on / Are / going',
    answer: 'Are you going to go on foot?',
    hint: 'Você vai a pé?'
  },
  {
    id: 'l17-ord-3',
    type: ExerciseType.ORDER,
    question: 'library / We / going / are / the / to',
    answer: 'We are going to the library',
    hint: 'Nós vamos para a biblioteca'
  },
  {
    id: 'l17-com-1',
    type: ExerciseType.COMPLETE,
    question: 'She is not going to go ___ bus.',
    answer: 'by',
    hint: 'Ela não vai (de) ônibus.'
  },
  {
    id: 'l17-com-2',
    type: ExerciseType.COMPLETE,
    question: 'He is going to ___ abroad.',
    answer: 'travel',
    hint: 'Ele vai (viajar) para o exterior.'
  },
  {
    id: 'l17-com-3',
    type: ExerciseType.COMPLETE,
    question: 'They are going to go by ___.',
    answer: 'train',
    hint: 'Eles vão de (trem).'
  },

  // --- Lesson 18 Exercises ---
  {
    id: 'l18-ord-1',
    type: ExerciseType.ORDER,
    question: 'T-shirt / going / try / to / this / on / am / I',
    answer: 'I am going to try on this T-shirt',
    hint: 'Eu vou provar esta camiseta'
  },
  {
    id: 'l18-ord-2',
    type: ExerciseType.ORDER,
    question: 'rain / is / going / again / to / It',
    answer: 'It is going to rain again',
    hint: 'Vai chover de novo'
  },
  {
    id: 'l18-ord-3',
    type: ExerciseType.ORDER,
    question: 'show / begin / to / going / is / When / the',
    answer: 'When is the show going to begin?',
    hint: 'Quando o show vai começar?'
  },
  {
    id: 'l18-com-1',
    type: ExerciseType.COMPLETE,
    question: 'She is going to ___ the project.',
    answer: 'begin',
    hint: 'Ela vai (começar) o projeto.'
  },
  {
    id: 'l18-com-2',
    type: ExerciseType.COMPLETE,
    question: 'Are you going to ___ your best?',
    answer: 'try',
    hint: 'Você vai (tentar) o seu melhor?'
  },
  {
    id: 'l18-com-3',
    type: ExerciseType.COMPLETE,
    question: 'He is not going to try ___ the shoes.',
    answer: 'on',
    hint: 'Ele não vai experimentar os sapatos.'
  },

  // --- Lesson 19 Exercises ---
  {
    id: 'l19-ord-1',
    type: ExerciseType.ORDER,
    question: 'say / should / sorry / You',
    answer: 'You should say sorry',
    hint: 'Você deveria pedir desculpas'
  },
  {
    id: 'l19-ord-2',
    type: ExerciseType.ORDER,
    question: 'should / not / give / We / up',
    answer: 'We should not give up',
    hint: 'Nós não deveríamos desistir'
  },
  {
    id: 'l19-ord-3',
    type: ExerciseType.ORDER,
    question: 'I / should / Why / leave',
    answer: 'Why should I leave?',
    hint: 'Por que eu deveria sair?'
  },
  {
    id: 'l19-com-1',
    type: ExerciseType.COMPLETE,
    question: 'You should not ___ bad words.',
    answer: 'say',
    hint: 'Você não deveria (dizer) palavras ruins.'
  },
  {
    id: 'l19-com-2',
    type: ExerciseType.COMPLETE,
    question: '___ I invite him?',
    answer: 'Should',
    hint: '(Devo) convidá-lo?'
  },
  {
    id: 'l19-com-3',
    type: ExerciseType.COMPLETE,
    question: 'They should ___.',
    answer: 'hurry',
    hint: 'Eles deveriam se (apressar).'
  },

  // --- Lesson 20 Exercises ---
  {
    id: 'l20-ord-1',
    type: ExerciseType.ORDER,
    question: 'menu / see / would / to / like / I / the',
    answer: 'I would like to see the menu',
    hint: 'Eu gostaria de ver o cardápio'
  },
  {
    id: 'l20-ord-2',
    type: ExerciseType.ORDER,
    question: 'to / like / order / I / now / would',
    answer: 'I would like to order now',
    hint: 'Eu gostaria de pedir agora'
  },
  {
    id: 'l20-ord-3',
    type: ExerciseType.ORDER,
    question: 'like / stay / not / to / would / She',
    answer: 'She would not like to stay',
    hint: 'Ela não gostaria de ficar'
  },
  {
    id: 'l20-com-1',
    type: ExerciseType.COMPLETE,
    question: 'I would like to ___ something.',
    answer: 'say',
    hint: 'Eu gostaria de (dizer) algo.'
  },
  {
    id: 'l20-com-2',
    type: ExerciseType.COMPLETE,
    question: 'I would like to ___ abroad.',
    answer: 'live',
    hint: 'Eu gostaria de (morar) no exterior.'
  },
  {
    id: 'l20-com-3',
    type: ExerciseType.COMPLETE,
    question: 'Would you ___ to come?',
    answer: 'like',
    hint: 'Você (gostaria) de vir?'
  },
];
