import { expect, test } from 'claude-code/testing'

const PANE = {
  plugin: 'changed-files',
  component: 'Pane',
  requestId: 'changed-files',
  props: {
    title: 'Changed files',
    isFocused: false,
    bodyColumns: 40,
    placement: 'dock',
    scroll: { offset: 0, bodyRows: 20 },
    view: {},
  },
} as const

test('lists edited files and ignores reads', async ($, on) => {
  on('tool.call', () => ({ result: {} }))

  await $.tool.call({ tool: 'Write', file_path: 'C:\\a\\one.txt', content: 'x' })
  await $.tool.call({ tool: 'Write', file_path: 'C:\\a\\one.txt', content: 'y' })
  await $.tool.call({ tool: 'Read', file_path: 'C:\\a\\two.txt' })

  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })

  expect((await ui.find({ type: 'Text', text: /one/ }))?.text).toBe(
    'one.txt (2 edits)',
  )
  expect(await ui.find({ type: 'Text', text: /two/ })).toBeUndefined()
  await ui.unmount()
})
