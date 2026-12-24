window.MAD1_QUIZ_BANKS = window.MAD1_QUIZ_BANKS || {};
window.MAD1_QUIZ_BANKS["git"] = { questions: [
{
  "id": "6406531852136",
  "type": "single",
  "topic": "Merging Git branches",
  "prompt": "You are on the main branch and want to merge feature1 and feature2 into it. What is the correct command sequence?",
  "options": [
    {
      "id": "a",
      "code": "git merge feature1\ngit merge feature2"
    },
    {
      "id": "b",
      "code": "git checkout feature1\ngit merge feature2\ngit merge main"
    },
    {
      "id": "c",
      "code": "git checkout feature1\ngit merge feature2\ngit checkout main\ngit merge feature1"
    },
    {
      "id": "d",
      "code": "git merge feature1\ngit checkout feature2\ngit merge main"
    }
  ],
  "answer": [
    "a"
  ],
  "explanation": "While on main, each git merge integrates the named branch into main. The other sequences switch branches or merge in a different direction."
},
{
  "id": "6406532265551",
  "type": "multiple",
  "topic": "Git merge conflicts",
  "prompt": "Which statements about Git conflict resolution are true?",
  "options": [
    {
      "id": "a",
      "text": "Conflicts occur when Git automatically merges conflicting changes without user intervention."
    },
    {
      "id": "b",
      "text": "Pushing before pulling is always rejected by Git to prevent merge conflicts."
    },
    {
      "id": "c",
      "text": "Merge conflicts must be resolved in the conflicted files."
    },
    {
      "id": "d",
      "text": "After resolving conflicts, run git add and git commit to complete a merge."
    }
  ],
  "answer": [
    "c",
    "d"
  ],
  "explanation": "Resolve the conflicting changes, stage the resolved files, and complete the merge. A push is not always rejected merely because you have not pulled; rejection depends on the branch histories. The paper marks the second statement, but its wording is too broad."
},
{
  "id": "6406531404642",
  "type": "single",
  "topic": "Git push after a remote change",
  "prompt": "A teammate pushed a new commit before you ran git push. What is the best next step if your push is rejected?",
  "code": "git status\ngit add .\ngit commit -m \"Fixed header bug\"\ngit push\ngit pull",
  "options": [
    {
      "id": "a",
      "text": "Your local commit will be rejected because the remote is ahead."
    },
    {
      "id": "b",
      "text": "Git push automatically merges the remote changes."
    },
    {
      "id": "c",
      "text": "Git status always reports the conflict before pushing."
    },
    {
      "id": "d",
      "text": "Pull and integrate the remote changes, then push again."
    }
  ],
  "answer": [
    "d"
  ],
  "explanation": "A non-fast-forward push is normally rejected. Fetch and integrate the remote changes before pushing. Conflicts can still require manual resolution."
},
{
  "id": "6406531423232",
  "type": "single",
  "topic": "Merging two feature branches",
  "prompt": "You are on feature2. Which commands merge feature1 and feature2 into main?",
  "options": [
    {
      "id": "a",
      "code": "git merge feature1\ngit merge feature2\ngit merge main"
    },
    {
      "id": "b",
      "code": "git checkout feature1\ngit merge feature2\ngit merge main"
    },
    {
      "id": "c",
      "code": "git checkout main\ngit merge feature1\ngit merge feature2"
    },
    {
      "id": "d",
      "code": "git merge main\ngit merge feature1\ngit merge feature3"
    }
  ],
  "answer": [
    "c"
  ],
  "explanation": "Check out main first, then merge each feature branch into the current branch."
}
] };
