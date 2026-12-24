# Modern Application Development Learning Hub

A small GitHub Pages site for learning notes. CSS source notes live in `topics/css/` as Markdown files. A small renderer builds styled HTML pages from those notes so they work both when opened locally and after deployment.

## Add a CSS topic

1. Create a Markdown file in `topics/css/`, for example `flexbox.md`. Give it a level-one heading for its page title.
2. Generate or refresh the styled pages. The renderer needs the Python `Markdown` package:

   ```powershell
   python -m pip install Markdown
   python scripts/render_markdown.py
   ```

3. Add a row for it in `topics/css/index.html`.

The renderer creates `flexbox.html` beside `flexbox.md` and adds every Markdown topic to the CSS sidebar.

## Add MAD1 practice questions

The practice library at `quizzes/index.html` links to four separate sets: Weeks 1–4, Numerical, Weeks 5–8, and Weeks 9–10. Each set has its own question file in `quizzes/data/`. The Weeks 1–4 page has a **How do I add my own question?** guide and three sample questions. Copy a question object from `quizzes/data/weeks-1-4.js` into the target file’s `questions` list. A question can include `prompt`, `supportingText`, `code`, and/or `image`; each answer option can include `text`, `code`, and/or `image`. Store question screenshots in `assets/images/questions/mad1/` and point to them with a path such as `../assets/images/questions/mad1/example.png`. Set `answer` to an array of the correct option IDs and add an `explanation`.

The shared quiz UI renders the content, checks answers, and gives feedback. New questions appear under the section whose data file you edited.

## Deploy with GitHub Pages

Push the repository to GitHub. In **Settings → Pages**, choose **Deploy from a branch**, select the branch containing these files and the repository root (`/`) as the folder. The generated HTML pages are already styled and ready to serve; `.nojekyll` keeps GitHub Pages from trying to rebuild the Markdown source files.
