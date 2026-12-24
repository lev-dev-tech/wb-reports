import { writeFile } from "node:fs/promises";

const reportUrl = "https://lev-dev-tech.github.io/wb-reports/data.enc.json";
const output = new URL("../site/data.enc.json", import.meta.url);
const response = await fetch(reportUrl, { redirect: "error", signal: AbortSignal.timeout(15000) });
if (!response.ok) throw new Error(`Опубликованный отчёт недоступен: HTTP ${response.status}`);

const report = await response.text();
const envelope = JSON.parse(report);
if (envelope?.v !== 1 || !envelope.salt || !envelope.iv || !envelope.data) {
  throw new Error("Опубликованный отчёт в неожиданном формате");
}

await writeFile(output, report);
console.log("Интерфейс обновлён с последним опубликованным отчётом. Дата и данные отчёта сохранены.");
