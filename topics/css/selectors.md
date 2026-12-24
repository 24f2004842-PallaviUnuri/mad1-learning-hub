---
title: CSS Selectors
permalink: /topics/css/selectors.html
layout: default
section: CSS
---

# CSS SELECTORS 

---

# 1. Introduction to CSS Selectors

## What are CSS Selectors?

CSS selectors are patterns used to select HTML elements that we want to style.

Whenever we write CSS, we need to tell the browser two things:

1. **Which elements should be selected?**
2. **What styles should be applied to those elements?**

For example:

```css
p {
    color: red;
}
```

Here:
- `p` is the selector.
- `color: red` is the declaration.
- The browser selects all paragraph elements and changes their text color to red.

### Why are selectors important?

Imagine a webpage containing:
- 10 paragraphs
- 5 buttons
- 4 div elements
- 3 input fields

What if we want to change the background of only one particular button?

We cannot always use a general element selector because it might affect every button.

This is where different CSS selectors become useful.

**As explained in the video:** The challenge with CSS is not just knowing which properties are available, but also knowing which selectors are available and when to use them.

## HTML example used to understand selectors

Throughout the examples, consider this HTML:

```html
<div class="red">
    This is a div.

    <span>
        This is a span.
        <b>Nested text</b>
    </span>
</div>

<ul>
    <li class="red">Item 1</li>
    <li>Item 2</li>
    <li>Item 3</li>
    <li>Item 4</li>
</ul>
```

---

# 2. Basic CSS Selectors

These are the fundamental selectors that we use frequently when styling webpages.

## 2.1 Universal Selector (`*`)

**Syntax:**

```css
* {
    background-color: red;
}
```

- The universal selector selects every single element on the webpage.
- It is represented by an asterisk (`*`).
- It applies the specified styles to all matching HTML elements.

**Example:**

```html
<h1>Welcome</h1>
<p>Hello World</p>
<div>Content</div>
<button>Click Me</button>
```

```css
* {
    color: red;
}
```

All the elements will have red-colored text.

**Remember:** `*` means select everything.

## 2.2 Type Selector (Element Selector)

**Syntax:**

```css
div {
    background-color: red;
}
```

- Selects elements based on their HTML tag name.
- We simply write the name of the HTML element.
- All elements of that particular type will be selected.

**Example:**

```css
p {
    color: blue;
}

div {
    background-color: yellow;
}

li {
    font-size: 20px;
}
```

Here:
- `p` selects all paragraph elements.
- `div` selects all div elements.
- `li` selects all list items.

**Important observation from the video:** Selecting an element by its type is not always useful when we want different elements of the same type to have different styles.

For example, if we have five div elements but want to style only two of them, a class selector gives us more flexibility.

## 2.3 Class Selector (`.`)

**Syntax:**

```css
.red {
    background-color: red;
}
```

- Selects elements having a particular class.
- A class selector starts with a dot (`.`).
- The dot is followed by the class name.
- Multiple HTML elements can share the same class.

**HTML:**

```html
<div class="red">First Div</div>
<p class="red">First Paragraph</p>
<button class="red">Click Me</button>
```

**CSS:**

```css
.red {
    background-color: red;
}
```

All three elements receive the same background color.

### Why are class selectors commonly used?

As discussed in the video, classes are flexible because:
- We can apply the same class to multiple elements.
- We can apply multiple classes to one element.
- We can style different HTML element types using the same class.
- We can reuse the same styles wherever required.

**Remember:** A class selector starts with `.`

## 2.4 ID Selector (`#`)

**Syntax:**

```css
#blue {
    background-color: blue;
}
```

- Selects an element using its ID attribute.
- An ID selector starts with a hash (`#`).
- The hash is followed by the ID name.

**HTML:**

```html
<span id="blue">This is a span</span>
```

**CSS:**

```css
#blue {
    background-color: blue;
}
```

Only the element with the ID `blue` is selected.

### Class vs ID

| Class | ID |
|---|---|
| Starts with `.` | Starts with `#` |
| Can be reused across elements | Should be unique within a page |
| Can be applied to multiple elements | Intended to identify one element |
| Commonly used for styling | Often used for unique identification |

**Best practice:** Prefer classes for reusable styling instead of relying heavily on ID selectors.

---

# 3. Combining CSS Selectors

Sometimes we need to select elements based on multiple conditions.

CSS allows us to combine selectors to achieve this.

There are two important ways of combining selectors:

1. AND operation
2. OR operation

## 3.1 AND Selector (Combining Without Spaces)

**Syntax:**

```css
div.red {
    background-color: red;
}
```

- Selects elements that match all the specified selector conditions.
- Multiple selectors are written together without spaces.
- Every condition must be satisfied.

**HTML:**

```html
<div class="red">First Div</div>

<div>Second Div</div>

<p class="red">Paragraph</p>
```

**CSS:**

```css
div.red {
    background-color: red;
}
```

Only the first div is selected because:
- It is a `div`.
- It has the `red` class.

The paragraph is not selected because it is not a div.

### Multiple conditions

```css
div.red.green-text {
    color: green;
    background-color: red;
}
```

The selected element must:
- Be a div.
- Have the `red` class.
- Have the `green-text` class.

All conditions must match.

**Important:** There should be no space between the selectors when performing this AND operation.

## 3.2 OR Selector (Comma `,`)

**Syntax:**

```css
span, li {
    background-color: red;
}
```

- Selects elements that match any selector in the list.
- A comma separates individual selectors.
- If an element matches even one selector, the style is applied.

**HTML:**

```html
<span>Hello</span>

<li>Item 1</li>

<div>Content</div>
```

**CSS:**

```css
span, li {
    color: red;
}
```

Both the span and li elements receive red text.

### Combining different selectors

```css
span, li.red {
    background-color: yellow;
}
```

This selects:
- Every span element.
- Only those li elements having the `red` class.

**Remember:**
- No space between selectors = AND.
- Comma between selectors = OR.

---

# 4. Combinator Selectors

Combinators help us select elements based on their relationship with other HTML elements.

For example:
- Elements inside another element.
- Direct children of an element.
- Elements that come after another element.
- The next immediate sibling.

There are four important combinators covered in the video.

## 4.1 Descendant Selector (Space)

**Syntax:**

```css
ul li {
    background-color: red;
}
```

- Selects elements that are descendants of the first element.
- A space separates the parent selector and descendant selector.
- The selected element can be at any level inside the parent.
- It does not have to be a direct child.

**Example:**

```html
<div>
    <span>
        <b>Nested Text</b>
    </span>
</div>
```

```css
div b {
    color: red;
}
```

The `b` element is selected even though it is inside a span, which is itself inside a div.

### Important distinction

```css
div b
```

Selects every `b` element inside a div, regardless of nesting depth.

**Remember:** Space means descendant, not necessarily direct child.

## 4.2 Direct Child Selector (`>`)

**Syntax:**

```css
div > span {
    color: red;
}
```

- Selects elements that are direct children of the first element.
- It uses the greater-than symbol (`>`).
- The selected element must be immediately nested inside the specified parent.

**Example:**

```html
<div>
    <span>
        <b>Nested Text</b>
    </span>
</div>
```

```css
div > span {
    color: red;
}
```

The span is selected because it is a direct child of the div.

But:

```css
div > b {
    color: red;
}
```

The b element is not selected because it is not a direct child of the div.

### Descendant vs Direct Child

| Descendant (` `) | Direct Child (`>`) |
|---|---|
| Selects elements at any nesting level | Selects only immediate children |
| Can select children, grandchildren, etc. | Cannot select grandchildren directly |
| `div b` | `div > b` |

## 4.3 General Sibling Selector (`~`)

**Syntax:**

```css
li.red ~ li {
    background-color: red;
}
```

- Selects siblings of the first element that come after it.
- Uses the tilde (`~`) symbol.
- All matching following siblings are selected.
- Elements must share the same parent.

**HTML:**

```html
<ul>
    <li>Item 1</li>
    <li class="red">Item 2</li>
    <li>Item 3</li>
    <li>Item 4</li>
</ul>
```

**CSS:**

```css
li.red ~ li {
    color: red;
}
```

Result:
- Item 1 is not selected.
- Item 2 is not selected.
- Item 3 is selected.
- Item 4 is selected.

### Why?

The browser first identifies the `li` with the `red` class.

Then it selects all matching sibling `li` elements that appear after it.

It does not select previous siblings.

## 4.4 Adjacent Sibling Selector (`+`)

**Syntax:**

```css
li.red + li {
    background-color: red;
}
```

- Selects the immediate next sibling of the specified element.
- Uses the plus (`+`) symbol.
- Only the next matching element is selected.
- Both elements must share the same parent.

**HTML:**

```html
<ul>
    <li>Item 1</li>
    <li class="red">Item 2</li>
    <li>Item 3</li>
    <li>Item 4</li>
</ul>
```

**CSS:**

```css
li.red + li {
    color: red;
}
```

Only Item 3 is selected because it is the immediate next sibling of Item 2.

Item 4 is not selected.

### General Sibling vs Adjacent Sibling

| General Sibling (`~`) | Adjacent Sibling (`+`) |
|---|---|
| Selects all matching following siblings | Selects only the immediate next matching sibling |
| Can select multiple elements | Selects at most one element |
| `li.red ~ li` | `li.red + li` |

**Important note from the video:** A sibling is an element that shares the same parent with another element. Elements at different nesting levels are not siblings.

---

# 5. Pseudo-Classes

## What is a Pseudo-Class?

A pseudo-class is used to select an element based on a particular state or condition.

For example:
- When the user hovers over an element.
- When an input field is focused.
- When a checkbox is checked.
- When an element is the first or last child.

Pseudo-classes use a single colon (`:`).

There are two major groups covered here:

1. State-based pseudo-classes.
2. Position-based pseudo-classes.

# 5.1 State-Based Pseudo-Classes

## 5.1.1 Hover (`:hover`)

**Syntax:**

```css
button:hover {
    background-color: red;
}
```

- Selects elements that are being hovered over by the mouse.
- The style is applied when the user moves the mouse pointer over the element.

**Example:**

```html
<button>Submit</button>
```

```css
button {
    background-color: lightgray;
}

button:hover {
    background-color: red;
}
```

When the user moves the mouse over the button, its background changes to red.

When the mouse moves away, the hover state ends.

## 5.1.2 Focus (`:focus`)

**Syntax:**

```css
input:focus {
    background-color: yellow;
}
```

- Selects elements that currently have focus.
- Focus is commonly obtained by clicking an input field or navigating to it using the Tab key.
- It is useful for highlighting the element the user is currently interacting with.

**Example:**

```html
<input type="text" placeholder="Enter your name">
```

```css
input:focus {
    background-color: lightyellow;
    border: 2px solid green;
}
```

When the user clicks inside the input field, it receives focus and the styles are applied.

When focus moves elsewhere, those focus styles no longer apply.

## 5.1.3 Required (`:required`)

**Syntax:**

```css
input:required {
    border: 2px solid red;
}
```

- Selects input elements that have the `required` attribute.
- Useful for visually identifying mandatory form fields.

**Example:**

```html
<input type="text" required>
<input type="email">
```

```css
input:required {
    border: 2px solid red;
}
```

Only the first input is selected because it has the required attribute.

## 5.1.4 Checked (`:checked`)

**Syntax:**

```css
input:checked {
    outline: 2px solid green;
}
```

- Selects checkboxes and radio buttons that are currently checked.
- The selector responds to the checked state.

**Example:**

```html
<input type="checkbox" id="agree">
<label for="agree">I agree</label>
```

```css
input:checked {
    outline: 2px solid green;
}
```

When the user checks the checkbox, the selector matches it.

When the user unchecks it, the selector no longer matches.

## 5.1.5 Disabled (`:disabled`)

**Syntax:**

```css
input:disabled {
    background-color: lightgray;
}
```

- Selects form elements that are disabled.
- Usually used to indicate that a form field or button cannot currently be interacted with.

**Example:**

```html
<input type="text" disabled>
<button disabled>Submit</button>
```

```css
:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}
```

Both disabled elements receive the specified styles.

### State-Based Pseudo-Class Summary

| Pseudo-Class | Purpose |
|---|---|
| `:hover` | Element is hovered over |
| `:focus` | Element currently has focus |
| `:required` | Input has the required attribute |
| `:checked` | Checkbox or radio is checked |
| `:disabled` | Form element is disabled |

---

# 5.2 Position-Based Pseudo-Classes

These pseudo-classes select elements based on their position among their siblings.

For these examples, consider:

```html
<div>
    <span>One</span>
    <span>Two</span>
    <span>Three</span>
    <span>Four</span>
</div>
```

## 5.2.1 First Child (`:first-child`)

**Syntax:**

```css
span:first-child {
    color: red;
}
```

- Selects an element that is the first child inside its parent.
- The element must be the first child, not merely the first element matching the selector.

**Example:**

```html
<div>
    <span>First</span>
    <span>Second</span>
</div>
```

The first span is selected.

### Important point from the video

Consider:

```html
<ul>
    <li>Item 1</li>
    <li class="red">Item 2</li>
    <li>Item 3</li>
</ul>
```

```css
li.red:first-child {
    color: red;
}
```

Nothing is selected because the first child is Item 1, not Item 2.

`:first-child` does not mean the first element matching the entire selector. It checks whether the element is actually the first child.

## 5.2.2 Last Child (`:last-child`)

**Syntax:**

```css
span:last-child {
    color: red;
}
```

- Selects an element that is the last child inside its parent.
- The element must be the final child.

**Example:**

```html
<ul>
    <li>Item 1</li>
    <li>Item 2</li>
    <li>Item 3</li>
</ul>
```

```css
li:last-child {
    color: red;
}
```

Only Item 3 is selected.

## 5.2.3 Nth Child (`:nth-child()`)

**Syntax:**

```css
li:nth-child(2) {
    color: red;
}
```

- Selects an element based on its position among all siblings.
- We pass a number or a formula inside the parentheses.
- Counting starts from the first child.

**Example 1: Select the second child**

```css
li:nth-child(2) {
    color: red;
}
```

**Example 2: Select every second child**

```css
li:nth-child(2n) {
    background-color: lightgray;
}
```

This selects the even-numbered children:

- 2
- 4
- 6
- 8

**Example 3: Select every third child**

```css
li:nth-child(3n) {
    color: blue;
}
```

This selects:

- 3
- 6
- 9
- 12

### Understanding the `n` formula

The `n` represents a sequence of non-negative integers.

| Formula | Selected positions |
|---|---|
| `2n` | 2, 4, 6, 8... |
| `2n + 1` | 1, 3, 5, 7... |
| `3n` | 3, 6, 9, 12... |
| `3n + 1` | 1, 4, 7, 10... |
| `n` | All positions |
| `-n + 3` | First three positions |

For example:

```css
li:nth-child(2n + 1) {
    background-color: yellow;
}
```

This selects every odd-numbered child.

## 5.2.4 Nth Last Child (`:nth-last-child()`)

**Syntax:**

```css
li:nth-last-child(2) {
    color: red;
}
```

- Selects an element based on its position when counting from the end.
- Similar to `:nth-child()`, but counting starts from the last child.

**Example:**

```html
<ul>
    <li>One</li>
    <li>Two</li>
    <li>Three</li>
    <li>Four</li>
</ul>
```

```css
li:nth-last-child(2) {
    color: red;
}
```

The third item is selected because it is the second child when counting from the end.

## 5.2.5 Only Child (`:only-child`)

**Syntax:**

```css
span:only-child {
    color: red;
}
```

- Selects an element that is the only child of its parent.
- The parent must have exactly one child element.
- If there are other child elements, it will not match.

**Example:**

```html
<div>
    <span>Only Child</span>
</div>

<div>
    <span>First</span>
    <span>Second</span>
</div>
```

Only the span in the first div is selected.

---

# 5.3 Type-Based Position Selectors

The previous selectors count all element siblings.

But sometimes we want to select an element based on its position among elements of the same type.

This is where `of-type` selectors become useful.

Consider:

```html
<div>
    <b>Bold One</b>
    <span>Span One</span>
    <span>Span Two</span>
    <b>Bold Two</b>
</div>
```

## 5.3.1 First Of Type (`:first-of-type`)

**Syntax:**

```css
span:first-of-type {
    color: red;
}
```

- Selects the first element of a particular type inside its parent.
- Other element types do not affect its position.

In the example above, the first span is selected.

## 5.3.2 Last Of Type (`:last-of-type`)

**Syntax:**

```css
span:last-of-type {
    color: red;
}
```

- Selects the last element of its type inside the parent.
- Other element types do not affect the selection.

The second span is selected.

## 5.3.3 Nth Of Type (`:nth-of-type()`)

**Syntax:**

```css
span:nth-of-type(2) {
    color: red;
}
```

- Selects an element based on its position among siblings of the same type.
- Counting starts from the first element of that type.

**Example:**

```html
<div>
    <b>Bold</b>
    <span>First Span</span>
    <span>Second Span</span>
    <b>Another Bold</b>
</div>
```

The second span is selected.

**Another example:**

```css
span:nth-of-type(2n) {
    color: blue;
}
```

Selects every second span inside the parent.

## 5.3.4 Nth Last Of Type (`:nth-last-of-type()`)

**Syntax:**

```css
span:nth-last-of-type(2) {
    color: red;
}
```

- Selects an element based on its position among elements of the same type.
- Counting starts from the end.

For example, if there are four spans, this selects the third span from the beginning.

## 5.3.5 Only Of Type (`:only-of-type`)

**Syntax:**

```css
span:only-of-type {
    color: red;
}
```

- Selects an element if it is the only element of that particular type inside its parent.
- Other element types may still exist inside the parent.

**Example:**

```html
<div>
    <b>Bold Text</b>
    <span>Only Span</span>
</div>
```

The span is selected because it is the only span in the div.

### Only Child vs Only Of Type

This is an important distinction.

| `:only-child` | `:only-of-type` |
|---|---|
| Must be the only child element | Must be the only element of its type |
| No other element children allowed | Other types of elements are allowed |
| Checks all sibling elements | Checks siblings of the same type |

For example:

```html
<div>
    <b>Bold</b>
    <span>Span</span>
</div>
```

Here:
- `span:only-child` does not match.
- `span:only-of-type` matches.

## 5.3.6 Not Selector (`:not()`)

**Syntax:**

```css
li:not(.green) {
    color: red;
}
```

- Selects elements that do not match the selector passed inside `:not()`.
- It is used to exclude elements from a selection.
- You can pass another selector inside its parentheses.

**Example:**

```html
<ul>
    <li>Item 1</li>
    <li>Item 2</li>
    <li>Item 3</li>
    <li class="green">Item 4</li>
</ul>
```

```css
li:not(.green) {
    color: red;
}
```

Items 1, 2 and 3 are selected.

Item 4 is excluded because it has the `green` class.

**Remember:** `:not()` means select everything matching the outer selector except the elements that match the condition inside it.

---

# 6. Pseudo-Elements

## What are Pseudo-Elements?

Pseudo-elements allow us to style or create specific parts of an element without adding another actual HTML element.

They are represented using two colons (`::`).

The video focuses on two important pseudo-elements:

1. `::before`
2. `::after`

## 6.1 Before (`::before`)

**Syntax:**

```css
div::before {
    content: "Before";
}
```

- Creates a generated, empty inline element directly before the content of the selected element.
- The `content` property specifies what should be inserted.
- It can be used to add decorative content without modifying the HTML.

**Example:**

```html
<div class="box">
    Main Content
</div>
```

```css
.box::before {
    content: "Before ";
    color: red;
}
```

**Visual result:**

```text
Before Main Content
```

## 6.2 After (`::after`)

**Syntax:**

```css
div::after {
    content: "After";
}
```

- Creates a generated, empty inline element directly after the content of the selected element.
- The `content` property specifies what should be inserted.

**Example:**

```html
<div class="box">
    Main Content
</div>
```

```css
.box::after {
    content: " After";
    color: green;
}
```

**Visual result:**

```text
Main Content After
```

### Practical Example: Decorative Labels

```html
<p class="important">Complete your assignment</p>
```

```css
.important::before {
    content: "Important: ";
    color: red;
    font-weight: bold;
}
```

Result:

**Important:** Complete your assignment

### Before vs After

| `::before` | `::after` |
|---|---|
| Inserts generated content before the element's content | Inserts generated content after the element's content |
| Uses two colons | Uses two colons |
| Commonly used for decoration | Commonly used for decoration |

**Important:** The `content` property is required to generate content with these pseudo-elements. They do not create ordinary DOM elements in the HTML source.

---

# 7. Attribute Selectors

Attribute selectors allow us to select HTML elements based on their attributes and attribute values.

They use square brackets (`[]`).

For example, we can select:
- Elements having a particular attribute.
- Elements with an exact attribute value.
- Elements whose attribute values begin with a particular value.
- Elements whose attribute values end with a particular value.
- Elements whose attribute values contain a particular substring.

Consider:

```html
<input type="text" data-value="123">
<input type="text" data-value="456">
<input type="text" data-value="12345">
```

## 7.1 Has Attribute (`[a]`)

**Syntax:**

```css
[data-value] {
    border: 2px solid red;
}
```

- Selects elements that have the specified attribute.
- The value of the attribute does not matter.
- Only the presence of the attribute is checked.

**Example:**

```html
<input data-value="123">
<input data-value="456">
<input>
```

```css
input[data-value] {
    background-color: yellow;
}
```

The first two inputs are selected because they have the `data-value` attribute.

## 7.2 Exact Attribute (`[a="value"]`)

**Syntax:**

```css
[data-value="123"] {
    color: red;
}
```

- Selects elements whose specified attribute has exactly the given value.
- Both the attribute name and its value must match.

**Example:**

```html
<div data-value="123">First</div>
<div data-value="456">Second</div>
```

```css
[data-value="123"] {
    background-color: yellow;
}
```

Only the first div is selected.

## 7.3 Begins With Attribute (`[a^="value"]`)

**Syntax:**

```css
[data-value^="12"] {
    color: red;
}
```

- Selects elements whose attribute value starts with the specified text.
- Uses the caret symbol (`^`) followed by `=`.
- The specified text must appear at the beginning of the value.

**Example:**

```html
<div data-value="123">One</div>
<div data-value="124">Two</div>
<div data-value="213">Three</div>
```

```css
[data-value^="12"] {
    color: red;
}
```

The first and second divs are selected.

## 7.4 Ends With Attribute (`[a$="value"]`)

**Syntax:**

```css
[data-value$="23"] {
    color: red;
}
```

- Selects elements whose attribute value ends with the specified text.
- Uses the dollar sign (`$`) followed by `=`.
- The specified text must appear at the end of the value.

**Example:**

```html
<div data-value="123">One</div>
<div data-value="223">Two</div>
<div data-value="321">Three</div>
```

```css
[data-value$="23"] {
    color: red;
}
```

The first and second divs are selected.

## 7.5 Substring Attribute (`[a*="value"]`)

**Syntax:**

```css
[data-value*="23"] {
    color: red;
}
```

- Selects elements whose attribute value contains the specified text anywhere.
- Uses the asterisk (`*`) followed by `=`.
- The matching text can appear at the beginning, middle or end.

**Example:**

```html
<div data-value="123">One</div>
<div data-value="4235">Two</div>
<div data-value="456">Three</div>
```

```css
[data-value*="23"] {
    color: red;
}
```

The first and second divs are selected.

### Attribute Selector Summary

| Selector | Meaning | Example |
|---|---|---|
| `[a]` | Attribute exists | `[required]` |
| `[a="1"]` | Exact value | `[type="text"]` |
| `[a^="1"]` | Begins with | `[href^="https"]` |
| `[a$="1"]` | Ends with | `[href$=".pdf"]` |
| `[a*="1"]` | Contains anywhere | `[class*="box"]` |

### Easy Way to Remember

- `[]` → Check whether an attribute exists.
- `=` → Exact match.
- `^=` → Starts with.
- `$=` → Ends with.
- `*=` → Contains anywhere.

---

# 8. Complete CSS Selectors Reference Table

## Basic Selectors

| Selector | Meaning |
|---|---|
| `*` | Select all elements |
| `div` | Select all div elements |
| `.box` | Select elements with class box |
| `#header` | Select element with ID header |

## Combination Selectors

| Selector | Meaning |
|---|---|
| `div.box` | Div elements having class box |
| `div, p` | All div and paragraph elements |
| `div p` | Paragraphs inside div elements |
| `div > p` | Direct child paragraphs of div |
| `div ~ p` | Following sibling paragraphs of div |
| `div + p` | Immediate next sibling paragraph |

## State-Based Pseudo-Classes

| Selector | Meaning |
|---|---|
| `button:hover` | Button being hovered |
| `input:focus` | Input currently focused |
| `input:required` | Required inputs |
| `input:checked` | Checked inputs |
| `input:disabled` | Disabled inputs |

## Position-Based Pseudo-Classes

| Selector | Meaning |
|---|---|
| `a:first-child` | First child anchor |
| `a:last-child` | Last child anchor |
| `a:nth-child(2)` | Second child anchor |
| `a:nth-last-child(2)` | Second child anchor from the end |
| `a:only-child` | Anchor that is the only child |
| `a:first-of-type` | First anchor of its type |
| `a:last-of-type` | Last anchor of its type |
| `a:nth-of-type(2)` | Second anchor of its type |
| `a:nth-last-of-type(2)` | Second anchor of its type from the end |
| `a:only-of-type` | Only anchor of its type |
| `a:not(.red)` | Anchors without class red |

## Pseudo-Elements

| Selector | Meaning |
|---|---|
| `div::before` | Generated content before div content |
| `div::after` | Generated content after div content |

## Attribute Selectors

| Selector | Meaning |
|---|---|
| `[required]` | Has required attribute |
| `[type="text"]` | Exact attribute value |
| `[href^="https"]` | Attribute begins with https |
| `[href$=".pdf"]` | Attribute ends with .pdf |
| `[class*="box"]` | Attribute contains box |

---

# 9. Important Differences to Remember

| Concept | First selector | Second selector |
|---|---|---|
| Descendant vs Child | `div p` – any nesting level | `div > p` – direct child only |
| General vs Adjacent sibling | `div ~ p` – all following matching siblings | `div + p` – immediate next matching sibling |
| AND vs OR | `div.box` – both conditions | `div, .box` – either condition |
| Child vs Type | `span:nth-child(2)` – second child overall | `span:nth-of-type(2)` – second span |
| Only child vs Only type | `span:only-child` – only child overall | `span:only-of-type` – only span |
| Before vs After | `::before` – before content | `::after` – after content |
| Begins vs Ends | `^=` – beginning | `$=` – ending |

---

# 10. Practical Examples

## Example 1: Style Every Second List Item

```html
<ul>
    <li>HTML</li>
    <li>CSS</li>
    <li>JavaScript</li>
    <li>Python</li>
    <li>Flask</li>
</ul>
```

```css
li:nth-child(2n) {
    background-color: lightgray;
}
```

The second and fourth list items are selected.

## Example 2: Style All Buttons When Hovered

```css
button:hover {
    background-color: green;
    color: white;
}
```

Every button receives the styles when hovered over.

## Example 3: Select Inputs Without Required Attribute

```css
input:not(:required) {
    border: 1px solid gray;
}
```

Selects inputs that do not have the required attribute.

## Example 4: Style Links That Open HTTPS URLs

```css
a[href^="https"] {
    color: green;
}
```

Selects anchor elements whose href values begin with `https`.

## Example 5: Select the Immediate Paragraph After a Heading

```html
<h2>Introduction</h2>
<p>This paragraph is immediately after the heading.</p>
<p>This paragraph is not immediately after the heading.</p>
```

```css
h2 + p {
    color: red;
}
```

Only the first paragraph is selected.

## Example 6: Add Content Before and After a Heading

```html
<h2 class="title">CSS Selectors</h2>
```

```css
.title::before {
    content: "★ ";
    color: orange;
}

.title::after {
    content: " ★";
    color: orange;
}
```

The stars are generated using pseudo-elements without adding them to the HTML.

---

# 11. Final Revision – Selector Symbols

| Symbol | Purpose |
|---|---|
| `*` | Universal selector |
| `.` | Class selector |
| `#` | ID selector |
| `,` | OR / selector list |
| No space | Combine selectors (AND) |
| Space | Descendant |
| `>` | Direct child |
| `~` | General sibling |
| `+` | Adjacent sibling |
| `:` | Pseudo-class |
| `::` | Pseudo-element |
| `[]` | Attribute selector |
| `=` | Exact attribute value |
| `^=` | Attribute starts with |
| `$=` | Attribute ends with |
| `*=` | Attribute contains |

## Final Takeaways

1. Classes are generally the most flexible selectors for reusable styling.
2. Descendant selectors can select elements at any nesting level.
3. Direct child selectors select only immediate children.
4. General sibling selectors select all matching following siblings.
5. Adjacent sibling selectors select only the immediate next matching sibling.
6. Pseudo-classes select elements based on their state or position.
7. Pseudo-elements allow us to generate and style content around an element's actual content.
8. Attribute selectors help us target elements based on their attributes and values.
9. `:nth-child()` counts all element siblings, whereas `:nth-of-type()` counts siblings of the same type.
10. Use the cheat sheet as a reference rather than trying to memorize every selector.

**The main objective of CSS selectors is to target the exact HTML elements we want to style, without unnecessarily affecting other elements.**