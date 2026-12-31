# Folio Company Directory

A responsive search page for FileSure’s 600 fictional Indian companies. Extract the ZIP, then open `dist/index.html` in your browser. It runs offline with no dependencies. For hosting, publish the contents of `dist/` as a static site.

## Follow a search

Try **Everlien Foods**. The transposed letters still match the former name Everline Foods Pvt Ltd. The registered company Quillon Agro India Private Limited appears with its former name and number U91543WB1991PTC100411. Open the row for its incorporation date and paid-up capital. Try **Manthan Logistics Private Limited** to compare five records with exactly the same name. Select a state or status to narrow the list. Paste a complete company number to identify one record.

## How it works

- The original CSV is in `data/companies.csv`. Run `python tools/import_csv.py` from the project directory to validate its columns, unique identifiers, dates and row count and regenerate `dist/data.js`.
- `dist/search.js` normalizes case, punctuation and common legal suffix abbreviations once per record. It filters by state and status, ranks exact numbers and names, then considers prefixes, individual words and bounded spelling differences including swapped adjacent letters. Nearby full-length company numbers allow one edit. Scores are heuristics. Especially short queries can have many plausible matches.
- `dist/app.js` renders 12 results per page using DOM text nodes. Expand a result for extra fields. No data leaves the browser during a search. At this dataset size a preloaded index avoids a backend and network latency.
- Run `node tests/search.test.cjs` to check all 600 identifiers, registered and former names, plus targeted misspelling, near-twin, filter and invalid-input cases.

## FileSure submission

Push the source to your own **public GitHub repository**. Add the original, unedited Markdown exports of every task chat to `ai-chats/`, open the exports to verify your messages are present, and include the corresponding chat share links. Record your own roughly five-minute screen-and-camera walkthrough (maximum ten minutes). Demonstrate a search, trace input to result, explain your design choices and describe a genuine AI correction you observed. Submit the live site, repository, chats and video through FileSure’s “Send your work” tab.
