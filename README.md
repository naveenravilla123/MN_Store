# MN Store

MN Store is a supermarket storefront and management portal adapted from the Suvarna storefront. It includes grocery departments, pack sizes and product attributes, search, wishlist, cart, cash-on-delivery checkout, customer accounts and order tracking. Administrators can manage products, stock, categories, banners, promotional cards, offers, videos, customer accounts, orders, enquiries, store settings and policies.

## Run locally

Use Node.js 20 or newer, PHP 8.2 or newer with PDO_PGSQL, and PostgreSQL. Create a local PostgreSQL database and user, then copy `public/api/config.example.php` to `public/api/config.php`. Set `db_driver` to `pgsql`, configure the database host, port, name, user and password, and set `master_admin_email` plus a long random `admin_setup_key`.

In one terminal, start the PHP API from the repository root with `php -d extension=pdo_pgsql -S 127.0.0.1:8000 -t public`. In another terminal, run `npm ci` and `npm run dev`; the Vite development server proxies `/api` requests to PHP. Open `/admin/login?setup=1` to create the configured master admin, then sign in at `/admin/login`. Build the frontend with `npm run build`.

## Deploy to Hostinger or Apache

1. Create a separate MySQL database and database user for MN Store. Enable PHP 8.2 or newer with PDO MySQL, mbstring and fileinfo.
2. Run `npm ci` and `npm run build`. Copy the contents of `dist/`, including the hidden `.htaccess` files, to the MN Store domain's web root. The server must execute PHP and allow Apache rewrite rules. The upload directory must be writable by PHP.
3. Copy `api/config.example.php` to `api/config.php` on the server. Fill in the database credentials, master admin email and a long random setup key. For password resets, set the HTTPS site URL and a working sender on the same domain. Keep the config out of Git and preserve it and the uploads directory on redeploys.
4. Open `/admin/login?setup=1` on the deployed domain. Enter the configured admin email, setup key and a new password. Clear the key after setup, then sign in at `/admin/login` to initialize the shared store.
5. In Admin → Settings, enter the store's contact information. A newly initialized store includes 30 sample products. In Admin → Products, review pack sizes and replace sample prices and stock with your own before taking orders. Review the editable policies for your operations before opening the store.

To enable Google sign-in, set `google_client_id` in the server’s `api/config.php` and register the deployed origin with Google. The storefront reads the public client ID from the API at runtime.

## Catalogue and ordering

For an already initialized store, use Admin → Products → Import CSV and select [the starter catalog](catalog/mn-store-starter-products.csv) if you want to add the sample listings. The CSV omits product IDs so it creates new listings. Import it once to avoid duplicates.

Use **Pack Size** in Product attributes, such as `500 g`, `1 kg`, or `6 pieces`. Enter stock as the number of sellable packs, with each size as its own SKU. For loose produce use **Unbranded** or the grower's name in the brand field.

Checkout uses cash on delivery. The included delivery rates are ₹40 below ₹499 and free from ₹499. The storefront and PHP order calculation both apply these defaults. Checkout accepts a six-digit PIN and asks the store to confirm delivery availability and timing after submission.

## MN Store Android app

The Expo app in [mobile/](mobile/README.md) opens the deployed customer storefront inside a native Android shell. It uses the same product catalog, customer accounts, COD checkout and order history as the website. Orders appear in the existing admin queue with an App or Website source label.
