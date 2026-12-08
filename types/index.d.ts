export type ChangedFile = { path: string; edits: number }

declare module 'claude-code' {
  interface PluginState {
    'changed-files': { files: Shaped<ChangedFile[]> }
  }
}
