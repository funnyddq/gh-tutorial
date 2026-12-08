# Pull Request 管理

## 典型流程：经过审查合并一个修复

你已经推送了 Issue #42 的分支。现在创建 PR、等待 CI、处理审查意见，最后用 squash 合并。

```bash
# 复用提交信息创建 PR，并请求审查
gh pr create --fill --reviewer your-teammate --assignee @me

# 等待必需检查完成
gh pr checks 321 --watch

# 审查者要求修改：查看意见后推送修复
gh pr view 321 --comments
# ...提交并推送修复...

# 重新请求审查并合并
gh pr review 321 --request-changes --body "请检查边界情况"
gh pr ready 321
gh pr merge 321 --squash --delete-branch
```

草稿 PR 用 `gh pr create --draft --title "修复登录" --body "关闭 #42"`。

## 命令速查

```bash
# 创建 PR（推送当前分支并打开 PR）
gh pr create
gh pr create --title "修复登录崩溃" --body "关闭 #42"
gh pr create --base main --head feature-branch   # 指定目标分支与源分支
gh pr create --draft                             # 创建草稿 PR
gh pr create --fill                              # 自动填充标题与正文
gh pr create --web                               # 在浏览器中填写
gh pr create --reviewer your-teammate --assignee @me

# 列出 PR
gh pr list
gh pr list --state all
gh pr list --assignee @me
gh pr list --author @me
gh pr list --label "enhancement"
gh pr list --base main
gh pr list --search "is:open review-requested:@me"   # 待我审查的 PR

# 查看 PR
gh pr view 321
gh pr view 321 --comments                        # 显示评论
gh pr view 321 --web                             # 在浏览器中打开

# 查看与当前用户相关的 PR
gh pr status

# 检出 PR 的本地分支
gh pr checkout 321

# 查看 PR 的 diff（不切换分支）
gh pr diff 321

# 编辑 PR
gh pr edit 321 --title "新标题" --body "新正文"
gh pr edit 321 --add-label "enhancement" --remove-label "todo"

# 更新 PR 分支（合并目标分支的最新提交）
gh pr update-branch 321

# 审查 PR
gh pr review 321 --approve                        # 通过
gh pr review 321 --comment --body "需要修改"     # 评论
gh pr review 321 --request-changes                # 请求修改

# 检查 CI 状态
gh pr checks 321
gh pr checks 321 --watch                          # 等待完成

# 标记为可审查（取消草稿状态）
gh pr ready 321

# 合并 PR
gh pr merge 321                                   # 交互选择合并方式
gh pr merge 321 --merge                           # 普通合并
gh pr merge 321 --squash                          # squash 合并
gh pr merge 321 --rebase                          # rebase 合并
gh pr merge 321 --delete-branch                   # 合并后删除分支
gh pr merge --auto --squash 321                   # 检查通过后自动合并

# 评论 PR
gh pr comment 321 --body "已审查"

# 关闭 / 重新打开 / 回滚
gh pr close 321
gh pr reopen 321
gh pr revert 321

# 锁定 / 解锁对话
gh pr lock 321
gh pr unlock 321
```
