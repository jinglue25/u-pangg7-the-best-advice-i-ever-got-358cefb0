import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const sourceUrl = import.meta.url;
const line = "The best advice I ever got: 'Nobody is thinking about you as much as you think they are' — it set me free and ruined my excuse for new shoes.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputFile = `${outputDirectory}/entry.txt`;

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(outputFile, `${line}\n`, "utf8");

const savedLength = readFileSync(outputFile, "utf8").trim().length;
if (savedLength === 0 || savedLength > 200) {
  throw new Error(
    `Competition gate failed in ${sourceUrl}: ${outputFile} has ${savedLength} trimmed characters; expected 1–200.`,
  );
}
