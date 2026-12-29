# 从向量到神经流形

**大脑计算的几何原理** · [English guide](README_EN.md)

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

同一只小鼠，同一组 31 个神经元。取两个 250 毫秒的时间窗，数一数，都是 33 个动作电位。小鼠的头朝向却相差了将近 173°。

如果把录像关掉，只给你这两组数，能不能知道它朝哪儿？如果只告诉你两次都是 33 个呢？

第 1 部分先把上下两行对应的数相乘再相加。到第 14 部分，我们还会回到这两个时间窗，把神经元编号一个一个擦掉，看哪一步开始分不清两个方向。

| 版本 | 直接阅读，含图和输出 | 在线运行 |
|---|---|---|
| 中文详解 · 14 部分 | [打开中文讲义](20260121从向量到神经流形讲义.ipynb) | [在 Colab 运行](https://colab.research.google.com/github/Vincent-B-Faust/From-Vectors-to-Neural-Manifolds/blob/main/20260121%E4%BB%8E%E5%90%91%E9%87%8F%E5%88%B0%E7%A5%9E%E7%BB%8F%E6%B5%81%E5%BD%A2%E8%AE%B2%E4%B9%89.ipynb) |
| English · 9 shorter labs | [Read the English notebook](From-Vectors-to-Neural-Manifolds-English.ipynb) | [Run in Colab](https://colab.research.google.com/github/Vincent-B-Faust/From-Vectors-to-Neural-Manifolds/blob/main/From-Vectors-to-Neural-Manifolds-English.ipynb) |

![左图是两个留出圈的放电计数，右图是相同数据在训练集主成分轴上的投影，颜色标记真实头朝向](assets/heading.png)

**读图练习**　左图每一列是 250 毫秒内的 24 个计数，对应右图的一个点。图中只显示留出的两圈。投影轴由前六圈的计数拟合，角度只用于着色。模拟中细胞彼此没有递归连接，为什么右图仍然出现环？第 7 部分给出推导，第 8 部分再用看不见测试角度的模型作预测。

## 怎样动手试一下

GitHub 上保留了实测图和输出。在 Colab 或 Jupyter 中先运行第 0 部分，再按顺序运行后面的代码。中文讲义有 15 组交互图。松开滑块重画，点“复原”回到例题的数值。没有交互控件时，程序仍可画出默认图。

- **从头读**　从三个神经元开始，把夹角、矩阵和傅里叶系数一直用到同一只小鼠的头朝向解码。
- **只做一堂模拟课**　运行 0 → 7 → 8。第 8.4 节把调谐振幅拖到 0，看看同样的程序还能不能猜对方向。
- **比较滤波与平滑**　运行第 0 部分，再做第 10 至 12 部分的手算和模拟。试试小鼠突然转头时，前面的估计还应该占多大分量。
- **重算实测的编解码结果**　运行 0 → 1 → 3 → 6 → 7 → 8 → 9 → 10 → 11 → 12 → 13 → 14。第 13 部分给录像猜放电，第 14 部分给放电猜方向。

### 实验数据

上方的环来自 24 个模拟神经元。中文讲义的实测数据来自 [Peyrache 等（2015）](https://doi.org/10.1038/nn.3968) 的一只小鼠、一次记录，其中有 31 个丘脑前背核单元。第 1 部分两组计数和第 5 部分第 7 号单元的分组统计已经写进讲义，离线可算。

默认不联网。要从完整记录重新计算，将第 0 部分的 `DOWNLOAD_MOUSE` 改为 `True` 后从头运行。首次下载 [Mouse32-140822.nwb](https://osf.io/jb2gd/)（约 36.6 MB）。已有文件可直接放在运行目录。如果没有数据文件，完整记录的计算会跳过，想看保存的结果可直接读 GitHub 版本。

### 目录

| 部分 | 讲到哪里 | 留下的问题 |
|---|---|---|
| 1 | 向量与投影 | 发放率都不小于 0，怎么算出大于 90° 的夹角？ |
| 2 | 线性变换与特征值 | 为什么两个实变量的方程里会算出虚数？ |
| 3 | 傅里叶分析与调谐曲线 | 发生时间不同的两次振荡，幅值谱怎么会一样？ |
| 4 | 短时傅里叶变换与小波 | 连噪声也原样重构了，哪些系数可以去掉？ |
| 5 | 稀疏编码与压缩 | 31 个神经元，每个细胞四个系数，为什么又说只有一个变量？ |
| 6 | 线性与非线性降维 | 重新排列时间，点的位置没变，哪一项变了？ |
| 7 | 环、环面与旋转 | 把一根坐标轴遮住，还能画出这个环吗？ |
| 8 | 延迟重构与解码 | 多用半秒的放电，方向能不能估得更准？ |
| 9 | 多模态记录 | 18、19、9 和 9、19、18 取完平均还有区别吗？ |
| 10 | 隐马尔可夫模型 | 每次只数新出现的放电，之前的判断怎么保留？ |
| 11 | 卡尔曼滤波 | 平均误差几乎没变，小鼠快速转头时呢？ |
| 12 | 滤波与平滑 | 知道下一窗没有放电，能不能改一下上一窗的判断？ |
| 13 | 神经编码 | 只给头朝向，能否预测第 7 号神经元下一次会发放多少？ |
| 14 | 群体解码 | 只告诉你总数是 33，究竟少了哪些信息？ |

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

本讲义可自由使用、修改和分享。外部漫画及论文的权利归各自权利人所有。欢迎[反馈问题](https://github.com/Vincent-B-Faust/From-Vectors-to-Neural-Manifolds/issues)。
