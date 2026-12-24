# Test record — Study Task Dashboard

Executed script.js in Node.js v24.24.0 using simulated DOM elements and actual event-handler calls. The rows below are observed results. The test runner does not replace real browser console inspection or screenshots.

| Case ID | Actual result | Pass/fail | Correction made |
|---|---|---|---|
| T1 | all; 4 tasks, 115 minutes; Read HTML notes - 25 minutes - Pending; Practice CSS - 30 minutes - Completed; Solve JavaScript exercises - 45 minutes - Pending; Review quiz - 15 minutes - Pending | PASS | None |
| T2 | pending; 3 tasks, 85 minutes; Read HTML notes - 25 minutes - Pending; Solve JavaScript exercises - 45 minutes - Pending; Review quiz - 15 minutes - Pending | PASS | None |
| T3 | completed; 1 task, 30 minutes; Practice CSS - 30 minutes - Completed | PASS | None |
| T4 | all; 4 tasks, 115 minutes; Read HTML notes - 25 minutes - Pending; Practice CSS - 30 minutes - Completed; Solve JavaScript exercises - 45 minutes - Pending; Review quiz - 15 minutes - Pending | PASS | None |
| T5 | pending; 0 tasks, 0 minutes; No tasks match this filter. | PASS | None |
| T6 | completed; 4 tasks, 115 minutes; Read HTML notes - 25 minutes - Completed; Practice CSS - 30 minutes - Completed; Solve JavaScript exercises - 45 minutes - Completed; Review quiz - 15 minutes - Completed | PASS | None |
| T7 | completed; 4 tasks, 115 minutes; Read HTML notes - 25 minutes - Completed; Practice CSS - 30 minutes - Completed; Solve JavaScript exercises - 45 minutes - Completed; Review quiz - 15 minutes - Completed | PASS | None |
| T8 | all; 4 tasks, 115 minutes; Read HTML notes - 25 minutes - Pending; Practice CSS - 30 minutes - Completed; Solve JavaScript exercises - 45 minutes - Pending; Review quiz - 15 minutes - Pending | PASS | None |
| T9 | pending; 3 tasks, 85 minutes; Read HTML notes - 25 minutes - Pending; Solve JavaScript exercises - 45 minutes - Pending; Review quiz - 15 minutes - Pending | PASS | None |
| T10 | all; 4 tasks, 115 minutes; Read HTML notes - 25 minutes - Pending; Practice CSS - 30 minutes - Completed; Solve JavaScript exercises - 45 minutes - Pending; Review quiz - 15 minutes - Pending; no simulated execution errors | PASS | None |

Result: 10/10 passed. Event listeners are registered once; every case checks exact row order, texts, counts, minutes, selected filter, and empty message.
