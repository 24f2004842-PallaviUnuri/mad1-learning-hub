# Editing and publishing guide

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

For a question or an option, you can also add `code` or `image`. Save images in a folder named for the topic, such as `assets/images/questions/css/`. Use a path relative to `quizzes/practice.html`, for example `../assets/images/questions/css/example.png`. Add `imageAlt` for a description. The current quiz uses one answer per question.

Use `\n` in a question’s `prompt`, `supportingText`, or an option’s `text` to start a new line in the quiz.

## Add a practice topic

Add an entry with an `id`, `title`, and `description` to `quizzes/data/topics.js`. Create a matching file named after the ID, such as `quizzes/data/my-topic.js`. Use an existing topic file as the template and update its bank key to the same ID. The practice menu and sidebar read the topic list automatically.

## Publish on GitHub Pages

Commit and push the files to GitHub. In **Settings → Pages**, select **Deploy from a branch**, choose your branch, and select the repository root (`/`). The generated HTML is served directly; `.nojekyll` keeps GitHub Pages from rebuilding the Markdown.
