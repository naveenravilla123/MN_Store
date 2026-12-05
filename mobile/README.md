# MN Store Android

The app uses the deployed MN Store storefront and the same admin-managed database.
Home, catalog search, product details, cart, registration, email/password sign-in,
addresses, COD checkout, orders and order notifications use the existing storefront.
Store logos, promotions, prices and stock come from the same admin settings and catalog.

## Run

1. Deploy the repository's website and PHP API to the MN Store HTTPS domain.
2. In this directory, run `npm ci` and copy `.env.example` to `.env`.
3. Set `EXPO_PUBLIC_STORE_URL` to the HTTPS origin, without a path.
4. Run `npm start` and open the project using a matching Expo development environment,
   or run `npm run android` with an Android emulator available.

Use the `preview` EAS profile for an Android APK or `production` for a store build.
Set the same `EXPO_PUBLIC_STORE_URL` in the selected EAS build environment, and
initialize EAS for your Expo account before starting your first build. The Android
package ID is `com.mnstore.shopping`. Confirm ownership before publishing.

## Test against your local website

Keep the PHP API and Vite running on your computer. If Vite is serving your website
at `http://127.0.0.1:5174/`, put this in `mobile/.env` for the standard Android emulator:

```dotenv
EXPO_PUBLIC_STORE_URL=http://10.0.2.2:5174
```

For a physical Android phone, run Vite with `npm run dev -- --host 0.0.0.0 --port 5174`
and use `http://<your-computer-LAN-IP>:5174` in `mobile/.env`. Open the same URL
in the phone’s browser first to confirm it can reach your computer from the same Wi-Fi.
Restart Expo after changing the address. Local HTTP is available in development
only. Preview and production release builds require HTTPS.

## Acceptance checks on the deployed store

- Change a test product's price, stock or image in Admin and refresh both storefronts.
- Sign in with a test customer and place one COD order through each storefront.
- Confirm both orders appear in Admin → Orders with the appropriate source and stock is deducted once per order.
- Change the status in Admin and confirm the update appears in the customer's account.
- Verify Android Back, reopening the app, and a connection failure followed by Retry.

Google sign-in continues on the website. Android uses email/password sign-in because
the current website Google flow opens a browser popup. The app receives the existing
in-app order notifications. OS push notifications require a separate integration.
