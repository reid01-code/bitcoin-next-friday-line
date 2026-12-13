# bitcoin-next-friday-line

One exact Bitcoin call for next Friday in a single line: $48,215, because ETF desks are net buyers again while perp shorts stay crowded. Running the program validates the line's shape (one exact non-round price, the deadline named, the flow/positioning reason present, no ranges or hedges), writes it to `entry.txt` inside the output directory, reads it back to confirm it matches byte for byte, and prints it to stdout.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---
