import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { loadEnvFile } from "node:process";

const envPath = resolve(__dirname, "../.env");

if (existsSync(envPath)) {
  loadEnvFile(envPath);
}

function getUrl(name: string, fallback: string): string {
  const value = process.env[name] ?? fallback;

  let url: URL;

  try {
    url = new URL(value);
  } catch {
    throw new Error(`Invalid URL for ${name}`);
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error(`Unsupported protocol for ${name}`);
  }

  return value;
}

export const env = {
  baseURL: getUrl("QA_BASE_URL", "http://localhost:8000"),
  apiBaseURL: getUrl("QA_API_BASE_URL", "http://localhost:9000"),
};
