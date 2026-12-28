# 删除会话

给 DeepSeek Harness（DSH）增加真正的永久删除会话功能。

DSH 原生只有「归档会话」，不会真正删除数据。这个插件在每个会话行的悬停操作区增加一个垃圾桶按钮，并在会话的右键菜单和「…」菜单中加入「删除会话」，用它来永久清除会话。

## 用途

- 删除不想要的会话及其历史记录。
- 同时清理该会话的子代理和侧边对话记录。
- 删除前会要求确认，并提示此操作不可恢复。

## 使用方法

1. 鼠标悬停在会话行上，点击末尾的红色垃圾桶按钮；或右键会话 / 点击行尾「…」菜单，选择「删除会话」。
2. 在确认框里核对会话标题，点击「永久删除」。
3. 成功后会话会从列表消失，并出现「会话已永久删除」提示。

## 注意事项

- 永久删除不可撤销；只归档不算删除。
- 工作区、文件和其它会话不受影响。
- 如果目标会话仍在运行，会先停止它的当前工作；删除正在查看的会话会关闭该对话。
- 已归档的会话在显示已归档的列表中同样可以永久删除。
- 适配当前 DSH `0.4.0-rc.1`；DSH 升级后建议先验证一次。

---

# Delete sessions (English)

Adds a permanent delete action to DSH's session list.

- Hover a session row and click the trash button at the end of the row.
- The action is also available as **Delete session** in the session context menu and the row's More menu.
- Deletion asks for confirmation and cannot be undone. It permanently removes the session log, its subagent and side-chat histories, and registry references. Workspace records, files, and other sessions remain.
- If the target is still running, DSH stops its work before deleting it. Deleting the session you are currently viewing closes that conversation.
- Archived sessions remain reachable with the archived filter and can still be permanently deleted.

The plugin uses DSH's existing `workspaceRegistry.deleteSession` Host API. The tested DSH build keeps an opened Session's Agent resident with a persistence write handle even after its turn ends; the Host half therefore tears down that live Agent through the Agent loop's lifecycle effect before asking the registry to delete, so open and recently opened Sessions can be removed too. This part relies on the installed DSH 0.4.0-rc.1 runtime layout and should be re-tested after a DSH upgrade. Turn the plugin off to remove the action.
