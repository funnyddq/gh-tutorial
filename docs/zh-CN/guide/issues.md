# Issue 管理

## 典型流程：分诊并修复一个 Bug

用户报告登录失败。你找到这条 Issue、认领它、创建关联分支，并在修复合并后关闭它。

```bash
# 找出尚未分配的 open bug
gh issue list --label bug --state open --limit 20

# 阅读报告与讨论
gh issue view 42 --comments

# 确认并认领
gh issue comment 42 --body "在 v1.2 上复现了 —— 我来处理。"
gh issue edit 42 --add-assignee @me --add-label "处理中"

# 创建与该 Issue 关联的分支（以默认分支为基线）
gh issue develop 42 --name fix-login --base main
# ...提交并推送；PR 正文中会自动引用 #42...

# PR 合并后
gh issue close 42 --comment "已在 #321 修复"
```

## 命令速查

```bash
# 创建 Issue
gh issue create --title "Bug：Safari 下登录失败" --body "复现步骤……"
gh issue create --title "功能建议" --body-file request.md   # 从文件读取正文
gh issue create --web                                      # 在浏览器中填写

# 列出 Issue
gh issue list
gh issue list --state open                    # open / closed / all
gh issue list --label "bug"                   # 按标签筛选
gh issue list --assignee @me                  # 分配给我
gh issue list --author @me                    # 我创建的
gh issue list --limit 50                      # 限制数量
gh issue list --web                           # 在浏览器中打开列表

# 查看详情
gh issue view 42
gh issue view 42 --web                        # 在浏览器中打开
gh issue view 42 --comments                   # 显示评论

# 查看与当前用户相关的 Issue
gh issue status

# 关闭 / 重新打开
gh issue close 42
gh issue close 42 --comment "已在 #321 修复"
gh issue reopen 42

# 编辑 Issue
gh issue edit 42 --title "新标题" --body "新正文"
gh issue edit 42 --add-label "bug" --remove-label "todo"
gh issue edit 42 --add-assignee @me

# 评论
gh issue comment 42 --body "我来处理"
gh issue comment 42 --body-file update.md

# 置顶 / 取消置顶
gh issue pin 42
gh issue unpin 42

# 管理 Issue 关联分支
gh issue develop 42 --list                    # 列出关联分支
gh issue develop 42 --name feature-x --base main   # 创建并切换到关联分支

# 转移到其它仓库
gh issue transfer 42 owner/target-repo

# 锁定 / 解锁对话
gh issue lock 42
gh issue unlock 42

# 删除 Issue
gh issue delete 42
```

## Issue artifact（preview）

给 Issue 附加文档或链接，再读回来：

```bash
# 创建 artifact（文件 -> 文档，URL -> 链接）
gh issue artifact create 42 signin-plan.md
gh issue artifact create 42 'docs/signin-plan.md#Sign-in plan'   # 自定义名称
gh issue artifact create 42 https://example.com/runbook --name 'OAuth runbook'
gh issue artifact create 42 --body "排查记录" --name "note"

# 列出 / 查看
gh issue artifact list 42
gh issue artifact list 42 --type link                    # 只看链接
gh issue artifact view 42 2
gh issue artifact view 42 2 --web

# 编辑（改名 / 替换内容 / 恢复版本）
gh issue artifact edit 42 2 --name "新名称"
gh issue artifact edit 42 2 --body-file new-content.md
gh issue artifact edit 42 2 --restore-version 5

# 下载
gh issue artifact download 42
gh issue artifact download 42 2 --dir notes
gh issue artifact download 42 2 --output -        # 输出单个 artifact 的内容

# 删除
gh issue artifact delete 42 2
gh issue artifact delete 42 2 5 --yes
```
