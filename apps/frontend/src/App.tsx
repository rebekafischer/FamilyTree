import { useEffect, useState } from 'react'
import {
  Background,
  Controls,
  Handle,
  Position,
  ReactFlow,
  type Edge,
  type Node,
  type NodeProps,
  type NodeTypes,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import './App.css'

type PersonNodeData = {
  kind: 'person'
  name: string
  years: string
  initials: string
}

type PartnershipNodeData = {
  kind: 'partnership'
}

type FamilyNode = Node<PersonNodeData | PartnershipNodeData>

const initialNodes: FamilyNode[] = [
  {
    id: 'alma',
    type: 'person',
    position: { x: 80, y: 30 },
    data: { kind: 'person', name: 'Alma Beispiel', years: '1931–2011', initials: 'AB' },
  },
  {
    id: 'erwin',
    type: 'person',
    position: { x: 390, y: 30 },
    data: { kind: 'person', name: 'Erwin Beispiel', years: '1928–2004', initials: 'EB' },
  },
  {
    id: 'union-one',
    type: 'partnership',
    position: { x: 270, y: 150 },
    data: { kind: 'partnership' },
  },
  {
    id: 'helene',
    type: 'person',
    position: { x: 80, y: 280 },
    data: { kind: 'person', name: 'Helene Beispiel', years: '1956–', initials: 'HB' },
  },
  {
    id: 'konrad',
    type: 'person',
    position: { x: 390, y: 280 },
    data: { kind: 'person', name: 'Konrad Muster', years: '1953–', initials: 'KM' },
  },
  {
    id: 'union-two',
    type: 'partnership',
    position: { x: 270, y: 405 },
    data: { kind: 'partnership' },
  },
  {
    id: 'nora',
    type: 'person',
    position: { x: -40, y: 535 },
    data: { kind: 'person', name: 'Nora Muster', years: '1982–', initials: 'NM' },
  },
  {
    id: 'emil',
    type: 'person',
    position: { x: 190, y: 535 },
    data: { kind: 'person', name: 'Emil Muster', years: '1985–', initials: 'EM' },
  },
  {
    id: 'laura',
    type: 'person',
    position: { x: 420, y: 535 },
    data: { kind: 'person', name: 'Laura Muster', years: '1988–', initials: 'LM' },
  },
]

const initialEdges: Edge[] = [
  { id: 'alma-union', source: 'alma', target: 'union-one', type: 'smoothstep' },
  { id: 'erwin-union', source: 'erwin', target: 'union-one', type: 'smoothstep' },
  { id: 'union-helene', source: 'union-one', target: 'helene', type: 'smoothstep' },
  { id: 'helene-union', source: 'helene', target: 'union-two', type: 'smoothstep' },
  { id: 'konrad-union', source: 'konrad', target: 'union-two', type: 'smoothstep' },
  { id: 'union-nora', source: 'union-two', target: 'nora', type: 'smoothstep' },
  { id: 'union-emil', source: 'union-two', target: 'emil', type: 'smoothstep' },
  { id: 'union-laura', source: 'union-two', target: 'laura', type: 'smoothstep' },
]

function PersonCard({ data }: NodeProps<FamilyNode>) {
  if (data.kind !== 'person') return null

  return (
    <article className="person-node">
      <Handle type="target" position={Position.Top} />
      <span className="person-avatar">{data.initials}</span>
      <span className="person-copy">
        <strong>{data.name}</strong>
        <small>{data.years}</small>
      </span>
      <Handle type="source" position={Position.Bottom} />
    </article>
  )
}

function Partnership({ data }: NodeProps<FamilyNode>) {
  if (data.kind !== 'partnership') return null

  return (
    <div className="partnership-node" aria-label="Partnerschaft">
      <Handle type="target" position={Position.Top} />
      <span>+</span>
      <Handle type="source" position={Position.Bottom} />
    </div>
  )
}

const nodeTypes: NodeTypes = {
  person: PersonCard,
  partnership: Partnership,
}

type ApiStatus = 'checking' | 'online' | 'offline'

function App() {
  const [apiStatus, setApiStatus] = useState<ApiStatus>('checking')
  const [selectedPerson, setSelectedPerson] = useState<PersonNodeData | null>(null)

  useEffect(() => {
    let controller: AbortController | undefined

    async function checkApi() {
      controller?.abort()
      const requestController = new AbortController()
      controller = requestController

      try {
        const response = await fetch('/api/health', { signal: requestController.signal })
        if (!response.ok) throw new Error('Backend response was not successful')

        const health: unknown = await response.json()
        if (
          typeof health !== 'object' ||
          health === null ||
          !('status' in health) ||
          health.status !== 'ok'
        ) {
          throw new Error('Backend returned an unexpected health response')
        }

        setApiStatus('online')
      } catch {
        if (!requestController.signal.aborted) setApiStatus('offline')
      }
    }

    function handleFocus() {
      void checkApi()
    }

    void checkApi()
    const intervalId = window.setInterval(() => void checkApi(), 30_000)
    window.addEventListener('focus', handleFocus)

    return () => {
      window.clearInterval(intervalId)
      window.removeEventListener('focus', handleFocus)
      controller?.abort()
    }
  }, [])

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="/" aria-label="FamilyTree Startseite">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M16 5v8M8 13h16M8 13v6m16-6v6M8 19H5m3 0h3m13 0h-3m3 0h3" />
              <circle cx="16" cy="5" r="2.5" />
              <circle cx="8" cy="13" r="2.5" />
              <circle cx="24" cy="13" r="2.5" />
              <circle cx="5" cy="22" r="2.5" />
              <circle cx="11" cy="22" r="2.5" />
              <circle cx="21" cy="22" r="2.5" />
              <circle cx="27" cy="22" r="2.5" />
            </svg>
          </span>
          <span>familytree</span>
        </a>

        <div className="nav-label">DEIN ARCHIV</div>
        <nav aria-label="Hauptnavigation">
          <a className="nav-item active" href="#stammbaum">
            <span className="nav-icon" aria-hidden="true">⌘</span>
            Stammbaum
          </a>
          <span className="nav-item disabled" aria-disabled="true">
            <span className="nav-icon" aria-hidden="true">♙</span>
            Personen
            <span className="soon-tag">BALD</span>
          </span>
        </nav>

        <div className="sidebar-footer">
          <div className="local-badge"><span /> Nur auf diesem Gerät</div>
          <p>Diese Beispielansicht enthält keine persönlichen Familiendaten.</p>
        </div>
      </aside>

      <main className="main-content" id="stammbaum">
        <header className="topbar">
          <div className="breadcrumb">Mein Archiv <span>/</span> Stammbaum</div>
          <div className={`api-status ${apiStatus}`} role="status">
            <span className="status-dot" />
            {apiStatus === 'checking'
              ? 'Backend wird geprüft'
              : apiStatus === 'online'
                ? 'Lokal verbunden'
                : 'Backend nicht erreichbar'}
          </div>
        </header>

        <section className="page-heading">
          <div>
            <div className="eyebrow">FAMILIENARCHIV</div>
            <h1>Dein Stammbaum</h1>
            <p>Jede Familie hat eine Geschichte. Hier beginnt deine.</p>
          </div>
          <div className="demo-pill"><span /> Beispielansicht</div>
        </section>

        <section className="tree-layout" aria-label="Stammbaum und Personendetails">
          <div className="tree-card">
            <div className="tree-toolbar">
              <div>
                <strong>Familienübersicht</strong>
                <span>3 Generationen · 7 Personen</span>
              </div>
              <div className="tree-legend">
                <span><i className="legend-person" /> Person</span>
                <span><i className="legend-partnership" /> Partnerschaft</span>
              </div>
            </div>
            <div className="tree-canvas">
              <ReactFlow
                nodes={initialNodes}
                edges={initialEdges}
                nodeTypes={nodeTypes}
                fitView
                fitViewOptions={{ padding: 0.18 }}
                minZoom={0.25}
                maxZoom={1.5}
                nodesDraggable={false}
                nodesConnectable={false}
                elementsSelectable
                onNodeClick={(_, node) => {
                  if (node.data.kind === 'person') setSelectedPerson(node.data)
                }}
              >
                <Background color="#e7e5df" gap={24} size={1} />
                <Controls showInteractive={false} />
              </ReactFlow>
            </div>
            <div className="tree-caption">
              <span>Beispieldaten — noch nicht in der Datenbank gespeichert</span>
              <span>Klicke auf eine Person für Details</span>
            </div>
          </div>

          <aside className="person-panel">
            {selectedPerson ? (
              <>
                <div className="panel-kicker">PERSONENDETAILS</div>
                <div className="detail-avatar">{selectedPerson.initials}</div>
                <h2>{selectedPerson.name}</h2>
                <p className="detail-dates">{selectedPerson.years}</p>
                <div className="detail-divider" />
                <div className="detail-row">
                  <span>Eintrag</span>
                  <strong>Beispielperson</strong>
                </div>
                <p className="detail-hint">Personenprofile und Bearbeitung folgen im nächsten Ausbauschritt.</p>
              </>
            ) : (
              <div className="panel-empty">
                <span className="empty-icon" aria-hidden="true">♙</span>
                <strong>Person auswählen</strong>
                <p>Klicke auf eine Person im Stammbaum, um ihre Details zu sehen.</p>
              </div>
            )}
          </aside>
        </section>

        <footer className="page-footer">
          <span>FamilyTree · Lokal &amp; privat</span>
          <span>Grundgerüst · Beispielansicht</span>
        </footer>
      </main>
    </div>
  )
}

export default App
