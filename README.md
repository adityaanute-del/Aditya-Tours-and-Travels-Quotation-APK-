# ADITYA Quotation System

A mobile-friendly quotation PWA starter for ADITYA TOUR'S AND TRAVELS.

## Files
- `index.html` – app interface
- `style.css` – responsive styling and print layout
- `app.js` – calculations, local saving, WhatsApp sharing and customer print/PDF
- `manifest.webmanifest` – installable PWA settings
- `sw.js` – offline caching
- `icons/` – app icons

## Current defaults
- Hyundai Aura: ₹14/km
- Maruti Suzuki Ertiga: ₹16/km

Rates are editable in the app. Saved quotations are stored only in the current browser/device. No cloud sync or customer database is included in this starter version.

## Test locally
Open `index.html` in a browser. PWA installation and offline caching require HTTPS hosting (for example GitHub Pages).

## Customer PDF
Use **Customer quotation PDF / Print**, then choose **Save as PDF** in Android's print dialog. Internal costs and estimated profit are intentionally excluded from the customer printout.

## Important
Verify toll, parking, driver, fuel, partner and other costs before sending a quote. The profit figure is an estimate based only on values entered.
