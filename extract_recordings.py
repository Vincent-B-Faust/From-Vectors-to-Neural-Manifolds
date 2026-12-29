"""Re-extract the three records for part 16. See assets/recordings.md for attribution.
Usage: python extract_recordings.py FOLDER
Put the three original HDF5/NWB files in FOLDER under the names below, or use
--download to fetch them. The result goes into FOLDER, not over the course copy.
"""

import argparse
from hashlib import sha256
from pathlib import Path
from urllib.request import urlopen

import h5py
import numpy as np

SOURCES = {
    "dandi000253_excerpt.nwb": (
        "https://raw.githubusercontent.com/HNXJ/jnwb/645f9683b5b3e60c5de05ec612c7e3ecd1a1b1fd/"
        "examples/data/dandi000253_excerpt.nwb",
        "049518a12119162181ace32bc26ca66d800e2fa53748a9cfe0e95dc8d0230aac",
    ),
    "102086_processed.h5": (
        "https://allen-paper-supplements.s3.us-west-2.amazonaws.com/huang_published_2021/"
        "processed_data/Emx1-s_highzoom/102086_processed.h5",
        "703d565e55fcd80d60651ff857e1ddc95e311a5bb06fbbe79dad34bb5bf9f9ac",
    ),
    "sub-HJ-FP-datHT-stGtACR-M3_ses-Day1-RandomRewards.nwb": (
        "https://api.dandiarchive.org/api/assets/a4b3baaf-dca0-4fef-a672-ed53858aee9e/download/",
        "9b38fa0a06f70323dadf53d515f2c7e82b098b08488d38b26f639d6256175ae6",
    ),
}


def read_source(folder, name, download):
    url, digest = SOURCES[name]
    path = folder / name
    if not path.exists() and download:
        with urlopen(url, timeout=180) as response:
            data = response.read()
        if sha256(data).hexdigest() != digest:
            raise ValueError(
                f"Download did not match the published course input: {name}"
            )
        with path.open("xb") as out:
            out.write(data)
    if sha256(path.read_bytes()).hexdigest() != digest:
        raise ValueError(f"Check source file: {name}")
    return h5py.File(path, "r")


def visual(f):
    g = f["intervals/init_grating_presentations"]
    u = f["units"]
    e = f["general/extracellular_ephys/electrodes"]
    a = f["acquisition/probe_1_lfp/probe_1_lfp_window"]
    la = dict(zip(e["id"][:], e["location"].asstr()[:]))
    mask = np.array([la[i].startswith("VISpm") for i in u["peak_channel_id"][:]]) & (
        u["quality"].asstr()[:] == "good"
    )
    obs = u["obs_intervals"][:].reshape(-1, 3, 2)[mask, 1]
    assert np.allclose(obs, obs[0])
    ch = np.where(e["id"][:][a["electrodes"][:]] == 1274)[0].item()
    assert la[1274] == "VISpm4" and e["valid_data"][a["electrodes"][ch]]
    assert np.all(np.diff(a["timestamps"][:]) == 24)
    # Consecutive timestamp ticks and the first and last spikes on the whole probe.
    raw = u["spike_times"][:]
    ix = u["spike_times_index"][:]
    spikes = [
        v[(v >= obs[0, 0]) & (v < obs[0, 1])]
        for v, k in zip(np.split(raw, ix[:-1]), mask)
        if k
    ]
    assert all(np.all(np.diff(v) >= 0) for v in spikes)
    return dict(
        grating=g["orientation"][:],
        onset=g["start_time"][:],
        offset=g["stop_time"][:],
        unit_id=u["id"][:][mask],
        unit_layer=np.array([la[i] for i in u["peak_channel_id"][:][mask]]),
        spike_s=np.concatenate(spikes),
        spike_end=np.cumsum(list(map(len, spikes))),
        obs_s=obs[0],
        lfp_v=a["data"][:, ch],
        lfp_first=a["timestamps"][0],
        lfp_step=a["timestamps"][1] - a["timestamps"][0],
        tick_end=f["acquisition/probe_1_lfp/probe_1_lfp_end/timestamps"][-1],
        probe_span=np.array([raw.min(), raw.max()]),
    )


def ca(f):
    return {k: f[k][:].ravel() for k in ("dte", "f_cell", "f_np", "iFrames", "iSpk")}


def photo(f):
    a = f["acquisition"]
    raw = a["photometry"]
    p = f["processing/photometry/dff"]
    assert raw.attrs["data_identity"] == "raw405,raw470"
    assert raw.attrs["ttl_identity"] == "session start/stop,rewards"
    assert np.max(np.abs(np.diff(raw["timestamps"][:]) - 1 / 130)) < 1e-10
    ev = a["eventlog/eventtime"][:]
    ix = a["eventlog/eventindex"][:]
    assert np.allclose(np.diff(p["timestamps"][:]), 0.01)
    return dict(
        photo_mv=raw["data"][:].astype("float32"),
        photo_ttl=raw["ttl"][:].astype("uint8"),
        valve=ev[ix == 7],
        lick=ev[ix == 5],
        photo_dff=p["data"][:].astype("float32"),
        dff_start=p["timestamps"][0],
    )


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path)
    parser.add_argument("--download", action="store_true")
    args = parser.parse_args()
    args.folder.mkdir(parents=True, exist_ok=True)
    result = {}
    for name, extract in zip(SOURCES, [visual, ca, photo]):
        with read_source(args.folder, name, args.download) as h5:
            result.update(extract(h5))
    target = args.folder / "recordings-v1.npz"
    with target.open("xb") as out:
        np.savez_compressed(out, **result)
    print(target, len(result), "arrays")


if __name__ == "__main__":
    main()
