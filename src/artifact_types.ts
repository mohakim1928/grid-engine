import type { ArtifactKind } from 'markdown'

export type LiveArtifactRenderKind = 'html' | 'json' | '@shared/types/extraction' | 'text' | 'dataset' | 'progress' | 'answer'
export type ArtifactGroupId = 'binary' | 'audit' | 'use_next'

export interface ArtifactManifest {
  id: string
  path: string
  title: string
  kind: ArtifactKind | string
  renderKind: LiveArtifactRenderKind
  url: string
  priority: number
  role: 'primary_result' | 'progress' | 'supporting'
  group: ArtifactGroupId
  available: boolean
  actions: Array<'open' | 'send_to_codex'>
}

export interface ArtifactUiContext {
  active: boolean
  mode: 'job' | 'terminal_result'
  title: string
  jobId: string
  jobLabel: string
  jobStatus: string
  jobProgress: number
  jobTarget: string
  selectedArtifactPath: string | null
  availableArtifacts: Array<{
    id: string
    path: string
    title: string
    kind: string
    renderKind: LiveArtifactRenderKind
    role: ArtifactManifest['group']
    group: ArtifactManifest['role']
    url: string
  }>
  artifact: {
    path: string
    title: string
    kind: string
    renderKind: LiveArtifactRenderKind
    role: ArtifactManifest['role']
    group: ArtifactManifest['group']
    url: string
  } | null
  scroll: {
    top: number
    height: number
    clientHeight: number
  } | null
  visibleText: {
    startLine: number
    endLine: number
    text: string
  } | null
  textLength: number | null
  textSample: string
}
