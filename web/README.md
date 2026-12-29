# 网页讲义

GitHub Pages 直接发布 `main` 的 `/docs`。读者无需安装 Python。网页按章载入正文、公式、源码和图片。浏览器里的实验由 `docs/experiments.js` 绘制，使用讲义中的公式、记录片段或在原有训练集与测试集上预先算出的结果。它不会在浏览器里执行任意 Python 代码。

## 更新内容

在仓库根目录运行以下命令。只修改正文或英文讲解时，保留现有数据，执行最后两条即可。

```sh
python -m pip install -r requirements.txt markdown-it-py beautifulsoup4 Pillow
python web/export.py
python web/build.py
python -m http.server 8000 --directory docs
```

打开 [本地预览](http://localhost:8000/) 或 [英文预览](http://localhost:8000/?lang=en)。更新后将生成的文件和源文件一起提交。

- `export.py` 会运行中文讲义的代码。请使用已运行并保留了输出的讲义，将 [Mouse32-140822.nwb](https://osf.io/jb2gd/) 放在仓库根目录，保留 `assets/` 中的课堂样本。原始大文件不需要提交。各记录来源、许可、分箱及训练测试划分见[讲义说明](../README.md)和第 16 章。
- `english.txt` 每行开头是中文讲义的单元格序号，从 0 数起。`|` 换段，`@` 按顺序引入同一单元格的独立公式。英文为课堂简写。修改或移动单元格时，同步检查两个脚本的序号、实验标题及参数。编译时会核对独立公式数。
- `reader.js` 负责阅读、切换语言、搜索和导航。链接中的 `#ch8-191` 表示第 8 章第 191 号单元格。KaTeX 和字体随网页提供，许可见 [LICENSE](../docs/katex/LICENSE)。
