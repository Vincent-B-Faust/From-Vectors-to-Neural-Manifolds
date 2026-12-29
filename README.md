# 从向量到神经流形

**大脑计算的几何原理** · [English guide](README_EN.md)

[**打开交互讲义**](https://vincent-b-faust.github.io/From-Vectors-to-Neural-Manifolds/)　·　[English](https://vincent-b-faust.github.io/From-Vectors-to-Neural-Manifolds/?lang=en)　·　[直接试一试，0.4 怎么没有了？](https://vincent-b-faust.github.io/From-Vectors-to-Neural-Manifolds/#ch3-49)

## 📚 开场白 | Opening Remarks

### 🎓 为什么要学这门课？

![My Hobby: Extrapolating](https://imgs.xkcd.com/comics/extrapolating.png)

*漫画出处：[xkcd #605](https://xkcd.com/605/)*

这门讲义的目标就是让你成为**不过度外推的神经科学家**。我们不仅要用数据拟合曲线，还要理解数据背后的**几何结构**。

### 🤔 不信任线性回归

![Linear Regression - Rextor the Dog Bearer](https://imgs.xkcd.com/comics/linear_regression.png)

*漫画出处：[xkcd #1725](https://xkcd.com/1725/)*

"我不相信线性回归，当从散点图猜测关联方向比寻找新星座还难的时候。"

这正是我们为什么要学**流形假设**——有时候，看似随机的数据实际上隐藏着低维的、有意义的结构。我们的工作是找到这些结构。

### 📊 从数据到流形

![Curve-Fitting Methods](https://imgs.xkcd.com/comics/curve_fitting.png)

*漫画出处：[xkcd #2048](https://xkcd.com/2048/)*

大脑的神经活动就像这些散点图——看起来杂乱无章，但其实隐藏着低维的结构（流形）。我们的任务是学会"看穿"这些数据，找到真正的几何形状。

---

## 讲义入口

| 版本 | 直接阅读，含图和输出 | 在线运行 |
|---|---|---|
| 中文详解 · 16 部分 | [打开中文讲义](20260121从向量到神经流形讲义.ipynb) | [在 Colab 运行](https://colab.research.google.com/github/Vincent-B-Faust/From-Vectors-to-Neural-Manifolds/blob/main/20260121%E4%BB%8E%E5%90%91%E9%87%8F%E5%88%B0%E7%A5%9E%E7%BB%8F%E6%B5%81%E5%BD%A2%E8%AE%B2%E4%B9%89.ipynb) |
| English · 9 shorter labs | [Read the English notebook](From-Vectors-to-Neural-Manifolds-English.ipynb) | [Run in Colab](https://colab.research.google.com/github/Vincent-B-Faust/From-Vectors-to-Neural-Manifolds/blob/main/From-Vectors-to-Neural-Manifolds-English.ipynb) |

我在第 1 部分写了这样一个函数

$$
f(t)=0.8\cos t+0.4\cos 3t+0.3\sin 2t+0.2\sin 5t.
$$

把它和 $\cos 3t$ 点乘，再除以 $\cos 3t$ 模长的平方，果然算出了 0.4。现在我把记录仪晚开了一会儿，取同样长的一段，照刚才的办法算了一遍，得到了 0。

**0.4 怎么没有了？**

![记录起点改变后，第三次谐波的余弦系数、正弦系数和振幅](assets/phase.png)

把第 3 部分的滑块拉回到 0，再慢慢拉到 90°。左下角这根箭头的长度有没有变？假如实验的时候根本不知道晚了多久呢？

## 再看一张图

![左图是两个留出圈的放电计数，右图是相同数据在训练集主成分轴上的投影，颜色标记真实头朝向](assets/heading.png)

这里模拟了 24 个神经元。左图每一列是 250 毫秒内这 24 个神经元各自发放的次数。取出其中一列，按前六圈求出的两根轴做投影，便得到右图的一个点。图中只画了后两圈，最后才根据头朝向涂上颜色。

第 8.4.3 节的代码里，这些神经元之间没有递归连接。这个环是怎么来的？

换成真正的记录。我们从同一只小鼠的记录中找出两段，各长 250 毫秒。把 31 个神经元的动作电位加起来，两次都是 33 个。翻回去看录像，两次头朝向却相差了将近 173°。如果给你的是 31 个数，能分清这两次吗？如果只给你一个 33 呢？

## 小鼠睡着以后呢？

刚才这两个 250 毫秒的时间窗里，第 7 号神经元分别发放了 9 次和 0 次，第 24 号神经元分别发放了 0 次和 17 次。

取整段清醒测试记录，将每个窗的发放次数开平方，两列数的相关系数是 −0.455。现在只给你小鼠睡着以后的记录，还会是负数吗？

在第 8.4.4 节把「清醒方向」调到 0。左图每一个点代表一个神经元。先找出 7 号和 24 号，再把开关拨回去，看看这两个点各涂上了什么颜色。

刚才我们拿着录像去找和头朝向有关的神经元。要是一开始拿到的是那张没有颜色的图，你会想到去量头朝向吗？讲义里从这张图谈到 [Buzsáki 的《The Brain from Inside Out》](https://doi.org/10.1093/oso/9780190905385.001.0001)。

## 目录

| 部分 | 讲到哪里 | 动手试一下 |
|---|---|---|
| 1–3 | 向量、矩阵乘法、傅里叶分析 | 把 10、40、5 同时给两个神经元，再把同一条曲线分别投影到正弦和余弦上。 |
| 4–6 | 小波、稀疏编码、主成分分析 | 从脑电中暂时拿走四段起伏特别大的记录，重新找一次方差最大的方向。 |
| 7–8 | 卷起来的纸、头朝向细胞、网格细胞 | 从一个神经元的调谐曲线算出一群神经元的活动落在哪里。 |
| 9–10 | 旋转动力学、延迟重构 | 打乱时间顺序，再把图上的点连起来。只保留一个通道能不能把原来的圆画回来？ |
| 11–12 | 神经编码和群体解码 | 先遮住第 7 号神经元的记录，再把录像关掉，两次各猜什么？ |
| 13–15 | 隐马尔可夫模型、卡尔曼滤波、平滑与多种记录方式 | 小鼠突然转头了。上一窗的估计还该占多大分量？知道下一窗的放电以后呢？ |
| 16 | 如果现在给你一份实验数据呢？ | 拿同一组神经元，猜下一张光栅的朝向。为什么光栅还没出现，也能猜对 17 次？ |

## 怎样动手试一下

GitHub 上保留了图和运行结果。要改数值，打开 Colab 或 Jupyter，从第 0 部分按顺序运行。中文讲义有 29 组交互图。松开滑块重画，点「复原」回到例题。没有交互控件时仍可画出默认图。第 0 至 3 部分的实验不需要下载数据。

### 实验数据

**只做最后一章**　先运行第 0 部分，直接跳到第 16 部分即可。在 Colab 里勾选 `DOWNLOAD_PRACTICE`，读取约 1.8 MB 的数据。在仓库目录里可以离线运行。

| 小节 | 数据 | 一起算的问题 |
|---|---|---|
| 16.1 | 小鼠视觉区单元放电 | 发放率升高和分得清两种条纹是同一个问题吗？ |
| 16.2 | 同一实验的局部场电位 | 把 100 次电压平均以后再算功率，少掉的那部分在哪里？ |
| 16.3 | 人体枕区脑电和录像 | 闭眼时的中位数高一些，能猜对哪一秒闭着眼吗？ |
| 16.4 | 同一细胞的钙成像和电生理 | 一个动作电位引起多大的荧光变化？阈值调高，漏掉多少次？ |
| 16.5 | 伏隔核多巴胺光纤记录 | 两台仪器只在开头对一次表，最后能差多久？开阀和舔舐分得开吗？ |

[数据来源、原始记录编号、许可及重建方法](assets/recordings.md) · [提取代码](extract_recordings.py)

默认不联网。前面章节如需重算实测结果，可在第 0 部分选择相应的下载选项。缺少文件时，相应的计算会跳过。

- **第 4 至 6 部分**　`DOWNLOAD_EEG` 从原站读入 [Roesler（2013），EEG Eye State](https://doi.org/10.24432/C57G7J)。仓库中的 [eeg-eye-o1.csv.gz](assets/eeg-eye-o1.csv.gz) 已按原顺序摘出 O1 脑电和睁闭眼标记两列，保留全部 14,980 行，依 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 许可提供。克隆仓库后可直接运行。每 128 个点取一窗，最后 4 个点不够一窗，留在原文件里。
- **第 8 至 15 部分**　`DOWNLOAD_MOUSE` 下载 [Mouse32-140822.nwb](https://osf.io/jb2gd/)（约 36.6 MB）。已有文件可直接放在运行目录。这是 [Peyrache 等（2015）](https://doi.org/10.1038/nn.3968) [公开数据](https://doi.org/10.6080/K0G15XS1)中一只小鼠的一次记录。两个计数向量和第 7 号单元的分组统计已经写进正文，离线也可以算。

## 本地运行

已在 Python 3.12 上验证。以下命令适用于 macOS 和 Linux。Windows PowerShell 用户将激活环境的一行换为 `.venv\Scripts\Activate.ps1`。

```bash
git clone https://github.com/Vincent-B-Faust/From-Vectors-to-Neural-Manifolds.git
cd From-Vectors-to-Neural-Manifolds
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
jupyter lab
```

英文版保留 9 部分精简模拟课。打开任意一本讲义，从第 0 部分开始运行。在同一环境中执行 `python check_notebooks.py` 会分别启动全新内核，检查两个版本、数值结果及共享实验的一致性，保留已保存的输出。

## 读论文时带着三个问题

1. [头朝向与睡眠 · Chaudhuri 等，2019](https://www.nature.com/articles/s41593-019-0460-x)　除环状点云之外，睡眠中的轨迹提供了什么信息？
2. [网格细胞与环面 · Gardner 等，2022](https://www.nature.com/articles/s41586-021-04268-7)　为什么要区分不同网格模块？
3. [运动皮层与旋转 · Churchland 等，2012](https://www.nature.com/articles/nature11129)　哪些结论在打乱时间顺序后仍然成立？

## 漫画致谢与使用说明

开场漫画选自 Randall Munroe 的 xkcd，依次为 [外推 #605](https://xkcd.com/605/)、[线性回归 #1725](https://xkcd.com/1725/) 和 [曲线拟合 #2048](https://xkcd.com/2048/)。同一组点可以画出很多条线，哪一次新观察能帮你淘汰一种解释？

讲义正文及示例程序可自由使用、修改和分享。漫画、论文及外部数据保留各自的权利和[使用条件](assets/recordings.md)。欢迎[反馈问题](https://github.com/Vincent-B-Faust/From-Vectors-to-Neural-Manifolds/issues)。
