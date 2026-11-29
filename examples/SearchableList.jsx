import { useState } from "react";

const topics = ["React", "JavaScript", "HTML", "CSS", "TypeScript"];

export default function SearchableList() {
  const [query, setQuery] = useState("");
  const results = topics.filter(topic =>
    topic.toLowerCase().includes(query.trim().toLowerCase())
  );
  return (
    <section>
      <h2>Search topics</h2>
      <label htmlFor="topic-search">Topic</label>
      <input id="topic-search" value={query} onChange={event => setQuery(event.target.value)} />
      <p aria-live="polite">{results.length} results</p>
      {results.length ? <ul>{results.map(topic => <li key={topic}>{topic}</li>)}</ul> : <p>No matching topics.</p>}
    </section>
  );
}
