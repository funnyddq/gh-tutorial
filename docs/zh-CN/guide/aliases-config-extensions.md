# 别名、配置与扩展

## 典型流程：定制日常使用方式

```bash
# 用 SSH 克隆，VS Code 作为编辑器
gh config set git_protocol ssh
gh config set editor "code --wait"

# 给高频命令起短别名
gh alias set co 'pr checkout'
gh alias set bugs 'issue list --label bug'
gh co 321          # 等同于 gh pr checkout 321

# 装一个仪表盘扩展，之后统一升级
gh extension install dlvhdr/gh-dash
gh extension upgrade --all
```

## 别名（alias）

```bash
# 创建别名
gh alias set co 'pr checkout'
gh alias set pv 'pr view'
gh alias set bugs 'issue list --label bug'

# 列出别名
gh alias list

# 删除别名
gh alias delete bugs

# 从 YAML 文件批量导入别名
gh alias import aliases.yml

# 使用 shell 的别名（以 ! 开头）
gh alias set issues '!gh issue list | head -n 5'
```

> `gh co` 是内置别名，等价于 `gh pr checkout`。

## 配置（config）

```bash
# 查看配置
gh config list

# 设置配置
gh config set git_protocol ssh          # 使用 SSH 克隆
gh config set editor "code --wait"      # 设置编辑器
gh config set browser "chrome"          # 设置默认浏览器
gh config set prompt enabled            # 是否启用交互式提示

# 读取单个配置
gh config get git_protocol

# 清除本地配置缓存（登录信息等）
gh config clear-cache
```

## 扩展

```bash
# 安装扩展（如 gh-dash、gh-copilot 等）
gh extension install owner/gh-extension-name
gh extension install dlvhdr/gh-dash

# 列出已安装扩展
gh extension list

# 更新扩展
gh extension upgrade gh-dash
gh extension upgrade --all

# 删除扩展
gh extension remove gh-dash

# 搜索扩展
gh extension search dashboard

# 在浏览器中打开扩展的仓库页面
gh extension browse gh-dash

# 直接以独立程序方式执行某个已安装的扩展
gh extension exec gh-dash --flag

# 创建新扩展
gh extension create my-extension
```
