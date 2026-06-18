import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";

const DATA_DIR = join(process.cwd(), "data", "submissions");

export type Submission = {
  id: string;
  type: "contact" | "creators" | "brands";
  createdAt: string;
  [key: string]: unknown;
};

async function readJson<T>(file: string, fallback: T): Promise<T> {
  if (!existsSync(file)) return fallback;
  try {
    return JSON.parse(await readFile(file, "utf8")) as T;
  } catch {
    return fallback;
  }
}

async function writeJson(file: string, data: unknown) {
  if (!existsSync(DATA_DIR)) await mkdir(DATA_DIR, { recursive: true });
  const tmp = file + ".tmp";
  await writeFile(tmp, JSON.stringify(data, null, 2), "utf8");
  // Atomic rename to avoid corruption
  const { rename } = await import("node:fs/promises");
  await rename(tmp, file);
}

export async function writeSubmission(
  type: Submission["type"],
  data: Record<string, unknown>
): Promise<Submission> {
  const file = join(DATA_DIR, `${type}.json`);
  const list = await readJson<Submission[]>(file, []);
  const submission: Submission = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    type,
    createdAt: new Date().toISOString(),
    ...data,
  };
  list.push(submission);
  await writeJson(file, list);
  return submission;
}

export async function listSubmissions(
  type: Submission["type"]
): Promise<Submission[]> {
  return readJson<Submission[]>(join(DATA_DIR, `${type}.json`), []);
}
