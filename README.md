# Dinner picker

Two picks go head to head, everyone votes, and the last one standing is tonight's plan. It does dinner, and it does what to watch.

**Play it:** https://dinnerpicker.lensdesktop.workers.dev

## How it works

1. Start a room and send the link. Nobody needs an account.
2. Choose the **Dinner** tab (Anything goes, Fast food, Cook at home, Dessert) or the **Watch** tab (Movies + shows, New movies, Shows right now, Comfort rewatch). Add your own picks if you like.
3. Vote through a bracket of 4, 8 or 16.
4. A winning dinner comes with three things to order and a map or recipe link. A winning title comes with its streaming service and a trailer link.
5. Hit **Rematch** for the same picks or **New picks** for a fresh draw.

Each person gets two double votes and one veto per bracket (no vetoes in the final). Ties go to a coin flip.

## Run it

```sh
npm install
npm run dev     # http://localhost:8799
npm run deploy  # your own Cloudflare account
```

`npm test` plays full brackets with two browsers. It needs Playwright and the dev server running.

## Where things are

- `src/foods.js`: every food, its suggestions and its photo. Add a line to add a food.
- `src/watch.js`: every movie and show. Streaming services were checked on December 31, 2026 and do change.
- `src/worker.js`: the room. One Cloudflare Durable Object per room holds the votes and keeps screens in sync. Unused rooms are deleted after 30 days.
- `src/page.html`: everything you see.

Food photos are from Wikimedia Commons, credited at `/credits`. Show posters are from TVmaze and movie posters from Wikipedia; they belong to their studios. Restaurant names belong to their owners, and this project isn't affiliated with them.
