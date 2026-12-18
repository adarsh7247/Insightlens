// Backend address: local in development, live URL after deploy.
const API = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

// Shape of table data returned by the backend.
export type TableData = {
  columns: string[];
  rows: Record<string, string | number | null>[];
};

// Shape of the CSV upload response.
export type UploadResult = {
  filename: string;
  rows: number;
  columns: string[];
  preview: Record<string, string | number | null>[];
};

// Shape of the AI question response. It also carries the generated SQL.
export type AskResult = TableData & { sql: string };

// Upload a CSV file to the backend.
export async function uploadCsv(file: File): Promise<UploadResult> {
  // FormData is the envelope used to send a file.
  const form = new FormData();
  form.append("file", file);

  const res = await fetch(`${API}/upload`, { method: "POST", body: form });
  const data = await res.json();

  // If the backend sent an error, stop here instead of using bad data.
  if (!res.ok || data.error) {
    throw new Error(data.error || "Upload failed");
  }
  return data;
}

// Run a raw SQL query written by the user.
export async function runQuery(sql: string): Promise<TableData> {
  const res = await fetch(`${API}/query`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sql }),
  });
  const data = await res.json();

  // If the backend sent an error, stop here instead of using bad data.
  if (!res.ok || data.error) {
    throw new Error(data.error || "Query failed");
  }
  return data;
}

// Ask a question in Hindi or English. The backend AI converts it to SQL.
export async function askQuestion(question: string): Promise<AskResult> {
  const res = await fetch(`${API}/ask`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question }),
  });
  const data = await res.json();

  // If the backend sent an error, stop here instead of using bad data.
  if (!res.ok || data.error) {
    throw new Error(data.error || "The backend did not return a valid answer");
  }
  return data;
}
// Shape of one agent step: question, its SQL, result rows, error.
export type AgentStep = {
  question: string;
  sql: string;
  rows: Record<string, string | number | null>[];
  error: string;
};

// Shape of the full agent response: plan, steps, and report.
export type AgentResult = {
  plan: string[];
  steps: AgentStep[];
  report: string;
};

// Ask a big question. The agent plans, runs steps, and reports.
export async function askAgent(question: string): Promise<AgentResult> {
  const res = await fetch(`${API}/agent`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question }),
  });
  const data = await res.json();

  // If the backend sent an error, stop here instead of using bad data.
  if (!res.ok || data.error) {
    throw new Error(data.error || "The agent did not return an answer");
  }
  return data;
}