# BINARIO – demo app (PWA)

*Eat well. Right on time.* Demo of the BINARIO app for the Bocconi group project: healthy meals at Milano Centrale, with smart-locker pick-up or the lounge.

## Installing on iPhone
1. Open the link in **Safari** (it has to be Safari).
2. Share → **Add to Home Screen**. A BINARIO icon appears and the app opens full screen.
3. Open it once while online. After that it **works offline** too (airplane mode is fine), so the Bocconi Wi-Fi doesn't matter.

## Suggested demo script (≈3 min)
1. **Home** → "Locker Pick-Up – Grab & Go".
2. **Menu** → *Pollo alla griglia* → customise (extra protein, avocado, remove an ingredient), add a dessert and water → the **meal deal** is applied automatically.
3. **Cart** → Locker → **Smart scheduling**: pick your train (the slot 15 min before departure is suggested), 5-minute slots, **time-based surcharge** (+€1 / +€2 / unavailable under 15 min).
4. **Checkout** → Apple Pay → **Order confirmed**: QR, Locker #B12 (hot) + cold locker, train, live status → "Simulate locker scan".
5. **Journey Club** → points, rewards (redeem with QR), quiz *"Bored on the train? Scan me."*
6. **BINARIO Card**: Profile → *Demo mode* → "Set up Card unlock (€495)" → place any order → **BINARIO Card unlocked** animation, and from then on no last-minute surcharge.

Profile → *Full demo reset* restores the initial state before the presentation.

## Business rules implemented (from the slides)
- Prices and allergens: slides 13–14. Meal deals and couple travel are applied automatically (best combination).
- Surcharge: ≥30 min €0 · 20–29 min +€1 · 15–19 min +€2 · <15 min unavailable (slide 16).
- Lounge: access with spend ≥ €14 (slide 33). Hot lockers ≥65 °C for meals, cold 0–4 °C for desserts/snacks/drinks (slide 34).
- Journey Club: 1 pt = €1; rewards 50/100/200/250/350 (slide 18).
- BINARIO Card: €500 within 12 months, tracked separately from points; member prices −10% on snacks/drinks, 2 free lounge entries/month, no surcharge (slides 19, 37).

To change prices, rewards or questions: `js/data.js`. Strings: `js/i18n.js` (IT/EN).

## Development
- Local: `python -m http.server 8000` from this folder.
- After every change: `python -I tools/build_sw.py` (updates the offline cache).
- Images were extracted from the presentation PDF with `tools/extract_images.py`.

Nutrition values, trains and the QR codes are simulated for the demo.
