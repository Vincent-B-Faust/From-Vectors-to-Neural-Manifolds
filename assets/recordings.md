# 第 16 部分的记录从哪里来？

从仓库根目录运行中文讲义第 0、16 部分，读取 [recordings-v1.npz](recordings-v1.npz) 和 [eeg-eye-o1.csv.gz](eeg-eye-o1.csv.gz)。只在 Colab 里打开单本讲义时，第 0 部分勾选 `DOWNLOAD_PRACTICE` 即可。公开文件里的时间戳、组名和样本数都可以用下面的来源复核。讲义中的取窗、筛选、测试划分和结果是课堂重算。

## 16.1–16.2 看到光栅的同一只小鼠

Westerberg, J., Durand, S., Cabasco, H., et al. (2024). [Allen Institute OpenScope — Global/Local Oddball project](https://doi.org/10.48324/dandi.000253/0.240503.0152). DANDI Archive, version 0.240503.0152. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

小鼠 649323，记录 1232959154，探针 B。使用 jnwb 提供的 [NWB 选段](https://github.com/HNXJ/jnwb/blob/645f9683b5b3e60c5de05ec612c7e3ecd1a1b1fd/examples/data/dandi000253_excerpt.nwb)及其[提取清单](https://github.com/HNXJ/jnwb/blob/645f9683b5b3e60c5de05ec612c7e3ecd1a1b1fd/examples/data/dandi000253_excerpt.provenance.json)，可追溯到 DANDI 的[单元和刺激表](https://api.dandiarchive.org/api/assets/81f9bcf2-d0e3-41a4-97e4-6371dafa3e71/download/)及[探针场电位](https://api.dandiarchive.org/api/assets/56e98383-75da-4da3-a61d-39b6f814d9e5/download/)。这两个链接指向大文件。课堂运行无需下载它们。

- `onset, offset, grating` 是 `init_grating_presentations` 第一组刺激区段的 125 行起止秒数和光栅角度。保留 25 个没有画光栅的行。前 15 组与后 10 组各自包含完整的 5 行序列。
- `unit_id, unit_layer` 通过峰值电极编号查脑区，取 VISpm 中标为 good 的 125 个单元。`obs_s` 表示这段观测的起止时间。`spike_s` 按单元顺序连接放电时刻，`spike_end` 为各单元在该数组中结束位置的累计计数。单元编号与数组下标不同。
- `lfp_v` 为 VISpm4 的 1274 号通道，单位伏。`lfp_first, lfp_step, tick_end` 分别为选段首点计数、每点间隔及整场记录末点计数。`probe_span` 取整根探针所有单元首末放电的秒数。时钟换算依照 [jnwb 的独立核对](https://jnwb.readthedocs.io/en/latest/tutorials/09_open_data/)。课上用约 400 ms 的窗并检查 ±10 ms 的变化，不能由该估计推断毫秒级的先后。

## 16.3 睁闭眼和脑电

Roesler, O. (2013). [EEG Eye State](https://doi.org/10.24432/C57G7J). UCI Machine Learning Repository. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

从 `EEG Eye State.arff` 取第 7 列 O1 和第 15 列录像标记，保留原始次序及全部 14,980 个采样点。第 4.10 节给出从原站读取这两列的代码。0 为睁眼，1 为闭眼。按 128 个点约一秒估算，最后 4 个点留在文件中。

## 16.4 细胞荧光与电生理

© Allen Institute for Brain Science. [Ophys/Ephys Calibration Data, Dataset I](https://brain-map.org/our-research/circuits-behavior/ophys-ephys-calibration-data). Huang, L., Knoblich, U., et al. (2021). [Relationship between simultaneously recorded spiking activity and fluorescence signal in GCaMP6 transgenic mice](https://doi.org/10.7554/eLife.51675). eLife 10:e51675. 此部分数据按 Allen Institute 的[使用条款](https://alleninstitute.org/legal/terms-of-use/)及[引用说明](https://alleninstitute.org/legal/citation-policy/)用于研究与非商业教学，保留原权利归属。

使用 `Emx1-s_highzoom/102086_processed.h5` 中一个细胞的数据。`f_cell, f_np` 为细胞及神经毡荧光，`iFrames, iSpk` 为电生理时钟上的帧序号和放电序号，`dte` 是每个电生理采样间隔的秒数。只展开原数组，不对荧光预先作基线校正。可以交叉检查 [DANDI 000048](https://dandiarchive.org/dandiset/000048) 的 `identifier=102086`。两处荧光样本相同，但后者成像起点写成 0。讲义沿用原实验的逐帧索引，两类序号统一减一再乘 `dte`。

## 16.5 光纤记录和行为

Jeong, H., Taylor, A., Floeder, J. R., et al. [Mesolimbic dopamine release conveys causal associations](https://doi.org/10.1126/science.abq6740). Science (2022). [DANDI 000351](https://doi.org/10.48324/dandi.000351/0.260828.1905), version 0.260828.1905. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

取 `HJ-FP-datHT-stGtACR-M3` 第一天随机给奖励的记录，伏隔核 dLight1.3b。这个探针报告多巴胺相关荧光，不能将其当成上一个例子中的单细胞钙信号。

- `photo_mv` 按文件的 `data_identity` 原序保留 405 nm 和 470 nm 两列，单位毫伏。`photo_ttl` 为会话及奖励数字信号。时间戳从零开始，核实为等间隔后用样本号除以 130 表示秒数。
- `valve, lick` 取事件编号 7 和 5。原文件将行为时间标为毫秒，但奖励间隔的数值和光纤仪秒数匹配。第 16.5 节用 100 个实测脉冲逐一检查这一点。开阀时刻与开始舔舐的时刻分别保存。
- `photo_dff, dff_start` 为作者对齐行为后的荧光百分比和起始时刻，等间隔 0.01 秒。两路原始荧光及作者的百分比存为 32 位浮点数，数字信号存为无符号字节。重新拟合参考通道在讲义里完成。

## 重建数据选段

从仓库根目录执行以下命令会下载三个输入文件（合计约 144 MB），核对文件摘要，将重建的 24 个数组写入新的目录。已提前下载时，按脚本中 `SOURCES` 的文件名放好，去掉 `--download` 即可。为保护已有文件，输出路径已存在时脚本会停止。

```bash
python extract_recordings.py rebuilt --download
```

[提取脚本](../extract_recordings.py)只读数据。若需验证重建结果，请比较数组。不同压缩库生成的文件字节可能不同。

```python
import numpy as np
with np.load("assets/recordings-v1.npz") as saved, np.load("rebuilt/recordings-v1.npz") as rebuilt:
    assert set(saved.files) == set(rebuilt.files)
    for k in saved.files:
        np.testing.assert_array_equal(saved[k], rebuilt[k])
```
