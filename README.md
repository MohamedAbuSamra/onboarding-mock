# onboarding-mock

Static HTML prototype for **Pulse pharmacy onboarding** — welcome, inventory upload flow, completion state, optional profile/POS settings, and offboarding.

## Live demo

After GitHub Pages is enabled, open:

**https://mohamedabusamra.github.io/onboarding-mock/**

## Local preview

```bash
python3 -m http.server 8765
```

Then open `http://localhost:8765/index.html`

## Flow

1. **Welcome** (`index.html`) — Start onboarding or skip to settings
2. **Inventory pending** (`onboarding.html`) — Upload / go live
3. **Inventory complete** (`onboarding-complete.html`) — Reward unlocked + next steps banner
4. **Optional setup** (`optional-setup.html`) — Pharmacy profile & POS settings
5. **Workspace** (`app.html`) — Dashboard & Point of Sale demo
6. **Offboarding** (`offboarding.html`) — Cancel subscription & delete account
