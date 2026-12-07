# Pull Request 管理

```bash
# 创建 PR（将当前分支推送到远程并发起 PR）
gh pr create
gh pr create --title "标题" --body "描述"
gh pr create --base main --head feature-branch   # 指定目标与源分支
gh pr create --draft                             # 创建草稿 PR
gh pr create --fill                              # 自动填充标题和描述
gh pr create --web                               # 在浏览器中填写

# 列出 PR
gh pr list
gh pr list --state all
gh pr list --assignee @me
gh pr list --author @me
gh pr list --label "enhancement"
gh pr list --base main
gh pr list --search "关键词"                      # 搜索

# 查看 PR
gh pr view 321
gh pr view 321 --comments                        # 查看评论
gh pr view 321 --web                             # 在浏览器打开

# 查看与当前用户相关的 PR
gh pr status

# 切换到某个 PR 的本地分支
gh pr checkout 321

# 在本地检出并查看 PR 差异（不切换分支）
gh pr diff 321

# 编辑 PR
gh pr edit 321 --title "新标题" --body "新内容"
gh pr edit 321 --add-label "enhancement" --remove-label "todo"

# 更新 PR 分支（将目标分支的最新提交合并进来）
gh pr update-branch 321

# 审查 PR
gh pr review 321 --approve                        # 批准
gh pr review 321 --comment --body "需要修改"       # 评论
gh pr review 321 --request-changes                # 请求修改

# 合并 PR
gh pr merge 321                                   # 交互式选择合并方式
gh pr merge 321 --merge                           # 合并提交
gh pr merge 321 --squash                          # 压缩合并
gh pr merge 321 --rebase                          # 变基合并
gh pr merge 321 --delete-branch                   # 合并后删除分支

# 关闭 / 重新打开 PR
gh pr close 321
gh pr reopen 321

# 锁定 / 解锁对话
gh pr lock 321
gh pr unlock 321

# 回退已合并的 PR
gh pr revert 321

# 标记为准备就绪（移除 draft 状态）
gh pr ready 321

# 评论 PR
gh pr comment 321 --body "已查看"

# 查看 CI 检查状态
gh pr checks 321
gh pr checks 321 --watch                          # 持续监听直到完成

# 快速合并依赖的所有已合并 PR
gh pr merge --auto --squash 321
```
