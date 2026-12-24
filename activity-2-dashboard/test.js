// Optional Node.js test runner with a small simulated DOM, not a real browser.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");

class Element {
    constructor(value = "") {
        this.value = value;
        this.children = [];
        this.listeners = {};
        this.text = "";
    }
    get textContent() { return this.text; }
    set textContent(text) { this.text = text; this.children = []; }
    appendChild(child) { this.children.push(child); }
    addEventListener(event, handler) {
        (this.listeners[event] ||= []).push(handler);
    }
    fire(event) {
        for (const handler of this.listeners[event] || []) handler();
    }
}
const elements = {
    statusFilter: new Element("all"),
    completeAll: new Element(),
    resetTasks: new Element(),
    summary: new Element(),
    message: new Element(),
    taskList: new Element()
};
const source = fs.readFileSync(path.join(__dirname, "script.js"), "utf8");
vm.runInNewContext(source, {
    document: {
        getElementById: id => elements[id],
        createElement: () => new Element()
    }
});

const initial = [
    "Read HTML notes - 25 minutes - Pending",
    "Practice CSS - 30 minutes - Completed",
    "Solve JavaScript exercises - 45 minutes - Pending",
    "Review quiz - 15 minutes - Pending"
];
const pending = initial.filter(label => label.endsWith("Pending"));
const completed = initial.filter(label => label.endsWith("Completed"));
const allCompleted = initial.map(label => label.replace("Pending", "Completed"));

function select(value) {
    elements.statusFilter.value = value;
    elements.statusFilter.fire("change");
}
function click(id) { elements[id].fire("click"); }
function verify(filter, rows, minutes, message = "") {
    const actualRows = elements.taskList.children.map(child => child.textContent);
    assert.equal(elements.statusFilter.value, filter);
    assert.deepEqual(actualRows, rows);
    assert.equal(elements.summary.textContent, rows.length + (rows.length === 1 ? " task, " : " tasks, ") + minutes + " minutes");
    assert.equal(elements.message.textContent, message);
    assert.equal(elements.statusFilter.listeners.change.length, 1);
    assert.equal(elements.completeAll.listeners.click.length, 1);
    assert.equal(elements.resetTasks.listeners.click.length, 1);
    return elements.statusFilter.value + "; " + elements.summary.textContent +
        "; " + (message || actualRows.join("; "));
}
const results = [];
function test(id, action) {
    try { results.push([id, action(), "PASS", "None"]); }
    catch (error) { results.push([id, String(error.message).replace(/\n/g, " "), "FAIL", "Review and correct"]); }
}

test("T1", () => verify("all", initial, 115));
test("T2", () => { select("pending"); return verify("pending", pending, 85); });
test("T3", () => { select("completed"); return verify("completed", completed, 30); });
test("T4", () => {
    select("all"); verify("all", initial, 115);
    select("pending"); verify("pending", pending, 85);
    select("all"); return verify("all", initial, 115);
});
test("T5", () => {
    select("pending"); click("completeAll");
    return verify("pending", [], 0, "No tasks match this filter.");
});
test("T6", () => { select("completed"); return verify("completed", allCompleted, 115); });
test("T7", () => {
    click("completeAll"); verify("completed", allCompleted, 115);
    click("completeAll"); return verify("completed", allCompleted, 115);
});
test("T8", () => { click("resetTasks"); return verify("all", initial, 115); });
test("T9", () => { select("pending"); return verify("pending", pending, 85); });
test("T10", () => {
    click("resetTasks"); verify("all", initial, 115);
    click("resetTasks"); verify("all", initial, 115);
    select("completed"); verify("completed", completed, 30);
    select("pending"); verify("pending", pending, 85);
    select("all"); return verify("all", initial, 115) + "; no simulated execution errors";
});
const header = "# Test record — Study Task Dashboard\n\n" +
    "Executed script.js in Node.js " + process.version + " using simulated DOM elements and actual event-handler calls. The rows below are observed results. The test runner does not replace real browser console inspection or screenshots.\n\n" +
    "| Case ID | Actual result | Pass/fail | Correction made |\n|---|---|---|---|\n";
const report = header + results.map(row => "| " + row.join(" | ") + " |").join("\n") +
    "\n\nResult: " + results.filter(row => row[2] === "PASS").length + "/" + results.length + " passed. Event listeners are registered once; every case checks exact row order, texts, counts, minutes, selected filter, and empty message.\n";
fs.writeFileSync(path.join(__dirname, "test-record.md"), report);
console.log(report);
if (results.some(row => row[2] === "FAIL")) process.exitCode = 1;
