import { useState } from 'react';

const PETALS = Array.from({ length: 14 }, (_, index) => ({
  id: index,
  left: `${(index * 7.3) % 100}%`,
  duration: `${9 + (index % 5) * 2.2}s`,
  delay: `${(index % 7) * 0.9}s`,
}));

export default function App() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => setIsOpen(false);

  return (
    <main className="page">
      <div className="petals" aria-hidden="true">
        {PETALS.map((petal) => (
          <span
            key={petal.id}
            className="petal"
            style={{
              left: petal.left,
              animationDuration: petal.duration,
              animationDelay: petal.delay,
            }}
          />
        ))}
      </div>

      <section className="stage">
        {!isOpen ? (
          <div className="envelope-card">
            <div className="ornament" aria-hidden="true">
              <span className="ornament-line" />
              <span className="ornament-icon">✿</span>
              <span className="ornament-line" />
            </div>
            <p className="envelope-kicker">Личное послание</p>
            <h1 className="envelope-title">Для Мадины</h1>
            <p className="envelope-subtitle">
              Внутри — несколько искренних слов и строки, которые родились
              благодаря тебе.
            </p>
            <button
              type="button"
              className="wax-seal-btn"
              onClick={handleOpen}
            >
              <span className="seal-heart" aria-hidden="true">
                ❤
              </span>
              <span>Открыть письмо</span>
            </button>
            <p className="envelope-hint">Нажми на печать, чтобы прочитать ✨</p>
          </div>
        ) : (
          <article className="letter-paper">
            <div className="corner-flourish top-left" aria-hidden="true">
              ❦
            </div>
            <div className="corner-flourish top-right" aria-hidden="true">
              ❦
            </div>

            <header className="letter-header">
              <p className="letter-date">С любовью и нежностью</p>
              <h1 className="letter-heading">Дорогая Мадина,</h1>
              <div className="ornament ornament-compact" aria-hidden="true">
                <span className="ornament-line" />
                <span className="ornament-icon">❤</span>
                <span className="ornament-line" />
              </div>
            </header>

            <div className="letter-body">
              <p className="opening-paragraph">
                Иногда в жизни появляется человек, после встречи с которым
                всё вокруг будто становится на свои места — дни приобретают
                особенный смысл, а внутри появляется тихое, спокойное тепло.
                Для меня этим человеком стала ты.
              </p>

              <p className="highlight-line">
                Я начал писать стихи после встречи с тобой — просто потому,
                что обычных слов перестало хватать, чтобы передать всё, что я
                чувствую, когда думаю о тебе.
              </p>

              <p>
                Рядом с тобой удивительно легко. С тобой хочется делиться
                даже самыми обычными мелочами: тем, как прошёл день, о чём
                думалось по дороге, что рассмешило или заставило задуматься.
                Мне нравится, как ты смотришь на мир, как искренне радуешься
                простым вещам и как от одной твоей улыбки сразу становится
                спокойнее на душе.
              </p>

              <p>
                Твой смех, твой голос и твоя доброта согревают даже в самые
                усталые и пасмурные вечера. Рядом с тобой даже тишина не
                кажется пустой — в ней так уютно, как бывает только там, где
                тебя по-настоящему любят и ждут.
              </p>

              <p>
                Ты вдохновляешь меня быть лучше, внимательнее и смелее, но
                при этом рядом с тобой мне не нужно притворяться кем-то
                другим. Спасибо тебе за твою нежность, за тепло, которое ты
                даришь, и за то, что ты просто есть в моей жизни.
              </p>

              <p>
                Я очень хочу беречь тебя, поддерживать в любой момент,
                радоваться твоим успехам и быть рядом не только в праздники,
                но и в самые обычные дни. Я люблю тебя всем сердцем, Мадина.
              </p>

              <p className="cute-ps">
                P.S. Даже если весь мир вокруг затихнет, я всё равно буду
                ловить себя на мысли о тебе и тихонько улыбаться ✿
              </p>
            </div>

            <footer className="letter-signature">
              <span className="signature-text">
                Душой всегда с тобой <span className="floating-heart">❤</span>
              </span>
            </footer>

            <div className="actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={handleClose}
              >
                Сложить обратно в конверт
              </button>
            </div>
          </article>
        )}
      </section>
    </main>
  );
}
