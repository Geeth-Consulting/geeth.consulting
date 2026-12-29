Most applications end up with three or four data stores: one for tables, one for documents, one for search and one for a cache. Each has its own language, its own backups and its own way to fail. GEETH DB puts them into one engine, written in Rust, so there is one thing to run and one thing to back up.

## The problem with four databases

Every extra store has to be kept in step with the others. An order is saved in the tables, but the search index hears about it a second later, or not at all. Somebody restores a backup of one store and not of the rest. None of these are hard bugs to understand. They are just hard to get rid of, because the seams between the stores belong to nobody.

An engine that keeps everything in one place has no such seams. A change happens completely or not at all, whether it touches a row, a document or a search index.

## The same data, in the language you prefer

GEETH DB understands SQL and document queries. Both work on the same records:

```
SELECT name, balance FROM users WHERE balance > 4
db.users.find({tags: 'a'}, {name: 1})
```

For work over whole tables there are jobs, which run in steps on all processor cores, in the manner of Hadoop and Spark:

```
FROM users | FLATMAP tags AS tag | REDUCE count(*) AS users BY tag | SORT BY users DESC
```

## Search by words, by meaning, or both

A search can compare words, vectors that describe what a text means, or the two together. An AI can also answer a question from your own texts, and it shows the sentences it used. That approach is called retrieval-augmented generation, or RAG. Before you connect an AI, the database can show you exactly what it would send.

## What it promises

A database earns trust with small, strict promises. These are the ones we hold ourselves to:

- **A confirmed write is on the drive.** If the power fails, the next start brings back everything that was confirmed.
- **What you store comes back exactly.** `4.20` stays `4.20`, including the last zero. Money is not rounded.
- **Damage is noticed.** Everything on disk has checksums. A file that changed on its own is reported, not silently used.
- **The data is encrypted** on the drive from the first command.

Three computers can each hold all the data, so that another takes over when one fails. A cluster can spread one large database over many computers. Backups can go back to a moment you choose, such as the one before a mistake.

## Where it stands

GEETH DB is in development and marked as coming soon on this site. Its documentation is already public: read [the guides on GitHub](https://github.com/geethdb/docs), or see [what GEETH DB does](/products/geeth-db). We have also published [how fast it is](/blog/geeth-db-benchmarks), including where it loses.
