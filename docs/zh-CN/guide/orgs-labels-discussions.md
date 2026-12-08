# 组织、标签与 Discussion 管理

## 典型流程：在新仓库里统一标签

```bash
# 查看你所属的组织
gh org list

# 从标签规范的仓库复制一套过来
gh label clone cli/cli --force

# 添加项目专用标签
gh label create "good first issue" --color "7057ff" --description "适合新人"

# 在 Discussion 里发布公告
gh discussion create --category "公告" --title "贡献指南已更新" --body "详见 CONTRIBUTING.md"
```

## 组织管理

```bash
# 列出当前用户所属的组织
gh org list

# 查看组织成员（通过 API）
gh api orgs/my-org/members --paginate --jq '.[].login'
```

## 标签管理

```bash
# 列出标签
gh label list

# 创建标签
gh label create bug --description "缺陷" --color "d73a4a"
gh label create "help wanted" --color "008672"

# 编辑标签
gh label edit bug --color "ff0000" --description "新描述"

# 删除标签
gh label delete bug

# 克隆标签到另一个仓库
gh label clone owner/source-repo
gh label clone owner/source-repo --force
```

## Discussion 管理

GitHub Discussions 相关命令目前处于 preview 阶段，可能随时调整。

```bash
# 创建讨论
gh discussion create --category "General" --title "想法" --body "内容"

# 列出讨论
gh discussion list

# 查看讨论
gh discussion view 123
gh discussion view 123 --web

# 编辑讨论
gh discussion edit 123 --title "新标题" --body "新内容"

# 评论讨论（含回复）
gh discussion comment 123 --body "回复内容"

# 指定仓库
gh discussion list --repo owner/repo
```

讨论可通过编号或 URL 指定，例如 `123` 或 `https://github.com/OWNER/REPO/discussions/123`。
