# SpeedTuning project page

Academic project page for **SpeedTuning: Speeding Up Policy Execution with Lightweight Reinforcement Learning**, published at ICRA 2025.

- Project page: <https://daivdyuan.github.io/speed-tuning/>
- Paper: <https://arxiv.org/abs/2608.09138>
- IEEE: <https://ieeexplore.ieee.org/document/11128753>
- Code: <https://github.com/DaivdYuan/SpeedTuning>

## Local preview

The site is static and has no build step:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Content

The page follows the paper's scientific narrative and includes every figure used in the main manuscript and arXiv appendix:

- framework overview and learned speed schedule;
- real-world and simulated task progressions;
- all six primary speed-success result plots;
- Almond Pouring trajectory comparison;
- endpoint ablations; and
- the ten appendix training curves.

The demo video is encoded as H.264/AAC for broad browser support. Scientific figure assets are copied or losslessly converted from the paper source; the wide PDF figures are rendered at 2400 px for web delivery.

Website content is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The design is adapted from the [Nerfies academic project-page template](https://github.com/nerfies/nerfies.github.io).
