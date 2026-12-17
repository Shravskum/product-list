# Product catalog

A Next.js product catalog with category filtering, infinite scrolling, and a responsive promotional banner.

<img width="959" height="472" alt="image" src="https://github.com/user-attachments/assets/1a304690-94b8-40b5-ad2b-012869aa090e" />

<img width="959" height="407" alt="image" src="https://github.com/user-attachments/assets/9943acfe-64a1-409e-b453-e25e6687bb2e" />



## Local setup

Install Node.js 24 with npm. The browser needs internet access to fetch products, categories, and images from [Fake Store API](https://fakestoreapi.com). No API key, environment file, or local database is required.

Open a terminal in the directory containing the `product-list` folder. Skip the first command if you are already in that folder.

```sh
cd product-list
npm ci --legacy-peer-deps
```

Run the remaining commands from the folder containing `package.json`. The install command uses the committed lockfile and the project's original peer dependency setting.

## Run in development

```sh
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If the terminal shows a different port, use the URL it prints. Changes appear automatically while the server is running. Press Ctrl+C to stop it.

## Run a production build locally

Complete the local setup above and stop the development server. Build the app, then start the production server after the build succeeds.

```sh
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000). If port 3000 is busy, run `npm start -- -p 3001` and open [http://localhost:3001](http://localhost:3001). Rebuild and restart after changing the code or [promotion settings](config/promotion.json).

## Verify the catalog

- Confirm that up to eight products appear initially and the banner spans the second row by default.
- Select a category, then click **Clear filter** to restore the full catalog.
- Scroll to the bottom to reveal four more products at a time. The final message shows the total number of matching products.
- If an API request fails, check access to [products](https://fakestoreapi.com/products) and [categories](https://fakestoreapi.com/products/categories), then click **Try again**.

Run `npm run lint` to check the source code with ESLint.
