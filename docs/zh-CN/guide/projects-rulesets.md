# Projects 与规则集

## 典型流程：把 Issue 加到项目看板

```bash
# Projects 需要额外的 project scope
gh auth refresh -s project

# 创建看板，并加入一条已有 Issue
gh project create --owner my-org --title "Q1 路线图"
gh project item-add 1 --owner my-org --url https://github.com/your-user/my-app/issues/42

# 推送前检查分支受哪些规则约束
gh ruleset check main --repo your-user/my-app
```

## Projects 管理

管理 GitHub Projects（项目看板）。使用前需要 `project` 权限 scope：

```bash
gh auth refresh -s project
```

```bash
# 创建项目
gh project create --owner my-org --title "Roadmap"

# 列出项目
gh project list --owner my-org

# 查看项目
gh project view 1 --owner my-org
gh project view 1 --owner my-org --web

# 编辑 / 关闭 / 复制 / 删除
gh project edit 1 --owner my-org --title "新标题"
gh project close 1 --owner my-org
gh project copy 1 --owner my-org --target-owner target-org
gh project delete 1 --owner my-org

# 字段管理
gh project field-list 1 --owner my-org
gh project field-create 1 --owner my-org --name "优先级" --data-type TEXT
gh project field-delete 1 --owner my-org --id <field-id>

# 条目（item）管理
gh project item-list 1 --owner my-org
gh project item-add 1 --owner my-org --url https://github.com/owner/repo/issues/42
gh project item-create 1 --owner my-org --title "草稿条目"
gh project item-edit 1 --owner my-org --id <item-id> --field-id <field-id> --text "值"
gh project item-archive 1 --owner my-org --id <item-id>
gh project item-delete 1 --owner my-org --id <item-id>

# 关联 / 取消关联仓库或团队
gh project link 1 --owner my-org --repo owner/repo
gh project unlink 1 --owner my-org --repo owner/repo

# 标记为模板
gh project mark-template 1 --owner my-org
```

## 规则集

查看仓库或组织的 ruleset 信息。别名 `gh rs`。

```bash
# 列出规则集
gh ruleset list
gh ruleset list --repo owner/repo

# 查看规则集详情
gh ruleset view <ruleset-id>
gh ruleset view <ruleset-id> --web

# 查看哪些规则会应用到某个分支
gh ruleset check branch-name
gh ruleset check main --repo owner/repo
```
