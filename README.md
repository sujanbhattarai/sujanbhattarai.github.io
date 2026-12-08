# Sujan Bhattarai | Site Reliability Engineer

Personal portfolio with interactive GKE and Google Cloud architecture diagrams, browser-based availability checks, and a 30-day error budget calculator.

## Preview and test

Run these commands from the repository root.

```sh
node --check app.js && node --check lab.js && python3 tests/check.py
python3 -m http.server 8000
```

Open http://localhost:8000/ in a browser. The homepage probe checks the root of the site while the tab is visible. Results are per tab. The SLO calculator uses simulated downtime.

## GitHub Pages

Use the sujanbhattarai/sujanbhattarai.github.io repository. Select GitHub Actions as the source in Settings → Pages. Push to main or run Test and deploy portfolio from Actions after enabling Pages. The workflow tests pull requests and deploys only main. The expected URL after deployment is https://sujanbhattarai.github.io/.

## Updates

Edit index.html for projects, skills and work history. Interactive architecture steps are in lab.js. Replace resume.pdf to update the downloadable résumé. Treat all files committed to a public repository as public, including contact details in the PDF. Include new public assets in the workflow copy step.
