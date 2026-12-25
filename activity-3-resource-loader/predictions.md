# Predictions A–F
These are predicted answers; run each original snippet independently and record whether it matches.

A. Hello appears immediately because greet() calls the function during registration. Its undefined return does not register greet for later clicks. Correct: button.addEventListener("click", greet);

B. 1, 2, 1, 3. Each call to makeCounter creates a separate n; b starts from zero even after a has been called twice.

C. A, B, C, D. A and B are synchronous, C is a promise microtask, and D is a timer task. A zero delay makes the timer eligible later, not immediately; synchronous code and queued microtasks run first.

D. undefined. The block handler does not return its calculation. Correct: .then(n => { return n * 2; }). Returning 6 passes it to the next handler.

E. outside, Offline, cleanup. Success does not appear because the awaited promise rejects. Await suspends the async function, allowing the outside synchronous statement to run before the rejection continuation.

F. ReferenceError: this cannot be used before super() in a derived constructor. Correct order: super(title); this.minutes = minutes; The parent constructor initializes this before the derived constructor accesses it.

Verification: record actual outputs and whether each prediction matched after running the snippets.
