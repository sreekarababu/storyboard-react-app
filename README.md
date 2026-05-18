# CINEBEES Storyboard React App

A React + Vite scaffold for the storyboard tool originally built in a single HTML page.

## Setup

1. Install dependencies

```bash
npm install
```

2. Run the development server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
```

## Notes

- This scaffold converts the HTML app into a React app structure.
- Several advanced AI generation features are stubbed in this initial React conversion and can be implemented later.
- The app uses Tailwind CSS and Font Awesome for styling.
- Configure Google login by adding `VITE_GOOGLE_CLIENT_ID=<your client id>` to a `.env` file.
- Optional: add `VITE_GOOGLE_API_KEY=<your google cloud api key>` to use Gemini AI calls without OAuth credentials.

## GitHub Pages Hosting

1. Commit your project to a GitHub repository.
2. Push the repository to GitHub.
3. The workflow in `.github/workflows/deploy.yml` will build and deploy the app to GitHub Pages on each push to `main`.
4. After the first deploy, your site will be available at `https://<your-username>.github.io/<repo-name>/`.

If you prefer, you can also deploy manually by running `npm run build` and publishing the `dist/` folder.
