# SHINSEI Cultural Program

Static website for Shinsei's individual cultural immersion and educational group programs in Japan.

## Deploy on Vercel

Import this repository into Vercel. Use the repository root as the Root Directory. The included `vercel.json` selects the Other framework preset, skips installation/build commands, serves `dist`, and enables `/individuals` and `/groups` URLs.

No environment variables, database, or OpenAI API key are required. Individual applications open the existing Google Form; group enquiries open WhatsApp for visitors to review and send.

After checking the deployment, add `shinseiculturalprogram.com` and `www.shinseiculturalprogram.com` in Vercel's domain settings. Use the DNS records Vercel supplies in Hostinger, not the previous ChatGPT Sites records. Keep email DNS records unchanged.

## Local preview

Run `python3 -m http.server 4173 --directory dist`, then open http://localhost:4173 . For this simple local server, use `/individuals.html` and `/groups.html`.

## Files

- `dist/`: deployable HTML, CSS, JavaScript, images, and illustrations.
- `dist/assets/IMAGE-CREDITS.txt`: image attribution.
- `source-content.json`: original content reference.
- `.openai/hosting.json`: previous ChatGPT Sites deployment metadata; Vercel does not use it.

Edit the files in `dist/` directly. They are the maintained source, not generated build output.
