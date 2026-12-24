# Activity 2 — Study Task Dashboard

Name: Kier D. Villacura  
Section: FNHX1  
Work arrangement: Individual

## Predictions

**A. Result:** undefined. The function calculates minutes / 60 but never returns it. Corrected:

```js
function minutesToHours(minutes) { return minutes / 60; }
```

The corrected call returns 1.5.

**B.** filter produces [30, 45]. map produces [60, 90]. reduce adds those two values starting from 0, so result is 150.

**C.** true. Calling task.complete() makes this refer to task and changes its done property. const prevents reassigning the task variable to another object, not modifying its properties.

**D.** Run 1 prints undefined because the var binding is initialized with undefined before its assignment. Run 2 throws a ReferenceError because let cannot be read before its initialization (the temporal dead zone).

**E.** render() calls render immediately and supplies its return value, undefined, to addEventListener instead of a callable handler (a browser treats undefined as a null listener here, so nothing runs on the click). Pass the function itself:

```js
button.addEventListener("click", render);
```

## Short plan

Dropdown change → render() → getVisibleTasks() → filter matching objects → map objects into labels → reduce visible minutes → clear previous rows/message → display count/minutes and the new rows.

Each task has:
- title: text
- minutes: number
- completed: boolean
- complete(): sets this.completed to true
- describe(): returns a string with the title, minutes and status

| Function | Receives | Returns or effect |
|---|---|---|
| createTask | title, minutes, completed | One fresh task object |
| createInitialTasks | Nothing | Fresh array of the four starting tasks |
| getVisibleTasks | Task array, filter value | A new array of matching task objects |
| getTotalMinutes | Visible task array | Sum of visible minutes, or 0 for no tasks |
| render | Nothing | Updates the page using current tasks and selected filter |
| markAllCompleted | Nothing | Calls complete() for each stored task and renders |
| reset | Nothing | Replaces tasks with new initial objects, selects All, renders |

Use let for tasks because reset reassigns the array. Use const for DOM elements and helper values that do not need reassignment.

Mark all completed always loops over the stored array, even when a filter hides some items. Reset calls createInitialTasks again so previously mutated objects cannot affect the starting statuses.
