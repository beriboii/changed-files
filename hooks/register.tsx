import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

const PANE = 'changed-files'
const files = atom({ plugin: 'changed-files', key: 'files' } as const, [], {
  shape: 'files-1',
})

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'changed-files',
      description: 'Show the files Claude has changed in this session',
    })
    void $.ui.open({ id: PANE, title: 'Changed files' })

    return next(e)
  })

  on('command.run', { command: 'changed-files' }, async $ => {
    await $.ui.open({ id: PANE, title: 'Changed files' })

    return { text: 'Changed files panel opened.' }
  })

  on('tool.call', async ($, e, next) => {
    const ran = await next(e)
    const path =
      e.tool === 'Edit' || e.tool === 'Write'
        ? e.file_path
        : e.tool === 'NotebookEdit'
          ? e.notebook_path
          : undefined

    // A refused or failed call changed nothing.
    if (path !== undefined && ran.deny === undefined && !ran.isError) {
      await update($, files, list => {
        const edits = (list.find(one => one.path === path)?.edits ?? 0) + 1

        // Most recently changed first.
        return [{ path, edits }, ...list.filter(one => one.path !== path)]
      })
    }

    return ran
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Text } = $.ui.resolve(e)
    const list = await read($, files)

    return (
      <Box flexDirection="column">
        {list.length === 0 && <Text dimColor>No files changed yet.</Text>}
        {list.map(file => {
          const parts = file.path.split(/[\\/]/)
          const name = parts.pop() ?? file.path

          return (
            <Box flexDirection="column">
              <Text bold>
                {name}
                {file.edits > 1 ? ` (${file.edits} edits)` : ''}
              </Text>
              <Text dimColor>{parts.join('/')}</Text>
            </Box>
          )
        })}
      </Box>
    )
  })
}
