import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import translations from '../data/translations';

// Quiz questions structure — answers reference scoring keys
function buildQuestions(t) {
  return [
    {
      key: 'q1',
      text: t('quiz.q1'),
      answers: [
        { label: t('quiz.q1.a'), scores: { originId0: 3, originId1: 0, originId2: 0 } },
        { label: t('quiz.q1.b'), scores: { originId0: 0, originId1: 3, originId2: 1 } },
        { label: t('quiz.q1.c'), scores: { originId0: 0, originId1: 1, originId2: 3 } },
      ],
    },
    {
      key: 'q2',
      text: t('quiz.q2'),
      answers: [
        { label: t('quiz.q2.a'), scores: { roastLight: 3, roastMediumLight: 1, roastMedium: 0 } },
        { label: t('quiz.q2.b'), scores: { roastLight: 1, roastMediumLight: 3, roastMedium: 2 } },
        { label: t('quiz.q2.c'), scores: { roastLight: 0, roastMediumLight: 1, roastMedium: 3 } },
      ],
    },
    {
      key: 'q3',
      text: t('quiz.q3'),
      answers: [
        { label: t('quiz.q3.a'), scores: { roastLight: 2, roastMediumLight: 1 } },
        { label: t('quiz.q3.b'), scores: { roastMediumLight: 1, roastMedium: 2 } },
        { label: t('quiz.q3.c'), scores: { roastMedium: 2, originId1: 1, originId2: 1 } },
        { label: t('quiz.q3.d'), scores: {} },
      ],
    },
    {
      key: 'q4',
      text: t('quiz.q4'),
      answers: [
        { label: t('quiz.q4.a'), scores: { roastLight: 3 } },
        { label: t('quiz.q4.b'), scores: { roastMediumLight: 2, roastMedium: 3 } },
        { label: t('quiz.q4.c'), scores: {} },
      ],
    },
  ];
}

// Map product roast string to scoring key
function roastKey(roast) {
  const r = (roast || '').toLowerCase();
  if (r.includes('medium-light') || r.includes('中浅') || r.includes('средне-светл')) return 'roastMediumLight';
  if (r.includes('medium') || r.includes('中烘') || r.includes('средн')) return 'roastMedium';
  return 'roastLight';
}

// Score all products based on chosen answers
function scoreProducts(products, answers, questions) {
  return products.map((product, index) => {
    let score = 0;
    const productOriginKey = `originId${product.originId}`;
    const productRoastKey = roastKey(product.roast);

    answers.forEach((answerIndex, qIndex) => {
      if (answerIndex === null) return;
      const answer = questions[qIndex]?.answers[answerIndex];
      if (!answer) return;
      score += answer.scores[productOriginKey] || 0;
      score += answer.scores[productRoastKey] || 0;
    });

    return { index, product, score };
  });
}

export default function QuizPage() {
  const { lang, t } = useLanguage();
  const { addToCart, showToast } = useCart();
  const products = translations[lang].products;

  useDocumentTitle(t('quiz.title'));

  const questions = buildQuestions(t);
  const [step, setStep] = useState('intro'); // 'intro' | 0..3 | 'result'
  const [answers, setAnswers] = useState([null, null, null, null]);

  const currentQ = typeof step === 'number' ? step : null;

  const handleAnswer = (answerIndex) => {
    const next = [...answers];
    next[currentQ] = answerIndex;
    setAnswers(next);
    if (currentQ < questions.length - 1) {
      setStep(currentQ + 1);
    } else {
      setStep('result');
    }
  };

  const handleBack = () => {
    if (currentQ === 0) setStep('intro');
    else setStep(currentQ - 1);
  };

  const handleReset = () => {
    setAnswers([null, null, null, null]);
    setStep('intro');
  };

  // Compute top recommendations
  const scored = step === 'result'
    ? scoreProducts(products, answers, questions)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
    : [];

  return (
    <main className="pt-32 pb-24">
      <div className="max-w-2xl mx-auto px-6">

        {/* Intro */}
        {step === 'intro' && (
          <div className="text-center">
            <p className="handwritten text-baked mb-3">{t('quiz.subtitle')}</p>
            <h1 className="font-display text-4xl sm:text-5xl text-soil mb-6">{t('quiz.title')}</h1>
            <p className="text-muted leading-relaxed mb-12 max-w-md mx-auto">{t('quiz.desc')}</p>
            <button
              onClick={() => setStep(0)}
              className="btn-subtle px-10 py-4 border border-soil text-soil font-display tracking-wide text-lg hover:bg-soil hover:text-paper transition-colors"
            >
              {t('quiz.start')}
            </button>
          </div>
        )}

        {/* Question */}
        {typeof step === 'number' && (
          <div>
            {/* Progress bar */}
            <div className="flex gap-1 mb-10">
              {questions.map((_, i) => (
                <div
                  key={i}
                  className={`h-0.5 flex-1 transition-colors ${i <= step ? 'bg-baked' : 'bg-border/50'}`}
                />
              ))}
            </div>

            <p className="handwritten text-baked mb-3">
              {step + 1} / {questions.length}
            </p>
            <h2 className="font-display text-3xl text-soil mb-10">
              {questions[step].text}
            </h2>

            <div className="space-y-3">
              {questions[step].answers.map((answer, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  className={`w-full text-left px-6 py-4 border transition-colors font-body text-sm ${
                    answers[step] === i
                      ? 'border-baked bg-baked/5 text-soil'
                      : 'border-border/40 text-muted hover:border-muted hover:text-soil'
                  }`}
                >
                  {answer.label}
                </button>
              ))}
            </div>

            <button
              onClick={handleBack}
              className="mt-8 text-sm text-muted hover:text-soil transition-colors flex items-center gap-2"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              {t('quiz.prev')}
            </button>
          </div>
        )}

        {/* Result */}
        {step === 'result' && (
          <div>
            <p className="handwritten text-baked mb-3">{t('quiz.result.title')}</p>
            <h2 className="font-display text-3xl text-soil mb-3">{t('quiz.result.desc')}</h2>

            <div className="mt-10 space-y-4">
              {scored.map(({ index, product }, rank) => (
                <div
                  key={index}
                  className={`border p-6 flex items-center justify-between gap-4 ${
                    rank === 0 ? 'border-baked bg-baked/5' : 'border-border/30 bg-cream/30'
                  }`}
                >
                  <div>
                    {rank === 0 && (
                      <span className="text-xs text-baked uppercase tracking-widest mb-1 block">★ Top Pick</span>
                    )}
                    <h3 className="font-display text-xl text-soil">{product.name}</h3>
                    <p className="text-xs text-muted mt-1">{product.origin} · {product.roast} · {product.weight}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className="font-display text-baked text-xl">¥{product.price}</span>
                    <button
                      onClick={() => {
                        addToCart(index);
                        showToast(`${product.name} ${t('cart.added')}`);
                      }}
                      className="text-xs text-soil border border-soil px-4 py-1.5 hover:bg-soil hover:text-paper transition-colors"
                    >
                      {t('ui.addToCart')}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <button
                onClick={handleReset}
                className="text-sm text-muted hover:text-soil transition-colors flex items-center gap-2"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M1 4v6h6M23 20v-6h-6"/>
                  <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"/>
                </svg>
                {t('quiz.result.reset')}
              </button>
              <Link
                to="/shop"
                className="text-sm text-soil hover:text-baked transition-colors flex items-center gap-1"
              >
                {t('quiz.result.shop')} →
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
