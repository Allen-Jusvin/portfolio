# Allen Jusvin J — Portfolio

A premium dark React + TypeScript portfolio for Allen Jusvin J, featuring a complete engineering profile and a dedicated AquaNova (DeepNova) technical case study.

## Technology

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- React Router
- React Hook Form

## Development

```powershell
npm install
npm run dev
```

Open the local URL shown by Vite.

## Production build

```powershell
npm run build
npm run preview
```

## Configuration

- Project and skill data: `src/data.ts`
- Portfolio components: `src/App.tsx`
- AquaNova case study: `src/DeepNovaPage.tsx`
- Other project detail pages: `src/ProjectDetailsPage.tsx`
- Resume: `public/resume.pdf`
- Certificates: `public/certificates/`

Update project and personal information in `src/data.ts` and `src/App.tsx`.

## Contact form

The contact form validates input and opens a pre-filled email draft in the user's default mail application. It does not send or store submissions through a backend.

## Deployment

This is a Vite single-page application. Deploy the `dist` directory to Vercel or another static host. Configure the host to rewrite all routes to `index.html` so `/projects/deepnova` works on direct visits.
