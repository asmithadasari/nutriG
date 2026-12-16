/**
 * nutriG — Bloating-Friendly Eating Educational Guide Data
 *
 * SCHEMA:
 * BLOATING_GUIDE: {
 *   medicalDisclaimer: string,
 *   possibleCauses: Array<{ title: string, detail: string }>,
 *   eatingHabits: Array<{ title: string, detail: string }>,
 *   fibreGuidance: { headline: string, points: string[] },
 *   dalPrepTips: Array<{ step: string, why: string }>,
 *   hydrationAndMovement: string[],
 *   toleranceSpectrum: {
 *     note: string,
 *     oftenEasier: Array<{ item: string, why: string }>,
 *     mayNeedAttention: Array<{ item: string, tip: string }>
 *   }
 * }
 */

export const BLOATING_GUIDE = {
  medicalDisclaimer:
    'Important medical note: Occasional mild fullness or gas after eating is very normal. However, persistent or daily bloating, severe abdominal pain, blood in stool, unexplained weight loss, fever, persistent nausea/vomiting, or symptoms waking you at night are red flags that need medical evaluation. This guide is educational only and is not a diagnosis.',

  possibleCauses: [
    {
      title: 'Swallowed air & rushed meals',
      detail: 'Eating quickly between lectures, talking while chewing, drinking through straws, or sipping lots of fizzy drinks introduces extra air into the stomach.'
    },
    {
      title: 'Large meal volume all at once',
      detail: 'Skipping lunch and then eating a huge dinner stretches the stomach quickly and slows gastric emptying, making even healthy food feel heavy.'
    },
    {
      title: 'Fermentable fibres & unsoaked pulses',
      detail: 'Legumes contain oligosaccharides (like raffinose) that gut bacteria ferment — helpful for gut health, yet uncomfortable if eaten in large amounts without soaking or chewing well.'
    },
    {
      title: 'Dairy lactose sensitivity',
      detail: 'Many Indian adults digest curd/dahi, paneer, and hard cheese comfortably (lower lactose), while large glasses of plain milk can feel gassy if lactase levels are lower.'
    },
    {
      title: 'Stress, irregular sleep & sitting all day',
      detail: 'Exam stress directly alters gut motility via the gut–brain axis, and long hours sitting at a desk can slow gas transit.'
    }
  ],

  eatingHabits: [
    {
      title: 'Slow down the first 5 bites',
      detail: 'Chewing thoroughly breaks down starches and pulses mechanically so your gut bacteria have less heavy lifting later.'
    },
    {
      title: 'Prefer comfortable, regular meal sizes',
      detail: 'If a giant plate triggers afternoon bloating, split it into a balanced regular meal plus a mid-afternoon snack (like fruit + roasted chana or curd).'
    },
    {
      title: 'Notice temperature & carbonation',
      detail: 'Warm, freshly cooked meals often sit gentler than ice-cold carbonated sodas or leftover fried snacks.'
    }
  ],

  fibreGuidance: {
    headline: 'Why a sudden fibre jump causes discomfort — and why steady fibre helps',
    points: [
      'If you suddenly go from low-fibre canteen meals to huge bowls of raw sprouts, oats, and rajma in one day, your gut microbes produce extra gas as they adjust.',
      'Consistent, gradual fibre (adding one serving every few days, plus water) trains your microbiome over 2–3 weeks, leading to smoother bowel movements and less trapped gas.',
      'Cooked vegetables and split yellow moong dal are gentler starting points than large raw salads when your stomach feels sensitive.'
    ]
  },

  dalPrepTips: [
    {
      step: 'Soak dals & beans well (2–8 hours)',
      why: 'Soaking leaches water-soluble gas-forming oligosaccharides out of whole beans like rajma, chole, and kala chana.'
    },
    {
      step: 'Discard the soaking water & rinse',
      why: 'Cooking in fresh water rather than the soaking liquid noticeably reduces gas-producing compounds.'
    },
    {
      step: 'Pressure cook until completely soft',
      why: 'Beans should mash easily between your fingers; slightly undercooked rajma or chana is a classic bloating trigger.'
    },
    {
      step: 'Start with split moong or masoor dal, or sprout whole moong',
      why: 'Split yellow moong dal is one of the easiest Indian dals to digest. Lightly steaming sprouts instead of eating them raw also helps.'
    },
    {
      step: 'Use traditional digestive tadka spices',
      why: 'A gentle tempering of hing (asafoetida), jeera (cumin), ajwain (carom seeds), and grated ginger (adrak) supports comfortable digestion.'
    }
  ],

  hydrationAndMovement: [
    'Sip water steadily across the day; pair higher-fibre meals with normal hydration so fibre stays soft.',
    'A calm 10–15 minute walk after lunch or dinner is one of the simplest, evidence-backed ways to ease trapped gas and sluggishness.',
    'Gentle stretching or avoiding lying flat immediately after a heavy dinner (wait 2–3 hours when possible) reduces reflux and fullness.'
  ],

  toleranceSpectrum: {
    note: 'Tolerance differs person to person — there are no "bad foods", and this is not a restrictive diet. Use these observations simply to experiment gently and notice what suits your own body.',
    oftenEasier: [
      { item: 'Yellow moong dal & masoor dal (well cooked)', why: 'Split, dehusked lentils with softer fibres.' },
      { item: 'Plain curd / dahi, buttermilk (chaas), paneer, tofu', why: 'Fermentation lowers lactose in dahi; paneer & tofu are low-lactose.' },
      { item: 'Steamed rice, poha, oats, well-cooked khichdi', why: 'Soft, easily broken-down starches.' },
      { item: 'Cooked lauki, carrots, bhindi, spinach, ripe banana, papaya', why: 'Gentler cooked veggies and low-irritant fruits.' },
      { item: 'Eggs, grilled chicken, steamed/pan-seared fish', why: 'Zero fermentable carbs; gentle protein sources when cooked lightly.' }
    ],
    mayNeedAttention: [
      { item: 'Whole beans (rajma, chole, kala chana) cooked quickly', tip: 'May feel lighter when soaked 8+ hours, rinsed, and pressure-cooked thoroughly in smaller portions.' },
      { item: 'Large bowls of raw crucifers or raw sprouts (cabbage, raw broccoli, raw onion)', tip: 'Lightly steaming or sautéing makes them much easier to digest.' },
      { item: 'Very spicy, oily, or deep-fried canteen snacks late at night', tip: 'Fat slows stomach emptying; try earlier timings or lighter cooking.' },
      { item: 'Large glasses of plain milk or sugar-free chewing gums/protein bars (polyols)', tip: 'Swap for curd/lactose-free/soy milk or whole-food snacks if you notice sensitivity.' },
      { item: 'Fizzy drinks or drinking tea/coffee on an empty stomach', tip: 'Try plain warm water or jeera water first.' }
    ]
  }
};
