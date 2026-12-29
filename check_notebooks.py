"""Run the two teaching notebooks from fresh kernels without rewriting saved outputs."""
from pathlib import Path
import os

import nbformat
from nbclient import NotebookClient

ROOT = Path(__file__).resolve().parent
NOTEBOOKS = ("20260121从向量到神经流形讲义.ipynb", "From-Vectors-to-Neural-Manifolds-English.ipynb")

# Check the default simulation, not a particular orientation of the PCA axes.
CHECKS = """
assert counts.shape == (576, 24)
assert np.array_equal(np.unique(turn[train]), np.arange(6))
assert np.array_equal(np.unique(turn[test]), [6, 7])
assert hd_pca.n_samples_ == train.sum()
assert error.shape == (144,) and np.isfinite(error).all()
assert len(null_mae) == 200 and np.isfinite(null_mae).all()
assert error.mean() < 15 and blind_error > 60 and np.median(null_mae) > 60
assert np.isclose(angle_error(*np.deg2rad([359, 1])), 2)
assert np.array_equal(past_coordinates(np.arange(9), 2, 3)[-1], [8, 6, 4])
for length in (99, 100):
    values = 2 + np.cos(2*np.pi*5*np.arange(length)/length)
    _, amplitude, _ = one_sided_amplitude(values, length)
    assert np.allclose(amplitude[[0, 5]], [2, 1])
assert np.isclose(one_sided_amplitude((-1.)**np.arange(100), 100)[1][-1], 1)
"""


# The two measured examples are embedded. The full recording is optional.
MOUSE_CHECKS = """
# Starting a quarter of the third harmonic later rotates the coefficients clockwise.
assert np.allclose(project_wave(0)[:,2], [.4, 0.])
assert np.allclose(project_wave(np.pi/6)[:,2], [0., -.4])
assert np.allclose(project_wave(-np.pi/6)[:,2], [0., .4])
for delay in np.linspace(-2, 2, 13):
    assert np.allclose(np.linalg.norm(project_wave(delay), axis=0), np.hypot(a_ref, b_ref))
assert np.allclose(partial_sum(3), partial_sum(4))
assert np.allclose(partial_sum(5), example_wave(phase_t))
assert np.allclose(axis_loss(trial_cloud,[45., 135.]),[2., 18.])
if eeg_ready:
    assert eye_E.shape == (117,5) and np.allclose(eye_E[0], [10.2,35.91,84.2,80.85,54.53], atol=.006)
    assert np.array_equal(np.flatnonzero(~eye_keep), [7,81,89,102])
    assert np.allclose([ev0[0],ev1[0]], [.93763,.66476], atol=1e-5)
    assert np.allclose(eye_all @ U0.T,eye_X-eye_X.mean(0))
    assert np.allclose((eye_signal.var(1)*128),sum((row**2).sum(1) for row in eye_haar))
assert example_counts.shape == (2, 31)
assert np.array_equal(example_counts.sum(axis=1), [33, 33])
assert round(vector_angle(*example_counts), 2) == 89.42
assert round(circular_distance(*example_angles), 2) == 172.76
assert mouse_ready == mouse_tuned == mouse_projected == mouse_decoded
assert windows7.sum() == 5036 and np.isclose(rate7[8],757/17.5)
assert np.allclose(two_state([3,3], .5)[:,0], .5)
assert np.allclose(scalar_filter([100], 4, 100)[0], [84.,20.,.2])
if mouse_ready:
    assert mouse_counts.shape == (7835, 31)
    assert (mouse_train.sum(), mouse_test.sum()) == (5036, 2238)
    assert mouse_edges[mouse_cut] + 2 <= mouse_edges[np.flatnonzero(mouse_hold)[0]]
    assert np.array_equal(mouse_counts[mouse_ab], example_counts)
    assert round(mouse_obs, 2) == .95
    assert np.allclose(mouse_values, [88.7, 73.5, 57.0, 21.3, 12.0], atol=.051)
    assert np.isclose(losses[-1], mouse_values[-1])
    assert test_t.sum() == 1915 and np.isclose(online[0], offline[0])
    assert np.array_equal(n7, [18,19,9]) and not test_t[mouse_ab[0]]
    assert np.isclose(vector_angle(*ideal_ab),174.19,atol=.006)
    assert np.isclose(inv_error.mean(),28.48,atol=.006)
    for prob in (trans, single_hd, filtered_hd, smooth_hd, full_hd, sum_hd):
        assert (prob >= 0).all() and np.allclose(prob.sum(1),1)
    assert fresh.sum() == 13 and np.allclose(filtered_hd[fresh],single_hd[fresh])
    assert np.allclose(smooth_hd[segment_ends],filtered_hd[segment_ends])
    assert segment_ends[np.searchsorted(test_rows,mouse_ab[0])]
    assert np.all(np.linalg.eigvalsh(cov_xy) >= -1e-10)
    # Changing the future must not alter an earlier filtered estimate.
    stop = 80
    assert np.allclose(forward_counts(test_spikes[:stop],fresh[:stop]), filtered_hd[:stop])
    assert np.allclose(filter_xy(np.sqrt(test_spikes[:stop]),fresh[:stop])[0],state_xy[:stop])
    assert np.allclose([e.mean() for e in (independent_err,forward_err,kf_err,smoothed_err)],
                       [9.41,9.17,12.02,9.05],atol=.006)
    assert np.allclose([mean_error(full_hd),mean_error(sum_hd)], [9.72,72.38],atol=.015)
    assert np.allclose(no_history,full_hd)
    assert np.isclose(mean_error(with_history),9.39,atol=.006)
    assert np.allclose(tuning_hd[0],mouse_counts[mouse_train].mean(0))
    assert np.allclose(posterior_count(test_spikes,expected_counts,prior_hd),single_hd)
    assert abs(spike_gain(test_spikes,tuning_hd[2][te_bin],tuning_hd[0][te_bin])-1.1589)<.0002
# Same observational predictions along a fixed-speed path.
assert np.allclose(*belt_curves(20)[1:])
assert not np.allclose(*belt_curves(40)[1:])
if mouse_ready:
    assert np.isclose(sleep_fraction,.26226451)
    assert np.allclose(sleep_xy@sleep_xy.T,
                       (sleep_u[:,-2:]*sleep_e[-2:])@sleep_u[:,-2:].T)
if field_ready:
    assert len(trains16)==len(onset)==125 and shown.sum()==100
    assert np.allclose(ori.reshape(-1,5), [45,45,45,135,np.nan], equal_nan=True)
    assert not np.any(choose16 & held16) and held16.sum()==40
    assert rec["unit_id"][unit16]==471 and rec["unit_layer"][unit16]=="VISpm2/3"
    assert np.allclose([pre16[held16,unit16].mean(),post16[held16,unit16].mean()],[8.125,38.5])
    assert np.sum(post16[held16,unit16] <= pre16[held16,unit16])==4
    assert np.array_equal(scores16,[[17,17],[10,19],[17,13]])
    assert np.isclose(field_hz,1249.998664,atol=.0001)
    assert resp16.shape==(100,500)
    assert abs(total16-evoked16-residual16)<1e-8
    assert np.allclose([total16,evoked16],[275.228,.998],atol=.001)
    assert np.allclose([gain16(ms) for ms in (-10,0,10)],[.78,.79,.81],atol=.0051)
    assert np.isclose(frame16[0],5.357875) and (sp16 < frame16[0]).sum()==5
    assert np.all(np.diff(frame16)>0) and np.all(np.diff(sp16)>0)
    assert iso16.sum()==12 and len(silent16)==54
    assert np.isclose(active16.mean(),12.60,atol=.005)
    assert np.sum(active16>10)==7 and np.sum(silent16>10)==2
    assert np.sum(cell16-.82*surround16<=0)==321
    assert len(valve16)==100 and clear16.sum()==76
    assert np.max(abs(sync_err))<7 and abs(one_point[-1]-valve16[-1])>.19
    assert np.count_nonzero((first_lick-valve16)[clear16]<1)==73
    assert np.allclose([fp_change16(X).mean() for X in (fp_trials, author16)],
                       [1.375,1.379],atol=.0006)
if ocular_ready:
    assert stable16.sum()==100 and keep16.sum()==96
    assert np.array_equal(cm16,[[16,15],[9,7]])

"""

def check(path):
    notebook = nbformat.read(path, as_version=4)
    nbformat.validate(notebook)
    ids = {cell.id for cell in notebook.cells}
    assert len(ids) == len(notebook.cells)
    for part in range(1, 17 if path.name == NOTEBOOKS[0] else 10):
        assert {f"part-{part}", f"check-{part}"} <= ids
    assert all(c.metadata.get("id", c.id) == c.id for c in notebook.cells)
    lessons = {c.id: c.source for c in notebook.cells if c.id.startswith("lab-")}
    extra = MOUSE_CHECKS if path.name == NOTEBOOKS[0] else ""
    if extra:
        assert (ROOT / "assets" / "eeg-eye-o1.csv.gz").is_file()
        extra += "\nassert eeg_ready and field_ready and ocular_ready"
    notebook.cells.append(nbformat.v4.new_code_cell(CHECKS + extra))
    NotebookClient(
        notebook, kernel_name="python3", timeout=180, allow_errors=False,
        shutdown_kernel="immediate", resources={"metadata": {"path": str(ROOT)}},
    ).execute()
    count = sum(cell.cell_type == "code" for cell in notebook.cells) - 1
    print(f"{path.name} passed ({count} code cells and numerical checks)", flush=True)
    return lessons


if __name__ == "__main__":
    os.environ["NEURAL_STATIC"] = "1"
    zh, en = (check(ROOT / name) for name in NOTEBOOKS)
    shared = zh.keys() & en.keys()
    assert {"ring", "hdplot", "decode", "control", "lag", "swiss"} <= {
        key.removeprefix("lab-") for key in shared
    }
    for key in shared:
        assert zh[key] == en[key], f"Different code in {key}"
    print(f"{len(shared)} shared labs match.")

