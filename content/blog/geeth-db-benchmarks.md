In our December 2026 tests, GEETH DB searched 522,931 texts by their words in 15 milliseconds, 23 times faster than SQLite's full-text search and almost as accurate. It found the 10 nearest of one million vectors in 7.8 milliseconds without missing any. It is not the fastest at everything, and this article says where.

## The results

| Task | Result |
| --- | --- |
| Search words in 522,931 texts | 15 ms, 23 times faster than SQLite FTS5 |
| Find the 10 nearest of 1,000,000 vectors, exactly | 7.8 ms, on all cores |
| The same with `APPROX` | 1.5 ms, with 99.5% of them found |
| Read records by key, 16 programs at once | 98,000 to 145,000 per second |
| Add records, 16 programs at once | 2,600 to 2,800 per second, each safe on the drive first |

## Speed is only half of a search

A fast search that returns the wrong texts is useless, so we also measured quality. We used public collections in which people have judged how well each text answers a question. The score is called nDCG@10, and 1 is perfect.

On half a million Quora questions, GEETH DB reached 0.754 and SQLite 0.758. SQLite was slightly better. On two smaller collections, about money and about science, GEETH DB was slightly ahead when it combined words with meaning.

Searching by meaning alone did poorly on the Quora questions, with 0.238. That is worth knowing before you replace a word search with vectors: in our tests, the words did most of the work.

## Where it loses

FAISS, a library for vector search, is up to three times faster than our approximate search on the million vectors above. It has an advantage, since it runs inside the program that asks, without a server, transactions or a drive. If you only need vectors in memory, a library like that is a good choice.

Adding records is much slower than reading them. Each of those writes is confirmed only after the drive has it, and that wait is the price of not losing data.

## How we measured

Everything ran on one laptop: an Intel Core i9-14900HX, 30 GB of usable memory, a built-in SSD and Windows 11. GEETH DB was asked over the network on the same computer, with an encrypted database and 4 GB of memory. SQLite and FAISS ran inside the asking program, which helps them. All data was in memory. These are single runs on one computer, so your numbers will differ.

The [full benchmark report](https://github.com/geethdb/docs/blob/main/benchmarks.md) has every table and the steps to repeat it. To see what the database is for, read [why we put SQL, documents and vectors in one engine](/blog/one-database-for-sql-documents-and-vectors).
