# RAG Chat

A chat app that answers questions about your own documents using retrieval-augmented generation (RAG). Upload Markdown or text files, ask a question, and get an answer along with the passages it was based on.

I'm building it to learn how RAG and vector databases work end to end: chunking documents, creating embeddings, running vector search, and grounding an LLM's answer in the text it retrieved.

## Stack

- React 19, TypeScript, Vite, Tailwind CSS
- Supabase: Postgres with pgvector, and Edge Functions for ingest and chat (in progress)
- Gemini API for embeddings and answers (in progress)

## Status

- Done: document list, file upload and chat UI with sources
- In progress: ingest (split each document into chunks, embed them, store them in pgvector)
- In progress: chat (embed the question, find the closest chunks, generate an answer from them)

The browser's calls to the backend all live in [`src/api.ts`](src/api.ts); the functions marked `TODO` are the parts still being built.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:5173. Uploading and chatting show "not connected" errors until the backend is wired up.

## Sample documents

`demo-docs/` holds handbooks for two made-up companies to test with: `northwind/` (travel policy, IT helpdesk guide, incident runbook and more) and `globex/`. Good questions to try: "Can I book a business class flight?" or "What does ERR_4021 mean?"

## Credits

Built while learning from Piyush Agarwal's [RAG and vector databases tutorial](https://github.com/piyush-eon/rag-tutorial); the frontend UI and sample documents come from its starter project.
