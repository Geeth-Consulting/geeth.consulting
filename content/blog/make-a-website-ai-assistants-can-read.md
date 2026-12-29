To be found by ChatGPT, Claude, Gemini, Perplexity and search engines, a website needs three things: pages that are complete without JavaScript, permission for the crawlers to read them, and facts stated plainly enough to quote. Here is how we did each of these for this website, and what nobody can promise.

## 1. Send finished pages

Many modern websites send an almost empty page and let JavaScript fill it in. Google can run that code. Not every AI crawler does, and one that does not sees nothing.

This site is built with Angular, but every page is turned into finished HTML before it is published. Switch off JavaScript, and the text, links and headings are all still there. If you do only one thing from this list, do this.

## 2. Let the crawlers in

A file called `robots.txt` says who may read a site. AI companies often use separate crawlers for searching and for training, so a site can allow one and refuse the other. We allow both, by name. Check this file on your own site. Some hosting services and security products block AI crawlers unless you change a setting.

## 3. Say what the page is about, in data

Each page carries a short description in a format called JSON-LD, following the vocabulary of schema.org. It says: this is a service, this is who offers it, this is the area. A question and its answer are marked as exactly that. Software does not have to guess.

## 4. Answer first, then explain

An assistant that looks for an answer tends to use a passage that stands on its own. So we put the answer in the first paragraph and the reasons below it. We also keep a page of [short questions and answers](/faq) about the company, each of which makes sense without the others.

People like this too. Nobody enjoys scrolling through an introduction to find a price.

## 5. Offer a map

A `sitemap.xml` lists every page for search engines. We also publish `llms.txt`, a newer and less formal idea: a plain guide to the site for AI assistants, and a longer version with the full text of these articles. Not every assistant reads it. It takes seconds to generate, so we do.

After each update, the site tells Bing and other search engines that take part in IndexNow which pages to look at.

## What nobody can promise

No one can guarantee that an assistant will mention you. The companies behind them decide what to use, and it changes. New sites take time to be found, and links from other respected websites still matter. Be careful with anyone who sells a guaranteed place in an AI's answers.

What you can do is remove every reason to be skipped. If you would like help with that, [tell us about your website](/contact).
