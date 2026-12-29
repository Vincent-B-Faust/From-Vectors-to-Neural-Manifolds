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

假设我们同时记录了小鼠的头朝向和一组神经元的发放率。小鼠的头转了 90°，在神经状态空间中，发放率向量是不是也转了 90°？

第 1 部分用两个 250 毫秒的实际记录计算这两个角度。第 3 部分用傅里叶系数求单个神经元的偏好方向。有了这些系数，第 7 部分就可以直接写出对应的变换矩阵，再回到上面的问题。

| 版本 | 直接阅读，含图和输出 | 在线运行 |
|---|---|---|
| 中文详解 · 9 部分 | [打开中文讲义](20260121从向量到神经流形讲义.ipynb) | [在 Colab 运行](https://colab.research.google.com/github/Vincent-B-Faust/From-Vectors-to-Neural-Manifolds/blob/main/20260121%E4%BB%8E%E5%90%91%E9%87%8F%E5%88%B0%E7%A5%9E%E7%BB%8F%E6%B5%81%E5%BD%A2%E8%AE%B2%E4%B9%89.ipynb) |
| English · 9 shorter labs | [Read the English notebook](From-Vectors-to-Neural-Manifolds-English.ipynb) | [Run in Colab](https://colab.research.google.com/github/Vincent-B-Faust/From-Vectors-to-Neural-Manifolds/blob/main/From-Vectors-to-Neural-Manifolds-English.ipynb) |

![左图是两个留出圈的放电计数，右图是相同数据在训练集主成分轴上的投影，颜色标记真实头朝向](assets/heading.png)

**读图练习**　左图每一列是 250 毫秒内的 24 个计数，对应右图的一个点。图中只显示留出的两圈。投影轴由前六圈的计数拟合，角度只用于着色。模拟中细胞彼此没有递归连接，为什么右图仍然出现环？第 7 部分给出推导，第 8 部分再用看不见测试角度的模型作预测。

## 选一条学习路线

- **第一次学群体编码**　运行 0 → 1 → 2 → 3 → 6 → 7 → 8。从点积出发，用整圈留出检验预测。
- **处理电信号或钙信号**　运行 0 → 3 → 4 → 5 → 9。比较两种窗宽、核对小波重构，再观察指示剂的时间响应。
- **只做课堂演示**　运行 0 → 7 → 8。把 `simulate_hd()` 换成 `simulate_hd(amplitude=2)`，先预测环形和角误差会怎样变化，再重跑 7、8。

每部分都有一道自测与可展开的答案。英文版保留模拟实验，中文讲义还使用了 [Peyrache 等（2015）](https://doi.org/10.1038/nn.3968) 的一次小鼠丘脑记录。上图是 24 个模拟细胞，实测数据为 31 个丘脑前背核单元。

**重算实测数据**　中文讲义已保存图和输出。默认不联网，第 1 部分的两个实测向量和全部模拟都可直接运行。若要从完整记录重算，将第 0 部分的 `DOWNLOAD_MOUSE` 改为 `True`，从头运行，首次下载 [Mouse32-140822.nwb](https://osf.io/jb2gd/)（约 36.6 MB）。已有文件可放在运行目录。第 8 部分按连续时间留出检验解码，第 9 部分比较不同窗宽。

| 部分 | 核心问题 | 动手验证 |
|---|---|---|
| 1 · 向量 | 活动强度翻倍，模式变了吗？ | 比较向量夹角和头朝向之差，再改变坐标原点 |
| 2 · 矩阵 | 总面积变大，两个状态能否靠得更近？ | 比较变换前后的夹角和面积，跟踪衰减的旋转 |
| 3 · 傅里叶分析 | 平移波形会改变什么？ | 比较实测调谐曲线的峰与一阶分量的相位 |
| 4 · 时频分析 | 突发发生在什么时候？ | 比较短窗与长窗，用哈尔小波分解和重构 |
| 5 · 稀疏编码 | 重构越准，去噪就越好吗？ | 比较去噪误差，再用不同阶数重构方向调谐曲线 |
| 6 · 降维 | 展开瑞士卷后，纸面距离还保留多少？ | 比较距离排序及同一组实测状态的两种时间顺序 |
| 7 · 几何与动力学 | 同一圈点能否代表不同的运动规律？ | 比较清醒、睡眠中的相关结构，推导环和环面 |
| 8 · 重构与解码 | 只凭一个通道或一张投影图能推断什么？ | 比较按整圈留出与按时间留出的解码结果 |
| 9 · 多模态记录 | 低频与几何结构是否来自测量方式？ | 比较居中窗和截至当前的窗，检查测量核与特征权重 |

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

打开任意一本讲义，从第 0 部分开始运行。在同一环境中执行 `python check_notebooks.py` 会分别启动全新内核，检查两个版本、数值结果及共享实验的一致性，保留已保存的输出。

## 读论文时带着三个问题

1. [头朝向与睡眠 · Chaudhuri 等，2019](https://www.nature.com/articles/s41593-019-0460-x)　除环状点云之外，睡眠中的轨迹提供了什么信息？
2. [网格细胞与环面 · Gardner 等，2022](https://www.nature.com/articles/s41586-021-04268-7)　为什么要区分不同网格模块？
3. [运动皮层与旋转 · Churchland 等，2012](https://www.nature.com/articles/nature11129)　哪些结论在打乱时间顺序后仍然成立？

## 漫画致谢与使用说明

开场漫画选自 Randall Munroe 的 xkcd，依次为 [外推 #605](https://xkcd.com/605/)、[线性回归 #1725](https://xkcd.com/1725/) 和 [曲线拟合 #2048](https://xkcd.com/2048/)。同一组点可以画出很多条线，哪一次新观察能帮你淘汰一种解释？

本讲义可自由使用、修改和分享。外部漫画及论文的权利归各自权利人所有。欢迎[反馈问题](https://github.com/Vincent-B-Faust/From-Vectors-to-Neural-Manifolds/issues)。
