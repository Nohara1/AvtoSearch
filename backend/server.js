const express = require("express");
const cors = require("cors");
const { chromium } = require("playwright");
const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash" });

async function analyzeCarWithAI(car) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not set");
  }

  const prompt = `
Ты — опытный авто-механик в Беларуси. Оцени конкретный автомобиль и дай:
1) один главный плюс
2) один главный минус

Данные авто:
- Бренд: ${car.brand || "Не указано"}
- Модель: ${car.model || "Не указано"}
- Год: ${car.year || "Не указано"}
- Пробег: ${car.mileage || "Не указано"}
- Двигатель: ${car.engine || "Не указано"}
- Цена: ${car.price || "Не указано"}

Верни ТОЛЬКО валидный JSON БЕЗ markdown и БЕЗ лишнего текста строго в формате:
{"pros":"string","cons":"string"}

Ограничение: pros и cons максимум по одному предложению.
`;

  const result = await model.generateContent({
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    generationConfig: {
      responseMimeType: "application/json",
    },
  });

  const rawText = result.response.text().trim();
  const parsed = JSON.parse(rawText);

  return {
    pros: typeof parsed.pros === "string" ? parsed.pros : "Нет данных",
    cons: typeof parsed.cons === "string" ? parsed.cons : "Нет данных",
  };
}

const app = express();
const PORT = 3000;

// Разрешаем запросы с фронтенда
app.use(cors());

app.get("/api/cars", async (req, res) => {
  let browser;

  try {
    // Запускаем headless Chromium
    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();

    // Переходим на страницу фильтра Mercedes-Benz в Минске
    await page.goto(
      "https://cars.av.by/filter?brands[0][brandId]=8&place_city_id=170",
      { waitUntil: "domcontentloaded", timeout: 60000 }
    );

    // Ждем появления карточек объявлений
    await page.waitForSelector(".listing-item", { timeout: 30000 });

    // Забираем первые 15 карточек и парсим данные
    const cars = await page.$$eval(".listing-item", (items) => {
      const normalize = (value) => (value || "").replace(/\s+/g, " ").trim();

      // Парсим параметры по полному тексту карточки
      const parseParams = (fullText) => {
        const body =
          fullText.match(
            /(седан|внедорожник|универсал|лифтбек|хэтчбек|минивэн|купе|микроавтобус|фургон|пикап)/
          )?.[0] || "";
        const transmission = fullText.match(/(автомат|механика|робот|вариатор)/)?.[0] || "";
        const mileage = fullText.match(/(\d[\d\s]*)\s*км/)?.[0] || "";
        const engine =
          fullText.match(/(\d[.,]\d\s*л[^,]*,\s*(?:бензин|дизель|гибрид|газ)|электро)/)?.[0] ||
          "";
        const year = fullText.match(/\b(19|20)\d{2}\b/)?.[0] || "";

        return { year, transmission, mileage, engine, body };
      };

      return items.slice(0, 15).map((item) => {
        const titleEl =
          item.querySelector(".listing-item__title") ||
          item.querySelector('[class*="title"]') ||
          item.querySelector("h3") ||
          item.querySelector("h4") ||
          item.querySelector("a");
        const title = normalize(titleEl?.textContent);

        // Отделяем бренд и модель по заголовку
        const cleanTitle = normalize(
          title
            .replace(/\b(19|20)\d{2}\b/g, "")
            .replace(/[·,].*$/g, "")
            .replace(/\s{2,}/g, " ")
        );
        const defaultBrand = "Mercedes-Benz";
        const brand = cleanTitle.startsWith(defaultBrand)
          ? defaultBrand
          : cleanTitle.split(" ").slice(0, 1).join(" ");
        const model = cleanTitle.replace(new RegExp(`^${brand}\\s*`), "").trim();

        // Берем полный текст карточки и нормализуем
        const fullText = (item.innerText || item.textContent || "")
          .replace(/\s+/g, " ")
          .toLowerCase();

        const parsed = parseParams(fullText);
        const year = parsed.year;
        const transmission = parsed.transmission;
        const mileage = parsed.mileage;
        const engine = parsed.engine;
        const body = parsed.body;

        const priceEl =
          item.querySelector(".listing-item__priceusd") ||
          item.querySelector(".listing-item__price") ||
          item.querySelector('[class*="price"]');
        const rawPrice = normalize(priceEl?.textContent);
        // Оставляем только основную цену, убираем "Лизинг от..."
        const price = normalize(
          rawPrice
            .split(/лизинг\s*от/i)[0]
            .split("\n")[0]
            .match(/[\d\s]+(?:[.,]\d+)?\s*(?:руб\.?|BYN|USD|\$)/i)?.[0] || rawPrice
        );
        const imgEl = item.querySelector("img");
        const imageSrc =
          imgEl?.src && !imgEl.src.startsWith("data:")
            ? imgEl.src
            : imgEl?.dataset?.src || "";

        return {
          brand,
          model,
          year,
          price,
          image: imageSrc,
          engine,
          transmission,
          mileage,
          body,
        };
      });
    });

    const carsWithAI = await Promise.all(
      cars.map(async (car) => {
        try {
          const ai = await analyzeCarWithAI(car);
          return { ...car, ai };
        } catch (aiError) {
          console.error("Ошибка AI анализа авто:", aiError);
          return {
            ...car,
            ai: { pros: "Нет данных", cons: "Нет данных" },
          };
        }
      })
    );

    res.json(carsWithAI);
  } catch (error) {
    // Базовая обработка ошибок
    console.error("Ошибка при парсинге авто:", error);
    res.status(500).json({ error: "Не удалось получить список автомобилей" });
  } finally {
    // Всегда закрываем браузер
    if (browser) {
      await browser.close();
    }
  }
});

// Запускаем API сервер
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
