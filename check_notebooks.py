"""Run the two teaching notebooks from fresh kernels without rewriting saved outputs."""
from pathlib import Path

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
assert example_counts.shape == (2, 31)
assert np.array_equal(example_counts.sum(axis=1), [33, 33])
assert round(vector_angle(*example_counts), 2) == 89.42
assert round(circular_distance(*example_angles), 2) == 172.76
assert mouse_ready == mouse_tuned == mouse_projected == mouse_decoded
if mouse_ready:
    assert mouse_counts.shape == (7835, 31)
    assert (mouse_train.sum(), mouse_test.sum()) == (5036, 2238)
    assert mouse_edges[mouse_cut] + 2 <= mouse_edges[np.flatnonzero(mouse_hold)[0]]
    assert np.array_equal(mouse_counts[mouse_ab], example_counts)
    assert round(mouse_obs, 2) == .95
    assert np.allclose(mouse_values, [88.7, 73.5, 57.0, 21.3, 12.0], atol=.051)
    assert np.isclose(losses[-1], mouse_values[-1])
    assert test_t.sum() == 1915 and np.isclose(online[0], offline[0])
"""

def check(path):
    notebook = nbformat.read(path, as_version=4)
    nbformat.validate(notebook)
    ids = {cell.id for cell in notebook.cells}
    assert len(ids) == len(notebook.cells)
    for part in range(1, 10):
        assert {f"part-{part}", f"check-{part}"} <= ids
    lessons = {c.id: c.source for c in notebook.cells if c.id.startswith("lab-")}
    extra = MOUSE_CHECKS if path.name == NOTEBOOKS[0] else ""
    notebook.cells.append(nbformat.v4.new_code_cell(CHECKS + extra))
    NotebookClient(
        notebook, kernel_name="python3", timeout=180, allow_errors=False,
        shutdown_kernel="immediate", resources={"metadata": {"path": str(ROOT)}},
    ).execute()
    count = sum(cell.cell_type == "code" for cell in notebook.cells) - 1
    print(f"{path.name} passed ({count} code cells and numerical checks)", flush=True)
    return lessons


if __name__ == "__main__":
    zh, en = (check(ROOT / name) for name in NOTEBOOKS)
    shared = zh.keys() & en.keys()
    assert {"ring", "hdplot", "decode", "control", "lag", "swiss"} <= {
        key.removeprefix("lab-") for key in shared
    }
    for key in shared:
        assert zh[key] == en[key], f"Different code in {key}"
    print(f"{len(shared)} shared labs match.")

