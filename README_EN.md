# From Vectors to Neural Manifolds

**Geometric principles of brain computation** · [中文指南](README.md)

An animal makes eight full turns. Can you use the first six to predict its heading on the last two? Start with three firing rates and finish with an experiment on 24 simulated neurons. No prior linear algebra is required.

[Read the English notebook](From-Vectors-to-Neural-Manifolds-English.ipynb) · [Run in Colab](https://colab.research.google.com/github/Vincent-B-Faust/From-Vectors-to-Neural-Manifolds/blob/main/From-Vectors-to-Neural-Manifolds-English.ipynb) · [Detailed Chinese lecture](20260121从向量到神经流形讲义.ipynb) · [中文 Colab](https://colab.research.google.com/github/Vincent-B-Faust/From-Vectors-to-Neural-Manifolds/blob/main/20260121%E4%BB%8E%E5%90%91%E9%87%8F%E5%88%B0%E7%A5%9E%E7%BB%8F%E6%B5%81%E5%BD%A2%E8%AE%B2%E4%B9%89.ipynb)

![Two held-out turns as a spike count matrix and a projection onto axes learned on six separate turns](assets/heading.png)

Each heat map column covers 250 ms and becomes a dot on the right. Heading supplies colour only after the axes have been learned. The model contains no recurrent connections. Why does a ring appear? Part 7 derives the geometry and part 8 tests predictions on unseen turns.

## Choose a route

- **Population coding** · Run 0 → 1 → 2 → 6 → 7 → 8.
- **Signal processing** · Run 0 → 3 → 4 → 5 → 9.
- **Classroom demonstration** · Run 0 → 7 → 8. Change the call to `simulate_hd(amplitude=2)`. Predict what will happen to both the ring and angular error, then rerun parts 7 and 8.

Each part includes a question and a worked answer. The English notebook retains the nine simulation sections. The 14-part Chinese notebook adds interactive figures and five chapters on hidden Markov models, Kalman filtering, smoothing, neural encoding and population decoding. The Chinese lecture also works through one [public mouse recording](https://osf.io/jb2gd/) from [Peyrache et al. (2015)](https://doi.org/10.1038/nn.3968), from spike counts to tuning curves, sleep correlations and held-out decoding. The figures are saved in the notebook. To recompute them, set `DOWNLOAD_MOUSE = True` in part 0 of the Chinese notebook or place `Mouse32-140822.nwb` in the working directory.

| Part | Experiment |
|---|---|
| 1 · Vectors | Compare distance, cosine and a pair of dependent variables with zero correlation. |
| 2 · Matrices | Transform a square and trace a decaying rotation. |
| 3 · Frequency | Recover known amplitudes and phases. |
| 4 · Transients | Compare window widths on one signal and reconstruct a Haar pair. |
| 5 · Sparse codes | Score a reconstruction against noisy input and clean ground truth. |
| 6 · Manifold learning | Measure how neighbourhood size changes distances on a Swiss roll. |
| 7 · Geometry and dynamics | Compare two time orders of the same points and explore two independent phases. |
| 8 · Decoding | Vary the delay and evaluate a circular decoder with two controls. |
| 9 · Measurements | Inspect causal calcium filtering and the effect of feature scaling. |

## Run locally

Tested with Python 3.12. For Windows PowerShell, replace the activation line with `.venv\Scripts\Activate.ps1`.

```bash
git clone https://github.com/Vincent-B-Faust/From-Vectors-to-Neural-Manifolds.git
cd From-Vectors-to-Neural-Manifolds
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
jupyter lab
```

Open the notebook and run all cells from the top. Run `python check_notebooks.py` in the same environment to execute both notebooks in fresh kernels, verify numerical examples and check shared code. This leaves saved outputs untouched.

## Read the evidence

- [Chaudhuri et al. (2019)](https://www.nature.com/articles/s41593-019-0460-x) · What can sleep dynamics tell us beyond the shape of the ring?
- [Gardner et al. (2022)](https://www.nature.com/articles/s41586-021-04268-7) · Why analyse cells from one grid module together?
- [Churchland et al. (2012)](https://www.nature.com/articles/nature11129) · Which observations depend on temporal order?

For an opening discussion, see Randall Munroe's xkcd comics [Extrapolating](https://xkcd.com/605/), [Linear Regression](https://xkcd.com/1725/) and [Curve-Fitting](https://xkcd.com/2048/).

This lecture is freely available for use, modification, and sharing. External comics and articles retain their own rights. [Report an issue](https://github.com/Vincent-B-Faust/From-Vectors-to-Neural-Manifolds/issues).
