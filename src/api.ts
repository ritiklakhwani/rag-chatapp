// Everything the browser sends to the backend lives in this file.
// Each function below gets connected to Supabase; the TODOs mark what is left to build.

export type Doc = { id: number; title: string; chunks: number }
export type Source = { title: string; content: string; similarity: number }
export type ChatReply = { answer: string; sources: Source[] }

// TODO: read the documents, with how many chunks each one has, from the `documents` table
export async function listDocuments(): Promise<Doc[]> {
  return []
}

// TODO: send the file's name and text to the `ingest` Edge Function
export async function uploadDocument(file: File): Promise<void> {
  throw new Error(`Can't upload ${file.name} yet: the app isn't connected to Supabase`)
}

// TODO: send the question to the `chat` Edge Function. It returns { answer, sources }.
export async function askQuestion(question: string): Promise<ChatReply> {
  throw new Error(`Can't answer "${question}" yet: the app isn't connected to Supabase`)
}
