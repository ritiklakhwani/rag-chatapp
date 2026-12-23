import { createClient, FunctionsHttpError } from "@supabase/supabase-js";
import { readFile } from 'node:fs/promises'
import { basename } from 'node:path'

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY,
);

async function call(name, body) {
  const { data, error } = await supabase.functions.invoke(name, {
    body,
  });

  if (error) {
    console.error("Function error:", error.message);

    // Only an HTTP error (the function ran and replied 4xx/5xx) has a response
    // body. A network error (FunctionsFetchError) has the fetch error instead.
    if (error instanceof FunctionsHttpError) {
      console.error("Status:", error.context.status);
      console.error("Response body:", await error.context.text());
    } else {
      console.error("Cause:", error.context?.cause ?? error.context);
    }

    throw new Error(`${name} failed: ${error.message}`);
  }
  return data;
}

const [command, arg] = process.argv.slice(2);

// text → 768 numbers
if (command === "embed") {
  const { embedding } = await call("rapid-worker", { input: arg });
  console.log(
    `${embedding.length} numbers: [${embedding.slice(0, 5).join(", ")}, ...]`,
  );
}

// a file → chunks saved in the database
if (command === 'ingest') {
  const result = await call('ingest', { title: basename(arg), content: await readFile(arg, 'utf8') })
  console.log(result)
}

if (command === 'chat') {
  const { answer, sources } = await call('chat', { question: arg })
  console.log(answer)
  sources.forEach((s, i) => console.log(`[${i + 1}] ${s.content}`))
}