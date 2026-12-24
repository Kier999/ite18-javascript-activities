// Optional Node.js test runner. Executes script.js with simulated browser dialogs.
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const assert = require("node:assert/strict");

const source = fs.readFileSync(path.join(__dirname, "script.js"), "utf8");
const receipt = (category, subtotal, discount, total, count) =>
    ({ category, subtotal, discount, total, count });
const scenarios = [
    ["T1", ["Mika", "student", "2", "1", "3"], receipt("student", "240.00", "24.00", "216.00", 5)],
    ["T2", ["Mika", "staff", "1", "1", "1"], receipt("staff", "150.00", "7.50", "142.50", 5)],
    ["T3", ["Mika", "guest", "1", "0", "2"], receipt("guest", "90.00", "0.00", "90.00", 5)],
    ["T4", ["Mika", "visitor", "1", "0", "0"], receipt("guest", "50.00", "0.00", "50.00", 5)],
    ["T5", ["Mika", " Student ", "1", "0", "0"], receipt("student", "50.00", "5.00", "45.00", 5)],
    ["T6", ["Mika", "guest", "0", "0", "0"], { message: "No items ordered.", count: 5 }],
    ["T7", ["Mika", "guest", "10", "10", "10"], receipt("guest", "1500.00", "0.00", "1500.00", 5)],
    ["T8", ["Mika", "guest", "abc"], { message: "Error: Quantity must be a whole number from 0 to 10.", count: 3 }],
    ["T9", ["Mika", "guest", ""], { message: "Error: Quantity cannot be blank.", count: 3 }],
    ["T10a (-1)", ["Mika", "guest", "-1"], { message: "Error: Quantity must be a whole number from 0 to 10.", count: 3 }],
    ["T10b (1.5)", ["Mika", "guest", "1.5"], { message: "Error: Quantity must be a whole number from 0 to 10.", count: 3 }],
    ["T10c (11)", ["Mika", "guest", "11"], { message: "Error: Quantity must be a whole number from 0 to 10.", count: 3 }],
    ["T11a (name)", [null], { message: "Order cancelled.", count: 1 }],
    ["T11b (category)", ["Mika", null], { message: "Order cancelled.", count: 2 }],
    ["T11c (quantity)", ["Mika", "student", null], { message: "Order cancelled.", count: 3 }],
    ["T12", ["   "], { message: "Error: Customer name cannot be blank.", count: 1 }],
    ["T13", ["Mika", "", "1", "0", "0"], receipt("guest", "50.00", "0.00", "50.00", 5)],
    ["T14", ["Mika", "guest", "Infinity"], { message: "Error: Quantity must be a whole number from 0 to 10.", count: 3 }],
    ["Extra 1", ["  Mika  ", " STAFF ", " 1 ", "0", "1"], receipt("staff", "70.00", "3.50", "66.50", 5)],
    ["Extra 2", ["Mika", "guest", "1", null], { message: "Order cancelled.", count: 4 }],
    ["Extra 3", ["Mika", "guest", "1", "1", null], { message: "Order cancelled.", count: 5 }]
];

const results = [];
for (const [id, inputs, expected] of scenarios) {
    let prompts = 0;
    const alerts = [], logs = [];
    let actual = "";
    try {
        vm.runInNewContext(source, {
            prompt: () => {
                assert.ok(prompts < inputs.length, "Unexpected extra prompt");
                return inputs[prompts++];
            },
            alert: message => alerts.push(message),
            console: { log: message => logs.push(message) }
        }, { timeout: 1000 });

        assert.equal(prompts, expected.count);
        assert.equal(alerts.length, 1);
        assert.deepEqual(logs, alerts);
        actual = alerts[0];

        if (expected.message) {
            assert.equal(actual, expected.message);
            assert.ok(!actual.includes("RECEIPT"));
            actual += " (" + prompts + " prompt(s); no receipt)";
        } else {
            const rows = actual.split("\n");
            const prices = [50, 80, 20];
            const names = ["Rice meal", "Chicken meal", "Juice"];
            const qty = inputs.slice(2).map(Number);
            for (let i = 0; i < 3; i++) {
                assert.ok(rows.includes(names[i] + ": " + qty[i] +
                    " x PHP " + prices[i].toFixed(2) + " = PHP " +
                    (prices[i] * qty[i]).toFixed(2)));
            }
            assert.ok(rows.includes("Customer: " + inputs[0].trim().toUpperCase()));
            assert.ok(rows.includes("Category: " + expected.category));
            assert.ok(rows.includes("Subtotal: PHP " + expected.subtotal));
            const rate = expected.category === "student" ? 10 :
                expected.category === "staff" ? 5 : 0;
            assert.ok(rows.includes("Discount (" + rate + "%): PHP " + expected.discount));
            assert.ok(rows.includes("Total: PHP " + expected.total));
            actual = rows.filter(row => /^(Customer:|Category:|Subtotal:|Discount|Total:)/.test(row)).join("; ");
        }
        results.push([id, actual, "PASS", "None"]);
    } catch (error) {
        results.push([id, actual || String(error.message), "FAIL", "Review and correct"]);
    }
}
const header = "# Test record — Campus Canteen Order Calculator\n\n" +
    "Executed script.js using Node.js " + process.version + " with simulated prompt, alert, and console methods. Each row is the actual observed output, checked against the required behavior. Browser screenshots must be captured separately; this is not a browser screenshot test.\n\n" +
    "| Case ID | Actual result | Pass/fail | Correction made |\n|---|---|---|---|\n";
const report = header + results.map(row => "| " + row.join(" | ") + " |").join("\n") +
    "\n\nResult: " + results.filter(row => row[2] === "PASS").length + "/" + results.length + " passed. T10 and T11 include three subcases each; the extra cases check spaces and later cancellation.\n";
fs.writeFileSync(path.join(__dirname, "test-record.md"), report);
console.log(report);
if (results.some(row => row[2] === "FAIL")) process.exitCode = 1;
