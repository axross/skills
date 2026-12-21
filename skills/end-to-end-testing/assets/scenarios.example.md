# Scenario Catalog (example)

Copy this Markdown file into the project's E2E directory (e.g. `e2e/scenarios.md`). Replace the rows with real journeys, one per user or client journey. Keep untested journeys with honest priorities to expose gaps.

This table supplies the denominator to your project's coverage gate. It has no executable or exit status. Parse Id, Title, Area and Priority case-insensitively by header in any order, ignoring extra columns. Join tests by stable dotted Id. This example marks manual journeys in the title. Priority remains `must`, `should` or `may`.

| Id                       | Title                                     | Area     | Priority |
| ------------------------ | ----------------------------------------- | -------- | -------- |
| cards.browse             | Visitor browses and filters the card list | cards    | must     |
| cards.detail             | Visitor opens a card and reads its detail | cards    | must     |
| checkout.payment.ok      | Buyer completes checkout and pays         | checkout | must     |
| checkout.payment.decline | Declined card shows a recoverable error   | checkout | should   |
| account.signout          | Signed-in user signs out                  | account  | may      |
| fetch.remote.import      | Import from a third-party site (manual)   | fetch    | may      |
