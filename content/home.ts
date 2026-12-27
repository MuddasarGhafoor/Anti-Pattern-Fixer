
/** Text and code for the home page. */

export const heroSnippet = {
  fileName: "search.jsx",
  code: `import { useState } from "react";

const apiKey = "live_9f2c71b0aa34";

export function SearchBox({ onResults }) {
  const [query, setQuery] = useState("");

  async function search(event) {
    event.preventDefault();
    console.log("Searching with key", apiKey);
    onResults(await findProducts(query));
  }

  return (
    <form onSubmit={search}>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
    </form>
  );
}

async function findProducts(query) {
  const url = "/search?q=" + encodeURIComponent(query);
  const response = await fetch(url);
  return await response.json();
}
`,
};

/** Shown before and after "Fix all". */
export const exampleSnippet = {
  fileName: "orders.js",
  code: `import { createHash } from "node:crypto";

export async function loadOrders(ids) {
  const orders = [];
  for (const id of ids) {
    orders.push(await getOrder(id));
  }
  return orders;
}

function getOrder(id) {
  return new Promise((resolve, reject) => {
    api
      .get("/orders/" + id)
      .then((reply) => resolve(reply.data))
      .catch(reject);
  });
}

export function sign(order) {
  const text = '{"id": "' + order.id + '", "total": ' + order.total + "}";
  return createHash("md5").update(text).digest("hex");
}
`,
};

export const steps = [
  {
    title: "Paste or upload code",
    text: "JavaScript, JSX, TypeScript or TSX. Drop a file on the editor, or start from one of the examples.",
  },
  {
    title: "Read the findings",
    text: "Each finding is underlined in the editor, grouped by anti-pattern and member, and linked to a page that explains it.",
  },
  {
    title: "Fix and compare",
    text: "Fix one finding or all of them at once, compare the code before and after, and open the quality report.",
  },
];

export const internals = [
  {
    title: "Everything it finds, it fixes",
    text: "A rule only reports code that the paper's solution fits, so every finding has an automatic fix. After each round of Fix all, the code is parsed and checked again.",
  },
  {
    title: "Small, careful edits",
    text: "Fixes change only the code they are about, so the rest of the file keeps its formatting. Imports are added and removed as needed, and every fix can be undone.",
  },
  {
    title: "From research papers",
    text: "All 20 anti-patterns come from three papers that describe the problem and how to solve it. Every page names its paper.",
  },
  {
    title: "Your code stays with you",
    text: "Everything runs in the browser. Nothing is uploaded, and the last code you checked is kept only in this browser.",
  },
  {
    title: "One file per anti-pattern",
    text: "The 20 rules live in lib/rules and the 20 refactorings in lib/fixes, in one folder per member.",
  },
  {
    title: "Tested",
    text: "Automated tests check every example, common false alarms and the exact output of each fix, and run code before and after a fix to compare the results.",
  },
];
