# Registration QA Training App — Cypress UI Edition

## Windows setup
1. Extract the ZIP.
2. Open Command Prompt in the `registration_app` folder (File Explorer address bar: type `cmd` and press Enter).
3. Run:
   ```bat
   py -m venv .venv
   .venv\Scripts\activate
   pip install -r requirements.txt
   python app.py
   ```
4. Browse to http://127.0.0.1:5000. Keep the terminal open while testing. Stop with Ctrl+C.

## API
- `GET /api/health` — returns `{"status":"ok"}`.
- `POST /api/register` — accepts JSON fields `full_name`, `email`, `phone`, `dob`, `gender`, `password`, `confirm_password`, `terms`.
- Success: HTTP 201. Validation errors: HTTP 400. Duplicate email: HTTP 409.
- Data is stored in local SQLite (`registration.db`); passwords are hashed.

## Cypress selectors
Stable `data-testid` attributes are provided for the page, form, sections, labels, inputs, radio options, errors, terms checkbox, submit button, loading state, messages, and login navigation.

Example:
```javascript
cy.get('[data-testid="full-name-input"]').type('Taylor Example');
cy.get('[data-testid="email-input"]').type('taylor@example.test');
cy.get('[data-testid="register-button"]').click();
cy.get('[data-testid="email-error"]').should('be.visible');
```
Use `[data-testid="..."]` selectors rather than CSS classes or DOM position selectors.

## Reset test data
Stop the server and delete `registration.db`. It will be recreated automatically on next start.

## Training app limitations
This is a local training app, not production software. It does not include email verification, real login, password complexity, age restrictions, CSRF protection, rate limiting, or production security hardening.
