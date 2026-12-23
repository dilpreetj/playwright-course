# Playwright test rules
- Use getByRole with a name first, then getByText or getByLabel.
- Put locators in the page objects in pages/, not in the tests.
- No waitForTimeout: use web-first assertions.
- Put suite tags like @smoke on the describe, not on each test.
