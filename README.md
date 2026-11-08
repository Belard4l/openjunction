# OPENJUNCTION

Traffic congestion classification using convolutional neural networks and transfer learning.

OPENJUNCTION proposes an image-based system that classifies visible traffic conditions as **light**, **medium**, or **heavy**. The project explores how a compact CNN compares with frozen and partially fine-tuned MobileNetV2 when labeled traffic data are limited, with Kigali traffic monitoring as a longer-term motivation.

## Try the MVP

**[Open the interactive website](https://Mdola73.github.io/openjunction/)** · **Project code: A09**

This repository contains a responsive, interactive website and the project's technical documentation. The website demonstrates the intended user experience; it does not run a trained congestion classifier.

- Explore an illustrative traffic-network overview and three selectable scenarios.
- Preview JPG, PNG, or WebP images locally in the browser (up to 10 MB).
- Inspect explicitly labeled demonstration scores for light, medium, and heavy traffic.
- Export a scenario summary as JSON, including its demonstration status.
- Read the research plan and access the original project documents.

**Uploaded images are previewed only.** They are not transmitted to a server or assigned fabricated predictions. Scenario scores are fixed illustrative values, not measured model outputs. No dataset, trained checkpoint, or research performance results are included.

## Start here

| Material | What it covers |
| --- | --- |
| [Website source](website/) | Static HTML, CSS, JavaScript, and an SVG brand icon. |
| [Research methodology (PDF)](OPENJUNCTION_Methodology.pdf) | Proposed data preparation, model comparisons, training settings, evaluation, reproducibility, and limitations. |
| [Literature review (Word)](OPENJUNCTION.docx) | Research background, supporting literature, research gap, and motivation for the proposed study. |

The PDF can be reviewed directly on GitHub or downloaded. Download the Word document to read the full literature review. No installation or account is needed to access these materials in this public repository.

## Run locally

From the repository root, run:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000/website/`. The app has no build step or JavaScript package dependencies. The stylesheet requests DM Sans and Manrope from Google Fonts; local sans-serif fallbacks apply when they are unavailable. Images selected in the studio stay in the browser's memory and are discarded on reset or reload.

GitHub Pages serves this repository from the root of the `main` branch. The root page directs visitors to `website/`, keeping the source documents accessible at their original paths. To deploy a fork, update the website and repository URLs in the README and HTML, and enable Pages for its `main` branch.

## Reviewer walkthrough

1. Open **Overview** and select any numbered traffic marker.
2. In **Image studio**, compare the three example scenarios and download a scenario summary.
3. Choose a traffic image: the result area switches to **Preview only**, without a classification or scores.
4. Select a scenario again or use **Reset** to return to demonstration mode.
5. Review **Research & methodology** and download the supporting documents from **Project resources**.

The next stage is to connect saved preprocessing and a validated trained checkpoint to the image-input workflow. Future model scores would require separate calibration before being interpreted as probabilities of correctness.

## Research plan

- Compare a custom CNN with and without augmentation against frozen and partially fine-tuned MobileNetV2.
- Audit the proposed UCSD traffic dataset and establish class definitions before training.
- Separate videos, and recording groups where available, before extracting frames to reduce leakage.
- Compare 25%, 50%, and 100% training-video budgets with fixed validation and test partitions.
- Use clip-level macro F1 as the primary measure, supported by per-class metrics, confusion matrices, and frame-level evaluation.
- Record configurations, seeds, split manifests, predictions, checkpoints, and failure analysis for reproducibility.

Numerical settings in the methodology are proposed choices requiring confirmation. Published results discussed in the literature review belong to the cited studies and are not OPENJUNCTION results.

## Scope and next steps

The planned classifier recognizes visually defined traffic states. It does not directly measure vehicle speed, queue length, or intersection delay, and it does not control traffic signals. Evaluation on the proposed benchmark would not establish performance on Kigali intersections or unseen cameras.

Next implementation steps are to confirm dataset access and labels, implement the documented protocol, train and evaluate the models, and connect this interface to a validated checkpoint. Claims about real-time performance or traffic-flow improvements require separate measurements.

## MVP review

The [Open Gate Entrepreneurship Summit submission form](https://tally.so/r/xVj2y9) accepts publicly accessible repositories, technical documentation, live web applications, and interactive prototypes. This MVP provides an interactive website prototype, its source repository, and technical documentation. Acceptance and evaluation remain with the organizers.

## Development disclosure

The website and reviewer guide were developed with AI assistance from the supplied literature review and methodology. The original documents remain unchanged. The map and traffic scenes are schematic illustrations, not actual camera imagery or geographic maps. The methodology is prospective and its proposed settings require confirmation before training.
