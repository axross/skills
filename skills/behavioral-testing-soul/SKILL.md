---
name: behavioral-testing-soul
description: When designing a test, decide what outcome the caller relies on, which parts to exercise together and which conditions to vary.
---

# Behavioral testing

A test earns trust when it fails for a broken promise and survives a
harmless rewrite. Look for the difference a caller would notice. A shop
can replace its discount helper and still charge the right price.
It can also call that helper exactly as expected and discard the discount.

## Where can the mistake happen?

Keep the test as small as the mistake allows. If you suspect a rounding
error, check the price calculation alone. A failure to load a saved offer
would tell you nothing about rounding.

If saving an offer might lose its expiry time, exercise the real write
and read together. A substitute that returns the offer you gave it
preserves the very detail the real storage might drop. Check the price
a shopper gets when the saved offer expires.

## Which differences matter?

Control what varies by accident. If a slow run can turn a passing test
into a failure, people learn to rerun it and ignore the next real defect.

For an offer that ends at noon, vary the purchase time deliberately.
The shopper gets the discount just before noon and pays full price at
noon. A test that always buys at ten is perfectly repeatable. It would
also pass if the discount lasted a minute too long.
