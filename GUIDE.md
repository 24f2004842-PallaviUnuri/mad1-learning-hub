# Editing and publishing guide

## Add week-wise notes

Place Markdown files in the corresponding folder, such as `topics/weeks/week6/`.
Use one file per topic, for example `6-rest-apis.md`. Start each file with a title.
Keep `index.html` for the generated week overview and avoid naming a note `index.md`.

```markdown
---
title: REST APIs
---

Write your notes here.
```

From the repository root, run `python scripts/render_week_notes.py`.
Commit the Markdown and generated HTML files together. The main
`python scripts/render_markdown.py` command also rebuilds the week index.

## Edit CSS notes

1. Edit a Markdown file in `topics/css/`, such as `selectors.md`.
2. Install the renderer dependency once:

   ```powershell
   python -m pip install Markdown
   ```

3. From the repository root, run:

   ```powershell
   python scripts/render_markdown.py
   ```

The script refreshes the HTML pages beside the Markdown files. Numbered headings such as `# 1. Basic selectors` become links in the page sidebar. Use `# 1.1 Subcategory` for an indented link. Commit the edited Markdown and generated HTML together.

## Edit Flask notes

Edit `topics/flask/blueprints.md`, then run `python scripts/render_markdown.py --subject Flask` from the repository root. Commit the Markdown and generated HTML together. Numbered headings appear in the sidebar automatically.

To add another Flask topic, create a new `.md` file in `topics/flask/` with a `title` in its front matter. Run the renderer and add a link to the new page in `topics/flask/index.html`.

## Add another CSS topic

Create a file such as `topics/css/flexbox.md` with a title at the top:

```yaml
---
title: CSS Flexbox
---
```

Write the notes below the title block, run the renderer, and add a link to `flexbox.html` in `topics/css/index.html`. The renderer includes the new topic in the generated CSS sidebars.

## Add practice questions

Each topic has a file in `quizzes/data/`. For example, edit `css.js` for CSS questions, `jinja.js` for Jinja questions, and `numerical.js` for numerical questions. The full list and sidebar order live in `quizzes/data/topics.js`.

Copy a question object from `css.js` into the target file’s `questions` list. Give it a unique `id` and separate objects with commas. A simple question looks like this:

```js
{
  id: "my-question-01",
  topic: "CSS selectors",
  prompt: "Which selector matches a direct child?",
  options: [
    { id: "a", text: ".card > p" },
    { id: "b", text: ".card p" }
  ],
  answer: ["a"],
  explanation: "The > combinator matches direct children."
}
```

For a question or an option, you can also add `code` or `image`. Save images in a folder named for the topic, such as `assets/images/questions/css/`. Use a path relative to `quizzes/practice.html`, for example `../assets/images/questions/css/example.png`. Add `imageAlt` for a description.

For several images, use `images` on the question or option. Images appear in the order listed. Each entry can be a path string or an object with `src`, `alt`, and an optional `caption`.

```js
images: [
  { src: "../assets/images/questions/sql/customers.png", alt: "Customers table", caption: "Customers" },
  { src: "../assets/images/questions/sql/orders.png", alt: "Orders table", caption: "Orders" }
]
```

Use `images` inside an option object for multiple images in that answer. The existing single-image `image` field still works.

For multiple-select questions, add `type: "multiple"` and list every correct option ID in `answer`, for example `answer: ["a", "c"]`. The quiz uses checkboxes and awards a point when the selected set exactly matches the answer. Questions with multiple answer IDs also use checkboxes automatically. A block with an empty `options` list can provide shared context and is excluded from scoring.

For a numeric short answer, use `type: "numeric"` and put the expected number in `answer`, such as `answer: ["8.33"]`. No options are needed. State any rounding requirements in the prompt.

Use `\n` in a question’s `prompt`, `supportingText`, or an option’s `text` to start a new line in the quiz.

For options that show a rendered list or formatted output, use `previewHtml` in place of `text`. The preview supports lists, paragraphs, bold, emphasis, code, and link appearance. Links in previews cannot be opened.

Code previews can use `<pre><code>...</code></pre>` with background and text colors, padding, rounded corners, and a solid left border. The renderer preserves those styles on code blocks.

```js
{ id: "a", previewHtml: "<ol><li><a>DASHBOARD</a></li><li><a>SETTINGS</a></li></ol>" }
```

## Add a practice topic

Add an entry with an `id`, `title`, and `description` to `quizzes/data/topics.js`. Create a matching file named after the ID, such as `quizzes/data/my-topic.js`. Use an existing topic file as the template and update its bank key to the same ID. The practice menu and sidebar read the topic list automatically.

## Publish on GitHub Pages

Commit and push the files to GitHub. In **Settings → Pages**, select **Deploy from a branch**, choose your branch, and select the repository root (`/`). The generated HTML is served directly; `.nojekyll` keeps GitHub Pages from rebuilding the Markdown.
