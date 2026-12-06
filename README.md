# Hang Zhao 的个人学术主页

最初基于 [Minimal Light](https://github.com/yaoyao-liu/minimal-light) 主题（CC0 许可），现在的深色翡翠绿外观是在它的基础上重新设计的。

## 一、在 GitHub 网页上修改的基本操作

**改文字**
1. 在仓库里点开要改的文件
2. 点右上角的铅笔图标（Edit this file）
3. 改完后点右上角绿色的 **Commit changes**，在弹窗里再点一次 **Commit changes**
4. 等 1–2 分钟，刷新网站（Mac 按 Cmd+Shift+R，Windows 按 Ctrl+Shift+R，强制刷新）

**传图片或 PDF**
1. 在仓库里进入 `assets/img`（图片）或 `assets/files`（PDF）文件夹
2. 点右上角 **Add file → Upload files**，把文件拖进去
3. 点 **Commit changes**
4. 再到对应的文字文件里，把文件名改成你刚上传的文件名

**文件名注意**：只用英文字母、数字、短横线，不要有空格和中文，例如 `avatar-2026.jpg`。大小写要一致：`Photo.JPG` 和 `photo.jpg` 是两个不同的文件。

## 二、想改什么，去哪里改

| 想改的内容 | 文件 | 具体位置 |
|---|---|---|
| 名字、职位、单位 | `_config.yml` | `title:`、`position:`、`affiliation:` |
| 邮箱和头像下方的图标链接 | `_config.yml` | `email:`、`google_scholar:`、`researchgate:`、`linkedin:`、`twitter:`（X）、`xiaohongshu:` |
| Interests 列表 | `_config.yml` | `interests:` 下面一行一个 |
| 首屏简介文字 | `_includes/about.md` | 普通文字，链接写成 `[文字](网址)` |
| 头像 | 照片传到 `assets/img/` | `_config.yml` 里的 `avatar:` |
| 头像右下角的小徽章 | `_config.yml` | `avatar_badge:`，换成别的 emoji，或在行首加 `#` 去掉 |
| 首屏背景照片 | 照片传到 `assets/img/` | `_config.yml` 里的 `hero_image:`；照片太亮看不清字就调大 `hero_dim:`，想让画面上下移动就改 `hero_position:` |
| 默认深色还是浅色 | `_config.yml` | `theme_default:` 填 `dark`、`light` 或 `auto` |
| CV | PDF 命名为 `curriculum_vitae.pdf`，传到 `assets/files/` | 第一次上传后，把 `_config.yml` 里 `# cv_link:` 那一行最前面的 `#` 删掉；以后同名上传会直接替换旧的 |
| 教育经历和学校 logo（显示在首屏 Interests 右边） | `_data/education.yml` | 每所学校一段；logo 传到 `assets/img/` 后填文件名 |
| 新闻 | `_data/news.yml` | 每条一段，最新的放最上面 |
| 论文和期刊封面 | `_data/publications.yml` | 每篇一段；封面传到 `assets/img/` 后填在 `cover:` |
| 博客文章 | `_posts/` 文件夹 | 每篇一个文件 |
| My Research 的文字 | `_includes/research.md` | 普通文字；想分两段，中间空一行 |
| My Research 的照片和照片下的小字 | 照片传到 `assets/img/` | `_config.yml` 里的 `research_image:` 和 `research_caption:`；小字一行写一项，前面是 `- `，整行用英文双引号包起来；不想要小字就把这几行都删掉 |
| 首页板块的先后顺序 | `index.html` | 上下移动 `{% include ... %}` 那几行；顶部导航栏的顺序在 `_includes/topnav.html` 里，记得一起改 |
| 颜色 | `_sass/site.scss` | 文件最上面两组：第一组深色，第二组浅色，每个色号旁边都有中文说明 |

## 三、图片尺寸建议

- **首屏背景照片**：横版，宽度 2000 像素左右，压缩到 500 KB 以内。照片中间那块会放文字，最好是天空、草地这类比较"安静"的区域；手机上会裁掉左右两边，主体尽量放在画面中间
- **头像**：正方形，至少 400×400 像素，脸放在正中间（网页会裁成圆形）
- **My Research 照片**：横版，宽高比 4:3 最合适（网页会按 4:3 显示，多出的部分从中间裁掉），宽度 1200 像素左右
- **学校 logo**：正方形，透明背景的 PNG 最好看（网页上会放在一块白色圆角方块里）
- **期刊封面**：竖版，宽高比约 3:4，宽度至少 300 像素。没有封面（比如预印本）就删掉 `cover:` 那一行，左侧会显示一个带书本图标的空白方框
- **文件大小**：每张尽量小于 500 KB，太大会让网页打开变慢

## 四、常见操作

- **加一篇论文**：在 `_data/publications.yml` 里复制一整段（从 `- title:` 开始到下一段之前），粘贴到 `main:` 下面最上方，再改内容。
- **加一条新闻**：在 `_data/news.yml` 里复制一段（`- date:` 和下面的 `text:` 两行），粘贴到最上面再改。
- **写一篇博客**：在仓库首页点 **Add file → Create new file**，文件名一栏输入 `_posts/2026-12-05-my-post.md`（日期加英文标题；输入斜杠 `/` 时会自动建好 `_posts` 文件夹），内容开头写三行：

  ```
  ---
  title: 文章标题
  ---
  ```

  下面直接写正文。
- **隐藏某个图标**：在 `_config.yml` 里那一行最前面加一个 `#`。

## 五、改完网站没变化或者坏了

- 先强制刷新一次，浏览器可能还在显示旧页面。
- 打开仓库的 **Actions** 标签页：绿色勾表示网站已经生成好了；红色叉表示生成失败，多半是 `.yml` 文件格式写错了。
- `.yml` 文件最容易出错的地方：
  - 冒号后面要有一个空格：`title: Hang Zhao`
  - 缩进用空格，不要用 Tab，并且和上下行对齐
  - 内容里本身有冒号时，整段要用英文双引号括起来
- 实在找不到问题：在文件页面点 **History**，可以看到之前的每个版本，把文件内容改回上一个正常的版本即可。
