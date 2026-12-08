# Release 与 Gist 管理

## 典型流程：用构建产物发布版本

```bash
# 打标签并推送
git tag v1.0.0 && git push origin v1.0.0

# 自动生成说明并附上构建产物
gh release create v1.0.0 --generate-notes ./dist/*.tar.gz

# 确认发布结果
gh release view v1.0.0 --web

# 把一段排查日志作为 gist 分享
gh gist create debug.log --desc "登录失败日志"
```

## Release 管理

```bash
# 创建 Release
gh release create v1.0.0
gh release create v1.0.0 --title "v1.0.0" --notes "发布说明"
gh release create v1.0.0 --notes-file CHANGELOG.md
gh release create v1.0.0 --generate-notes        # 自动生成发布说明
gh release create v1.0.0 ./dist/*.tar.gz         # 附带资产文件
gh release create v1.0.0 --draft                 # 草稿
gh release create v1.0.0 --prerelease            # 预发布
gh release create v1.0.0 --latest                # 标记为最新
gh release create v1.0.0 --target main           # 指定目标分支/提交

# 列出 Release
gh release list
gh release list --limit 20

# 查看 Release
gh release view v1.0.0
gh release view v1.0.0 --web

# 下载 Release 资产
gh release download v1.0.0
gh release download v1.0.0 --pattern "*.tar.gz"
gh release download v1.0.0 --dir ./downloads

# 上传资产到已有 Release
gh release upload v1.0.0 ./dist/new-asset.zip

# 编辑 / 删除 Release
gh release edit v1.0.0 --title "新标题"
gh release delete v1.0.0

# 删除 Release 中的某个资产
gh release delete-asset v1.0.0 <asset-name>

# 验证 Release 及其资产的 provenance 证明
gh release verify v1.0.0 --repo owner/repo
gh release verify-asset ./dist/asset.tar.gz --repo owner/repo
```

## Gist 管理

```bash
# 创建 Gist
gh gist create file.txt
gh gist create file1.txt file2.py
gh gist create file.txt --public               # 公开（默认私有）
gh gist create file.txt --desc "描述"

# 列出 Gist
gh gist list
gh gist list --public
gh gist list --secret
gh gist list --limit 10

# 查看 Gist
gh gist view <gist-id>
gh gist view <gist-id> --web
gh gist view <gist-id> --files                 # 列出文件

# 编辑 Gist
gh gist edit <gist-id>
gh gist edit <gist-id> --add new-file.txt      # 添加文件
gh gist edit <gist-id> --filename old.txt --add new-content.txt   # 替换文件内容

# 重命名 Gist 中的文件
gh gist rename <gist-id> old.txt new.txt

# 删除 Gist
gh gist delete <gist-id>

# 克隆 Gist
gh gist clone <gist-id>
```
