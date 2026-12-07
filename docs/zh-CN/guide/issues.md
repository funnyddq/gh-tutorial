# Issue 管理

```bash
# 创建 Issue
gh issue create --title "Bug: xxx" --body "详细描述"

# 列出 Issue
gh issue list
gh issue list --state open                    # open / closed / all
gh issue list --label "bug"                   # 按标签筛选
gh issue list --assignee @me                  # 分配给我的
gh issue list --author @me                    # 我创建的
gh issue list --limit 50                      # 限制数量

# 查看 Issue 详情
gh issue view 42
gh issue view 42 --web                        # 在浏览器中打开
gh issue view 42 --comments                   # 查看评论

# 查看与当前用户相关的 Issue
gh issue status

# 关闭 / 重新打开
gh issue close 42
gh issue reopen 42

# 编辑 Issue
gh issue edit 42 --title "新标题" --body "新内容"
gh issue edit 42 --add-label "bug" --remove-label "todo"

# 评论
gh issue comment 42 --body "我来处理"

# 删除 Issue
gh issue delete 42

# 置顶 / 取消置顶
gh issue pin 42
gh issue unpin 42

# 管理关联到 Issue 的分支
gh issue develop 42 --list                    # 列出关联分支
gh issue develop 42 --name feature-x --base main   # 创建并检出关联分支

# 操作 Issue 的附件（preview）
gh issue artifact list 42
gh issue artifact list 42 --type link                    # 只列出链接

# 创建附件（文件→文档、URL→链接）
gh issue artifact create 42 signin-plan.md
gh issue artifact create 42 'docs/signin-plan.md#Sign-in plan'   # 自定义名称
gh issue artifact create 42 https://example.com/runbook --name 'OAuth runbook'
gh issue artifact create 42 --body "内容" --name "说明"        # 从文本创建单个文档

# 查看附件
gh issue artifact view 42 2
gh issue artifact view 42 2 --web

# 编辑附件（重命名 / 替换内容 / 恢复历史版本）
gh issue artifact edit 42 2 --name "新名称"
gh issue artifact edit 42 2 --body-file new-content.md
gh issue artifact edit 42 2 --restore-version 5

# 下载附件
gh issue artifact download 42
gh issue artifact download 42 2 --dir notes
gh issue artifact download 42 2 --output -        # 打印单个附件内容

# 删除附件
gh issue artifact delete 42 2
gh issue artifact delete 42 2 5 --yes

# 转移 Issue 到其他仓库
gh issue transfer 42 owner/target-repo

# 锁定 / 解锁对话
gh issue lock 42
gh issue unlock 42

# 在浏览器中打开 Issue 列表
gh issue list --web
```
