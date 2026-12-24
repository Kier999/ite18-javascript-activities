# Individual exit review (Activity 2)

Practice explaining these in your own words.

1. **What does a helper return?** getVisibleTasks returns a new array containing only the tasks that match the selected filter. render uses it to create rows and calculate totals.
2. **Why use filter, map and reduce?** filter chooses which tasks are visible, map converts those tasks to display strings, and reduce adds their minutes into one number.
3. **Why ordinary complete() syntax?** this refers to the task object when we call task.complete(). An arrow function does not bind its own this, so it would not reliably refer to that task.
4. **Why is early var undefined but early let fails?** Both declarations have bindings created before execution. var is already initialized to undefined; let is uninitialized until its declaration executes, so early access throws a ReferenceError.
5. **Trace Mark all completed.** The click listener calls markAllCompleted, which loops over all stored tasks and invokes complete(), then calls render. render filters again, clears old rows, calculates count/minutes and displays the correct filtered view. Mutating data alone does not automatically update the DOM.
