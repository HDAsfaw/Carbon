# Carbon Materials Informatics Platform — Architectural Blueprint

Static GitHub Pages website presenting an end-to-end architectural blueprint for a **Carbon Materials Informatics Platform** spanning **synthesis, characterization, multiscale structure, electrochemistry, atomistic digital twins, and closed-loop autonomous discovery**.

## System Architecture Preview

![Five-Layer Architecture for an End-to-End Carbon Materials Informatics Platform](assets/images/fig1-platform-architecture.svg)

## Closed-Loop Discovery Workflow Preview

![Closed-Loop Multi-Fidelity Carbon Discovery with Leakage-Free Validation and Safety Gating](assets/images/fig5-closed-loop-discovery.svg)

## What Is Included

- **Complete Full-Text Report (`index.html`)**: All eight technical sections, six structured reference tables, KaTeX scientific equations, and inline clickable numbered citations (`[1]`–`[41]`) with hover preview popovers.
- **Standalone Vector Illustrations (`assets/images/`)**:
  - `fig1-platform-architecture.svg` — Five-layer platform architecture and cross-cutting governance spine.
  - `fig5-closed-loop-discovery.svg` — Four-tier multi-fidelity active-learning loop with MFBO pre-flight and conformal safety gating.
  - `favicon.svg` — Hexagonal carbon-ring vector icon.
- **Interactive Data Visualizations (`assets/charts/`)**:
  - `fig2-characterization-errors.html` — Three-panel empirical audit of BET reproducibility, Raman wavelength dispersion, and 14-lab supercapacitor bimodal capacitance splits.
  - `fig3-mlip-benchmarks.html` — Interactive universal foundation MLIP benchmark (Energy MAE / Force MAE / Relative Force Error switcher, isolated-cluster toggle, and 35-run O/H-carbon MD completion rates).
  - `fig4-hard-carbon-scaling.html` — Hard-carbon empirical scorecard plus linked closed-pore volume and theoretical quasi-metallic Na pore-filling capacity charts.
- **FAIR Data & Citations (`data/`)**:
  - `benchmarks.json` — Machine-readable JSON table of all quantitative chart datasets.
  - `references.bib` — Complete BibTeX bibliography covering all 41 reference entries.

## Publishing to GitHub Pages

1. Push all files (including an empty `.nojekyll` file) to the `main` branch of your GitHub repository.
2. Navigate to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Trigger the workflow by pushing to `main` (or clicking **Run workflow** under the **Actions** tab).

## Local Preview

Run a local static server from the repository root:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## License

Website source code, SVG illustrations, and interactive chart wrappers are licensed under the [MIT License](LICENSE).