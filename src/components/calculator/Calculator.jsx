import "./calculator.css";
import { useMemo, useState } from "react";

const GOLD_PRICES = {
  375: { 1: 2300, 2: 1575, 3: 1585 },
  500: { 1: 3080, 2: 2010, 3: 1910 },
  583: { 1: 3580, 2: 2830, 3: 2475 },
  585: { 1: 3600, 2: 3050, 3: 2535 },
  750: { 1: 4615, 2: 3425, 3: 2820 },
  900: { 1: 5535, 2: 3825, 3: 2930 },
  916: { 1: 5655, 2: 3850, 3: 3265 },
  958: { 1: 5895, 2: 4010, 3: 3350 },
  999: { 1: 6145, 2: 5800, 3: 5400 }
};

const SILVER_PRICES = {
  875: { 1: 35, 2: 25, 3: 15 },
  925: { 1: 48, 2: 35, 3: 24 }
};

const formatCurrency = (value, options = {}) =>
  Number(value).toLocaleString("uk-UA", {
    maximumFractionDigits: 0,
    ...options
  });

export default function AdvancedCalculator() {
  const [pledgeType, setPledgeType] = useState("gold");
  const [weight, setWeight] = useState(0);
  const [sample, setSample] = useState("");
  const [category, setCategory] = useState(1);
  const [days, setDays] = useState(15);
  const [carat, setCarat] = useState(0.5);
  const [clarity, setClarity] = useState("VS1");
  const [color, setColor] = useState("G");

  const samples =
    pledgeType === "silver"
      ? Object.keys(SILVER_PRICES)
      : Object.keys(GOLD_PRICES);

  const pricePerGram =
    pledgeType === "gold"
      ? GOLD_PRICES[sample]?.[category] || 0
      : pledgeType === "silver"
      ? SILVER_PRICES[sample]?.[category] || 0
      : 0;

  const creditAmount =
    pledgeType === "tech"
      ? 0
      : Math.round(weight * pricePerGram);

  const dailyRate =
    creditAmount <= 2000
      ? 0.0105
      : creditAmount <= 5000
      ? 0.01
      : creditAmount <= 10000
      ? 0.0086
      : creditAmount <= 20000
      ? 0.006
      : 0.005;

  const fee = Math.round(creditAmount * dailyRate * days);
  const totalReturn = creditAmount + fee;
  const diamondAmount = useMemo(() => {
    const basePrice = 22000;
    const clarityCoef = {
      IF: 1.3,
      VVS1: 1.2,
      VS1: 1.1,
      SI1: 0.9
    };
    const colorCoef = {
      D: 1.3,
      F: 1.2,
      G: 1.1,
      H: 1
    };

    return Math.round(
      carat *
        basePrice *
        clarityCoef[clarity] *
        colorCoef[color] *
        0.65
    );
  }, [carat, clarity, color]);

  const isMetal =
    pledgeType === "gold" ||
    pledgeType === "silver";

  return (
    <section id="calculator" className="section calc-section">
      <div className="container">
        <div className="calc-header fade-in">
          <span className="calc-label">Онлайн оцінка</span>

          <h2 className="calc-title">
            Калькулятор
          </h2>

          <p className="calc-lead">
            Оберіть потрібний розрахунок, введіть дані та отримайте попередній результат.
            Остаточні умови підтверджує спеціаліст.
          </p>
        </div>

        <div className="calc-board">
          <CreditPanel
            pledgeType={pledgeType}
            setPledgeType={(value) => {
              setPledgeType(value);
              setSample("");
            }}
            isMetal={isMetal}
            samples={samples}
            sample={sample}
            setSample={setSample}
            category={category}
            setCategory={setCategory}
            weight={weight}
            setWeight={setWeight}
            days={days}
            setDays={setDays}
            creditAmount={creditAmount}
            fee={fee}
            totalReturn={totalReturn}
          />

          <DiamondPanel
            carat={carat}
            setCarat={setCarat}
            clarity={clarity}
            setClarity={setClarity}
            color={color}
            setColor={setColor}
            diamondAmount={diamondAmount}
          />

          <AutoPanel />
        </div>
      </div>
    </section>
  );
}

function CreditPanel({
  pledgeType,
  setPledgeType,
  isMetal,
  samples,
  sample,
  setSample,
  category,
  setCategory,
  weight,
  setWeight,
  days,
  setDays,
  creditAmount,
  fee,
  totalReturn
}) {
  return (
    <article className="calc-panel">
      <h3 className="calc-panel-title">Кредит під заставу</h3>

      <div className="calc-segmented">
        <button
          type="button"
          className={pledgeType === "gold" ? "active" : ""}
          onClick={() => setPledgeType("gold")}
        >
          Під золото
        </button>
        <button
          type="button"
          className={pledgeType === "silver" ? "active" : ""}
          onClick={() => setPledgeType("silver")}
        >
          Під срібло
        </button>
        <button
          type="button"
          className={pledgeType === "tech" ? "active" : ""}
          onClick={() => setPledgeType("tech")}
        >
          Під техніку
        </button>
      </div>

      {isMetal ? (
        <>
          <FieldRow label="Вага виробу">
            <div className="calc-input-unit">
              <input
                type="number"
                min="0"
                step="0.1"
                value={weight}
                onChange={(event) =>
                  setWeight(Number(event.target.value))
                }
              />
              <span>гр</span>
            </div>
          </FieldRow>

          <FieldRow label="Проба металу">
            <select
              value={sample}
              onChange={(event) =>
                setSample(
                  event.target.value
                    ? Number(event.target.value)
                    : ""
                )
              }
            >
              <option value="">Оберіть пробу</option>

              {samples.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </FieldRow>

          <FieldRow label="Категорія">
            <select
              value={category}
              onChange={(event) =>
                setCategory(Number(event.target.value))
              }
            >
              <option value={1}>1 категорія</option>
              <option value={2}>2 категорія</option>
              <option value={3}>3 категорія</option>
            </select>
          </FieldRow>

          <SliderRow
            label="Термін кредитування"
            value={days}
            setValue={setDays}
            min={1}
            max={30}
            suffix="дн"
            minLabel="1 дн"
            maxLabel="30 дн"
          />

          <div className="calc-mini-result">
            <span>Попередня сума</span>
            <strong>{formatCurrency(creditAmount)} грн</strong>
          </div>

          <button
            type="button"
            className="calc-main-btn"
            disabled={!creditAmount}
          >
            Розрахувати кредит
          </button>

          <a
            href="https://t.me/+380636121217"
            target="_blank"
            rel="noopener noreferrer"
            className={`calc-secondary-btn ${
              !creditAmount ? "disabled" : ""
            }`}
          >
            Оформити заявку
          </a>

          <p className="calc-note">
            Попередня оцінка. Орієнтовна плата: {formatCurrency(fee)} грн.
            До повернення: {formatCurrency(totalReturn)} грн.
          </p>
        </>
      ) : (
        <div className="calc-personal">
          <p>
            Для техніки сума залежить від моделі, стану, комплектації та попиту.
            Надішліть фото для попередньої консультації.
          </p>

          <a
            href="https://t.me/+380636121217"
            target="_blank"
            rel="noopener noreferrer"
            className="calc-main-btn"
          >
            Надіслати фото
          </a>
        </div>
      )}
    </article>
  );
}

function DiamondPanel({
  carat,
  setCarat,
  clarity,
  setClarity,
  color,
  setColor,
  diamondAmount
}) {
  return (
    <article className="calc-panel diamond-panel">
      <h3 className="calc-panel-title">Оцінка діамантів</h3>

      <FieldRow label="Вага діаманту">
        <div className="calc-input-unit">
          <input
            type="number"
            min="0.1"
            step="0.1"
            value={carat}
            onChange={(event) =>
              setCarat(Number(event.target.value))
            }
          />
          <span>ct</span>
        </div>
      </FieldRow>

      <FieldRow label="Чистота">
        <select
          value={clarity}
          onChange={(event) =>
            setClarity(event.target.value)
          }
        >
          <option value="IF">IF</option>
          <option value="VVS1">VVS1</option>
          <option value="VS1">VS1</option>
          <option value="SI1">SI1</option>
        </select>
      </FieldRow>

      <FieldRow label="Колір">
        <select
          value={color}
          onChange={(event) =>
            setColor(event.target.value)
          }
        >
          <option value="D">D</option>
          <option value="F">F</option>
          <option value="G">G</option>
          <option value="H">H</option>
        </select>
      </FieldRow>

      <div className="diamond-visual">
        <span className="diamond-shape"></span>
        <div>
          <span>Попередня оцінка</span>
          <strong>{formatCurrency(diamondAmount)} грн</strong>
        </div>
      </div>

      <div className="calc-mini-result">
        <span>Експертна перевірка</span>
        <strong>у відділенні</strong>
      </div>

      <a
        href="https://t.me/+380636121217"
        target="_blank"
        rel="noopener noreferrer"
        className="calc-main-btn"
      >
        Отримати точну оцінку
      </a>

      <p className="calc-note">
        Онлайн оцінка є попередньою. Фінальну суму визначає експерт після огляду каменю.
      </p>
    </article>
  );
}

function AutoPanel() {
  return (
    <article className="calc-panel auto-contact-panel">
      <h3 className="calc-panel-title">Автоломбард</h3>

      <div className="auto-contact-copy">
        <span>Індивідуальний розрахунок</span>
        <p>
          Умови кредиту під авто залежать від марки, року випуску, стану,
          документів та бажаного терміну. Залиште звернення, і менеджер
          підготує пропозицію особисто.
        </p>
      </div>

      <div className="car-visual">
        <div className="car-body"></div>
        <span className="wheel left"></span>
        <span className="wheel right"></span>
      </div>

      <div className="auto-contact-list">
        <span>Оцінка авто експертом</span>
        <span>Консультація без оплати</span>
        <span>Рішення після контакту</span>
      </div>

      <a
        href="https://t.me/+380636121217"
        target="_blank"
        rel="noopener noreferrer"
        className="calc-main-btn"
      >
        Зв'язатися
      </a>

      <a href="tel:+380636121217" className="calc-secondary-btn">
        Подзвонити
      </a>
    </article>
  );
}

function FieldRow({
  label,
  children
}) {
  return (
    <label className="calc-field-row">
      <span>{label}</span>
      {children}
    </label>
  );
}

function SliderRow({
  label,
  value,
  setValue,
  min,
  max,
  suffix,
  minLabel,
  maxLabel
}) {
  return (
    <div className="calc-slider-row">
      {label && <span className="slider-label">{label}</span>}
      <div className="slider-control">
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(event) =>
            setValue(Number(event.target.value))
          }
        />
        <span className="slider-pill">
          {formatCurrency(value)} {suffix}
        </span>
      </div>
      <div className="slider-limits">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  );
}
