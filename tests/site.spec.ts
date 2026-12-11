import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
const env = () => {
  try {
    return Object.fromEntries(
      readFileSync(".env", "utf8")
        .split("\n")
        .filter((x) => x.includes("="))
        .map((x) => [x.slice(0, x.indexOf("=")), x.slice(x.indexOf("=") + 1)]),
    );
  } catch {
    return process.env;
  }
};
test("all languages, routes, map, mobile layout and screenshots", async ({
  page,
}, info) => {
  for (const l of ["ru", "en", "zh"]) {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/" + l);
    await expect(page.locator("h1")).toBeVisible();
    await page.locator("#intro").scrollIntoViewIfNeeded();
    await expect(page.locator(".intro h2")).toBeVisible();
    await page
      .getByRole("button", {
        name:
          l === "ru"
            ? "Мыс Тобизина"
            : l === "en"
              ? "Cape Tobizina"
              : "托比津海角",
        exact: true,
      })
      .click();
    await expect(page.locator(".map-caption strong")).toHaveText(
      l === "ru" ? "Мыс Тобизина" : l === "en" ? "Cape Tobizina" : "托比津海角",
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
      window.scrollTo(0, 0);
    });
    await page.screenshot({
      path: `docs/screenshots/${l}-${info.project.name}.png`,
      fullPage: true,
    });
    expect(errors).toEqual([]);
    await page.goto(`/${l}/tours/wild-east`);
    await expect(page.locator("h1")).toHaveText("WILD EAST");
    await expect(page.locator(".timeline details")).toHaveCount(5);
    await page.goto(`/${l}/events`);
    await expect(page.locator(".empty-state")).toBeVisible();
  }
});
test("lead form saves to PostgreSQL, CRM assignment and CSV export", async ({
  page,
  request,
}) => {
  await page.goto("/ru/tours/city-break");
  await page.getByLabel("Страна", { exact: true }).fill("Тестовая страна");
  await page.getByLabel("Город", { exact: true }).fill("Тестовый город");
  await page.getByLabel("Дата приезда").fill("2027-07-10");
  await page.getByLabel("Дата отъезда").fill("2027-07-13");
  await page.getByLabel("Ваше имя").fill("QA Visitor");
  await page.getByLabel("Телефон или email").fill("qa@example.test");
  await page.getByLabel("Я принимаю условия", { exact: false }).check();
  await page.getByRole("button", { name: "Отправить заявку" }).click();
  await expect(page.getByRole("status")).toContainText("VW-");
  const number = (await page.getByRole("status").textContent())!.match(
    /VW-(\d+)/,
  )![1];
  await page.goto("/admin");
  await page.getByLabel("Email", { exact: true }).fill("founder1@example.test");
  await page
    .getByLabel("Пароль", { exact: true })
    .fill(env().ADMIN_INITIAL_PASSWORD!);
  await page.getByRole("button", { name: "Войти в систему" }).click();
  await expect(
    page.getByRole("heading", { name: "Дашборд", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "VW-" + number, exact: true }).click();
  await page
    .getByLabel("Статус", { exact: true })
    .last()
    .selectOption("contacted");
  await page
    .getByLabel("Ответственный", { exact: true })
    .selectOption({ label: "founder2@example.test" });
  await page
    .getByLabel("Внутренний комментарий")
    .fill("Verified by automated end-to-end test");
  await page.getByRole("button", { name: "Сохранить", exact: true }).click();
  await expect(page.getByRole("status")).toHaveText("Изменения сохранены");
  const result = await page.request.get("/api/admin");
  const data = await result.json();
  expect(
    data.leads.find((x: { id: number }) => x.id === Number(number)).status,
  ).toBe("contacted");
  const csv = await page.request.get("/api/admin?export=csv");
  expect(await csv.text()).toContain("QA Visitor");
  await page.screenshot({ path: "docs/screenshots/admin.png", fullPage: true });
  expect((await request.get("/api/admin")).status()).toBe(401);
});
test("builder keeps choices across nine steps and sends a valid enquiry", async ({
  page,
}) => {
  await page.goto("/en/build");
  await page.getByLabel("Country", { exact: true }).fill("China");
  await page.getByLabel("City", { exact: true }).fill("Hunchun");
  const next = () => page.getByRole("button", { name: "Continue" }).click();
  await next();
  await page.getByLabel("Arrival date").fill("2027-08-10");
  await page.getByLabel("Departure date").fill("2027-08-15");
  await next();
  await page.getByLabel("Travellers").fill("4");
  await next();
  await page.getByText("Friends", { exact: true }).click();
  await next();
  await page.getByText("Ocean", { exact: true }).click();
  await page.getByText("Nature", { exact: true }).click();
  await next();
  await page.getByText("Premium", { exact: true }).click();
  await next();
  await page
    .getByLabel("Your budget preference", { exact: true })
    .fill("30000");
  await page.getByLabel("Currency").selectOption("CNY");
  await next();
  await page
    .getByLabel("Your wishes", { exact: true })
    .fill("QA custom itinerary");
  await next();
  await page.getByLabel("Your name").fill("QA Builder");
  await page.getByLabel("Phone or email").fill("+8613812345678");
  await next();
  await expect(page.locator(".trip-summary")).toContainText("Hunchun");
  await expect(page.locator(".trip-summary")).toContainText("Premium");
  await page.getByLabel("I agree to the processing", { exact: false }).check();
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByRole("status")).toContainText("Enquiry saved");
});
test("server rejects missing consent, cross-origin submissions and spam", async ({
  request,
}) => {
  const base = {
    name: "QA Reject",
    country: "China",
    city: "Hunchun",
    contact: "qa@example.test",
    travelers: 2,
    startDate: "2027-01-10",
    endDate: "2027-01-13",
    language: "en",
    consent: false,
  };
  const invalid = await request.post("/api/leads", {
    headers: { origin: "http://localhost:3000" },
    data: base,
  });
  expect(invalid.status()).toBe(400);
  const cross = await request.post("/api/leads", {
    headers: { origin: "https://untrusted.example" },
    data: { ...base, consent: true },
  });
  expect(cross.status()).toBe(403);
  const spam = await request.post("/api/leads", {
    headers: { origin: "http://localhost:3000" },
    data: { ...base, consent: true, website: "spam" },
  });
  expect(spam.status()).toBe(400);
});
