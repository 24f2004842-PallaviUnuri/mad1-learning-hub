from html import escape, unescape
from pathlib import Path
import argparse
import re

import markdown


ROOT = Path(__file__).resolve().parents[1]
CSS_DIRECTORY = ROOT / "topics" / "css"
TOPIC_DIRECTORIES = {"CSS": CSS_DIRECTORY, "Flask": ROOT / "topics" / "flask"}


def markdown_body(source: str, default_title: str = "CSS Notes") -> tuple[str, str]:
    if source.startswith("---"):
        _, metadata, source = source.split("---", 2)
        for line in metadata.splitlines():
            if line.startswith("title:"):
                title = line.partition(":")[2].strip().strip("\"'")
                break
        else:
            title = default_title
    else:
        title = default_title
    body = markdown.markdown(
        source,
        extensions=["fenced_code", "tables", "toc"],
        output_format="html5",
    )
    return title, body


def render_page(title: str, body: str, current_file: Path, subject: str = "CSS") -> str:
    safe_title = escape(title)
    topic_links = []
    for source_file in sorted(TOPIC_DIRECTORIES[subject].glob("*.md")):
        topic_title, _ = markdown_body(source_file.read_text(encoding="utf-8"), f"{subject} Notes")
        active = " active" if source_file == current_file else ""
        topic_links.append(
            f'<a class="nav-link{active}" href="{escape(source_file.stem)}.html">'
            f'<span class="nav-icon purple">◈</span> {escape(topic_title)}</a>'
        )
    topic_navigation = "\n        ".join(topic_links)
    section_links = []
    for anchor, heading in re.findall(r'<h1 id="([^"]+)">([^<]+)</h1>', body):
        heading = unescape(heading)
        if not re.match(r"^\d+\.(?:\d+)?\s", heading):
            continue
        subsection = " subsection" if re.match(r"^\d+\.\d+\s", heading) else ""
        section_links.append(
            f'<a class="section-nav-link{subsection}" href="#{escape(anchor)}">{escape(heading)}</a>'
        )
    section_navigation = ""
    if section_links:
        section_navigation = (
            '<p class="nav-label">ON THIS PAGE</p>\n        '
            + "\n        ".join(section_links)
        )
    section_class = " with-section-nav" if section_links else ""
    return f'''<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="{escape(subject)} notes and examples.">
  <title>{safe_title} | MAD Learning Hub</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../../assets/css/style.css">
  <script src="../../assets/js/app.js" defer></script>
</head>
<body>
  <div class="cursor-dot" aria-hidden="true"></div>
  <div class="app-shell">
    <aside class="sidebar" id="sidebar">
      <a class="brand" href="../../index.html" aria-label="MAD Learning Hub home"><span class="brand-mark">&lt;/&gt;</span><span><strong>MAD</strong><small>Learning Hub</small></span></a>
      <nav class="side-nav" aria-label="{escape(subject)} navigation">
        <a class="nav-link" href="../../index.html"><span class="nav-icon">⌂</span> Home</a>
        <p class="nav-label">{escape(subject.upper())} LEARNING PATH</p>
        <a class="nav-link" href="index.html"><span class="nav-icon orange">▣</span> {escape(subject)} overview</a>
        {topic_navigation}
        <a class="nav-link" href="../../quizzes/index.html"><span class="nav-icon orange">✓</span> Practice questions</a>
        {section_navigation}
      </nav>
      <div class="sidebar-note"><span class="note-emoji">✦</span><strong>Keep learning!</strong><p>Small steps. Strong foundations.</p></div>
      <div class="sidebar-footer">Made with <span>♥</span> for MAD</div>
    </aside>
    <main class="main-area">
      <header class="topbar"><button class="mobile-menu" id="menuToggle" aria-label="Toggle navigation">☰</button><a class="breadcrumb" href="index.html">{escape(subject)} <span>/</span> {safe_title}</a><div class="top-actions"><button class="theme-toggle" id="themeToggle" aria-label="Toggle color theme" title="Toggle theme">☼</button></div></header>
      <article class="lesson-content markdown-content{section_class}">{body}</article>
      <footer class="page-footer"><span>© MAD Learning Hub</span><a href="../../index.html">Back to home ↑</a></footer>
    </main>
  </div>
</body>
</html>
'''


def main() -> None:
    parser = argparse.ArgumentParser(description="Render topic Markdown notes to HTML.")
    parser.add_argument("--subject", choices=TOPIC_DIRECTORIES, help="Render one subject only")
    args = parser.parse_args()
    directories = {args.subject: TOPIC_DIRECTORIES[args.subject]} if args.subject else TOPIC_DIRECTORIES
    for subject, directory in directories.items():
        for source_file in sorted(directory.glob("*.md")):
            title, body = markdown_body(source_file.read_text(encoding="utf-8"), f"{subject} Notes")
            destination = source_file.with_suffix(".html")
            destination.write_text(render_page(title, body, source_file, subject), encoding="utf-8")
            print(f"Rendered {source_file.relative_to(ROOT)} -> {destination.relative_to(ROOT)}")
    if not args.subject:
        from render_week_notes import render_week_notes
        render_week_notes()


if __name__ == "__main__":
    main()
