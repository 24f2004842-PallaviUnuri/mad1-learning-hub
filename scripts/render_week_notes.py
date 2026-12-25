"""Build the week index and HTML pages from Markdown in topics/weeks/weekN/."""
from html import escape
from pathlib import Path

from render_markdown import ROOT, markdown_body


WEEKS = ROOT / "topics" / "weeks"
WEEK_NUMBERS = range(1, 11)


def page(title: str, body: str, current_week: int | None = None,
         current_note: Path | None = None) -> str:
    prefix = "../" if current_week else ""
    root = "../../../" if current_week else "../../"
    week_links = []
    for number in WEEK_NUMBERS:
        active = ' active' if number == current_week else ''
        week_links.append(
            f'<a class="nav-link{active}" href="{prefix}week{number}/index.html">'
            f'<span class="nav-icon purple">{number}</span> Week {number}</a>'
        )
    note_links = []
    if current_week:
        for source in sorted((WEEKS / f"week{current_week}").glob("*.md")):
            note_title, _ = markdown_body(source.read_text(encoding="utf-8"), source.stem)
            active = " active" if source == current_note else ""
            note_links.append(
                f'<a class="nav-link{active}" href="{escape(source.stem)}.html">'
                f'<span class="nav-icon purple">◈</span> {escape(note_title)}</a>'
            )
    navigation = "\n        ".join(week_links)
    notes_nav = ('<p class="nav-label">WEEK NOTES</p>\n        ' + "\n        ".join(note_links)) if note_links else ""
    return f'''<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{escape(title)} | MAD Learning Hub</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="{root}assets/css/style.css">
  <script src="{root}assets/js/app.js" defer></script>
</head>
<body>
  <div class="cursor-dot" aria-hidden="true"></div>
  <div class="app-shell">
    <aside class="sidebar" id="sidebar">
      <a class="brand" href="{root}index.html"><span class="brand-mark">&lt;/&gt;</span><span><strong>MAD</strong><small>Learning Hub</small></span></a>
      <nav class="side-nav" aria-label="Week-wise notes">
        <a class="nav-link" href="{root}index.html"><span class="nav-icon">⌂</span> Home</a>
        <a class="nav-link" href="{prefix}index.html"><span class="nav-icon orange">▣</span> Week-wise overview</a>
        <p class="nav-label">WEEKS</p>
        {navigation}
        {notes_nav}
      </nav>
      <div class="sidebar-footer">Made with <span>♥</span> for MAD</div>
    </aside>
    <main class="main-area">
      <header class="topbar"><button class="mobile-menu" id="menuToggle" aria-label="Toggle navigation">☰</button><a class="breadcrumb" href="{prefix}index.html">Week-wise notes <span>/</span> {escape(title)}</a><div class="top-actions"><button class="theme-toggle" id="themeToggle" aria-label="Toggle color theme">☼</button></div></header>
      <article class="lesson-content markdown-content">{body}</article>
      <footer class="page-footer"><span>© MAD Learning Hub</span><a href="{root}index.html">Back to home ↑</a></footer>
    </main>
  </div>
</body>
</html>
'''


def render_week_notes() -> None:
    cards = []
    for number in WEEK_NUMBERS:
        directory = WEEKS / f"week{number}"
        directory.mkdir(parents=True, exist_ok=True)
        sources = sorted(directory.glob("*.md"))
        if any(source.stem.lower() == "index" for source in sources):
            raise ValueError(f"Use a topic filename in {directory}; index.html is reserved for the week overview.")
        rows = []
        for source in sources:
            title, body = markdown_body(source.read_text(encoding="utf-8"), source.stem)
            source.with_suffix(".html").write_text(page(title, body, number, source), encoding="utf-8")
            rows.append(f'<li><a href="{escape(source.stem)}.html">{escape(title)}</a></li>')
        content = ("<ul>" + "".join(rows) + "</ul>") if rows else "<p>No notes added yet.</p>"
        body = f"<h1>Week {number} notes</h1>{content}"
        (directory / "index.html").write_text(page(f"Week {number}", body, number), encoding="utf-8")
        cards.append(f'<tr><td><a href="week{number}/index.html">Week {number}</a></td><td>{len(sources)} notes</td></tr>')
    body = ('<p class="section-kicker">MAD1 · LEARNING PATH</p><h1>Week-wise notes</h1>'
            '<p>Browse notes by course week.</p><div class="table-wrap"><table>'
            '<thead><tr><th>Week</th><th>Notes</th></tr></thead><tbody>'
            + "".join(cards) + "</tbody></table></div>")
    (WEEKS / "index.html").write_text(page("Week-wise notes", body), encoding="utf-8")


if __name__ == "__main__":
    render_week_notes()
