# GitHub Repository Creation Date

<div align="center">
    <img src="https://count.getloli.com/@github-repo-creation-date?theme=rule34" alt="Visitor Count">
</div>

<p align="center">
    <a href="#中文"><b>中文</b></a> ·
    <a href="#english"><b>English</b></a>
</p>

---

## 中文

一个简单的用户脚本，用来在 GitHub 仓库首页显示仓库创建时间和项目年龄。

主要是个人习惯原因，经常会关注一个项目是什么时候创建的。GitHub 现在已经不再直接显示这个信息，所以顺手写了这个小脚本，也当作一个代码备份。

功能：

- 显示仓库创建时间
- 自动计算项目年龄
- 支持中英文显示
- 无需 GitHub API
- 自动适配深色模式

<p align="center">
    <img src="screenshots/preview.png" alt="预览">
</p>

### 安装

1. 安装用户脚本管理器（[Tampermonkey](https://www.tampermonkey.net/) 或 [Violentmonkey](https://violentmonkey.github.io/)）
2. 点击下方按钮一键安装：

<p align="center">
    <a href="https://github.com/bugrs-X/github-repo-creation-date/raw/main/github-repo-creation-date.user.js">
        <img src="https://img.shields.io/badge/Install-Userscript-brightgreen?style=for-the-badge" alt="安装">
    </a>
</p>

### 配置

```javascript
const CONFIG = {
  LANGUAGE: "zh", // 显示语言：en | zh
};
```

---

## English

A simple userscript that brings back the repository creation date and age on GitHub.

I often find myself checking when a project was originally created, but GitHub no longer displays this information on repository homepages. This small script was written to bring it back, while also serving as a personal code backup.

Features:

- Display repository creation date
- Automatically calculate repository age
- English and Chinese language support
- No GitHub API required
- Dark mode compatible

<p align="center">
    <img src="screenshots/preview.png" alt="Preview">
</p>

### Installation

1. Install a userscript manager ([Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/))
2. Click the badge below to install:

<p align="center">
    <a href="https://github.com/bugrs-X/github-repo-creation-date/raw/main/github-repo-creation-date.user.js">
        <img src="https://img.shields.io/badge/Install-Userscript-brightgreen?style=for-the-badge" alt="Install">
    </a>
</p>

### Configuration

```javascript
const CONFIG = {
  LANGUAGE: "en", // Display language: en | zh
};
```

---

## License

MIT
