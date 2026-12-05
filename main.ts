// Sell a Comb to a Bald Man in One Line — main.ts
const PITCHES = [
  "\"This comb never loses its job security — unlike your hairline, it has nothing left to lose and everything to maintain: your scalp's VIP membership.\"",
  "\"Buy this comb today: zero hair, zero problem — you'll be the FIRST man in history whose comb never has a bad hair day.\"",
  "\"It's not a comb, sir — it's a scalp masseuse with a retirement plan, and you're the only executive qualified to run it.\"",
  "\"Every comb you've ever lost to baldness — this one refunds them all: it works on hope, dandruff, and pure confidence.\"",
  "\"Keep this comb by the door as a monument: the one comb that outlived every strand and still shows up to work.\"",
];
const pick = PITCHES[Math.floor(Math.random() * PITCHES.length)];
console.log(pick);