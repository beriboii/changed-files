# changed-files

A Claude Code mod that adds a panel listing the files Claude has changed in the current session, most recent first, with an edit count. Type `/changed-files` to reopen the panel.

It tracks Claude's file-editing tools only; changes made by terminal commands are not listed.

## Install

At the prompt of a terminal session:

```
/plugin install changed-files --marketplace beriboii/changed-files
```

Answer `y` to add the marketplace, then choose a scope.

From a shell:

```
claude plugin install changed-files --marketplace beriboii/changed-files
```

In the desktop app: click **+** next to the prompt box, then **Plugins**, add the marketplace `beriboii/changed-files`, then add the plugin.
