# Drone tenders that ask for a foreign make

30 recent drone tenders from India's Government e-Marketplace (GeM), read by hand: buyer, quantity, deadline, and whether the text points to a foreign make. The page also has a checker for your own tender text or PDF: https://yashpatil25.github.io/drone-tenders/

- `tenders.csv` is the 30 tenders with my reading. `auto` is what the checker found.
- `test_tenders.csv` is ten more, read after the rules were fixed. `auto_frozen` is what those rules found: one of three.
- `docs/flag.js` is the checker's word rules.

```
node test_flag.mjs    # checks the rules
python build.py       # checks every count in the text, writes docs/index.html
```

To add a tender, read it, add a row to `tenders.csv` and update the counts in the text. Nothing is collected automatically, because GeM checks for human visitors and restricts reuse of its content. Descriptions are in my own words.
