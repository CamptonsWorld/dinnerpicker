# Dinner picker

Two foods go head to head, everyone at the table votes, and the last one standing is dinner.

**Play it:** https://dinnerpicker.lensdesktop.workers.dev

## How it works

1. Start a room and send the link. Nobody needs an account.
2. Pick a mode: Anything goes, Fast food, Cook at home or Dessert. Add your own places if you like.
3. Vote through a bracket of 4, 8 or 16 foods.
4. The winner comes with three things to order and a map or recipe link.
5. Hit **Rematch** for the same foods or **New foods** for a fresh draw.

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
- `src/worker.js`: the room. One Cloudflare Durable Object per room holds the votes and keeps screens in sync. Unused rooms are deleted after 30 days.
- `src/page.html`: everything you see.

Photos are from Wikimedia Commons, credited at `/credits`. Restaurant names belong to their owners, and this project isn't affiliated with them.
