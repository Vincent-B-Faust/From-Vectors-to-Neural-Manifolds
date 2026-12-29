# From Vectors to Neural Manifolds

**Geometric principles of brain computation** · [中文指南](README.md)

[**Read the interactive course**](https://vincent-b-faust.github.io/From-Vectors-to-Neural-Manifolds/?lang=en) · [中文](https://vincent-b-faust.github.io/From-Vectors-to-Neural-Manifolds/) · [Try the phase experiment](https://vincent-b-faust.github.io/From-Vectors-to-Neural-Manifolds/?lang=en#ch3-49)

An animal makes eight full turns. Can you use the first six to predict its heading on the last two? Start with three firing rates and finish with an experiment on 24 simulated neurons. No prior linear algebra is required.

[Read the English notebook](From-Vectors-to-Neural-Manifolds-English.ipynb) · [Run in Colab](https://colab.research.google.com/github/Vincent-B-Faust/From-Vectors-to-Neural-Manifolds/blob/main/From-Vectors-to-Neural-Manifolds-English.ipynb) · [Detailed Chinese lecture](20260121从向量到神经流形讲义.ipynb) · [中文 Colab](https://colab.research.google.com/github/Vincent-B-Faust/From-Vectors-to-Neural-Manifolds/blob/main/20260121%E4%BB%8E%E5%90%91%E9%87%8F%E5%88%B0%E7%A5%9E%E7%BB%8F%E6%B5%81%E5%BD%A2%E8%AE%B2%E4%B9%89.ipynb)

![Two held-out turns as a spike count matrix and a projection onto axes learned on six separate turns](assets/heading.png)

Each heat map column covers 250 ms and becomes a dot on the right. Heading supplies colour only after the axes have been learned. The model contains no recurrent connections. Why does a ring appear? Part 7 derives the geometry and part 8 tests predictions on unseen turns.

## Choose a route

- **Population coding** · Run 0 → 1 → 2 → 6 → 7 → 8.
- **Signal processing** · Run 0 → 3 → 4 → 5 → 9.
- **Classroom demonstration** · Run 0 → 7 → 8. Change the call to `simulate_hd(amplitude=2)`. Predict what will happen to both the ring and angular error, then rerun parts 7 and 8.

The English notebook follows the nine simulations below. The [Chinese lecture](20260121从向量到神经流形讲义.ipynb) has 16 parts and 29 interactive figures. Why does a cosine coefficient of 0.4 vanish when the recording starts a little later? Change the starting time in part 3. The same question about the position of the origin comes back at the end of the course, when you try to align two neural rings.

What changes when you start with the animal’s behaviour, or with activity during sleep? The Chinese notebook explores both the outside-in and inside-out views through head direction, time cells, decoding and feedback. A treadmill demonstration asks when a response at two seconds can also be described as a response at forty centimetres.

The Chinese notebook includes saved results from public recordings. Downloads are off by default. In part 0, select the relevant options before running the notebook from the top.

- **Parts 4–6** · `DOWNLOAD_EEG` loads [EEG Eye State, Roesler (2013)](https://doi.org/10.24432/C57G7J). The [bundled extract](assets/eeg-eye-o1.csv.gz) keeps the O1 channel and eye-state labels for all 14,980 samples in order, under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). A local clone can use it offline.
- **Parts 8–15** · `DOWNLOAD_MOUSE` retrieves [Mouse32-140822.nwb](https://osf.io/jb2gd/) from the [dataset](https://doi.org/10.6080/K0G15XS1) of [Peyrache et al. (2015)](https://doi.org/10.1038/nn.3968). You can also put the file in the working directory. Fit tuning curves on one stretch of the recording, then infer heading on a separate stretch. Compare independent estimates, a hidden Markov model, Kalman filtering and retrospective smoothing.
- **Part 16** · Run part 0, then skip directly to part 16. With a local clone the extracts are already included. In Colab, select `DOWNLOAD_PRACTICE` in part 0. Compare spikes and local field potentials from one visual experiment, test an eye-state classifier on held-out EEG, align single-cell fluorescence to spikes, and use paired reward pulses to synchronise fibre photometry with behaviour. [Data sources, terms and extraction](assets/recordings.md).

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

This lecture is freely available for use, modification, and sharing. External comics, articles and [datasets](assets/recordings.md) retain their respective rights and terms of use. [Report an issue](https://github.com/Vincent-B-Faust/From-Vectors-to-Neural-Manifolds/issues).
