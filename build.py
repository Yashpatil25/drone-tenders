"""Builds docs/index.html from the two CSV files. Every count quoted in the text is checked here first."""
import csv, html
from datetime import datetime
from pathlib import Path

rows = list(csv.DictReader(open("tenders.csv", encoding="utf-8")))
test = list(csv.DictReader(open("test_tenders.csv", encoding="utf-8")))
asks = [r for r in rows if r["hand"] != "none"]
bans = [r for r in rows if r["origin"] in ("ban", "both")]
# Claims made in template.html
assert len(rows) == 30 == len({r["bid"] for r in rows}) and len(test) == 10 and not {r["bid"] for r in rows} & {t["bid"] for t in test}
assert len(asks) == 7 and sum(r["hand"] == "named" for r in rows) == 5 and sum("not Chinese" in r["make"] for r in asks) == 1
assert len(bans) == 5 and sum(r in asks for r in bans) == 2 and sum(bool(r["origin"]) for r in rows) == 8
assert [r["bid"] for r in rows if r["auto"] == "yes"] == [r["bid"] for r in rows if r["hand"] == "named"]
assert sum(r["attachment"] == "yes" for r in rows) == 16
assert sum(t["hand"] == "yes" for t in test) == 3 and sum(t["auto_frozen"] == "yes" for t in test) == 1
assert all(t["hand"] == "yes" for t in test if t["auto_frozen"] == "yes")

e = html.escape
rows.sort(key=lambda r: (r["hand"] == "none", r["closes"]))
def tr(r):
    when = datetime.fromisoformat(r["closes"])
    if r["hand"] == "none":
        flag = "<td>None found"
    else:
        flag = f"<td class=hit><b>{e(r['make'])}</b>"
    flag += f"<small>{e(r['evidence'])}</small>" if r["evidence"] else ""
    flag += "<small>Has an attachment I did not read</small>" if r["attachment"] == "yes" else ""
    return (f"<tr><th scope=row>{e(r['item'])}<small>GEM/2026/B/{r['bid']}</small></th><td>{e(r['buyer'])}</td><td class=n>{r['qty']}</td>"
            f"<td><time datetime=\"{when:%Y-%m-%dT%H:%M}+05:30\">{when.day} {when:%b %Y}</time></td>{flag}</td><td>{e(r['origin_note']) or '<span class=dim>Nothing typed in</span>'}</td></tr>")
page = Path("template.html").read_text(encoding="utf-8").replace("{{ROWS}}", "\n".join(map(tr, rows)))
assert "{{" not in page
Path("docs/index.html").write_text(page, encoding="utf-8", newline="\n")
print("ok", len(rows), "rows")
