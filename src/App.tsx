import { Stage } from './components/Stage'
import { Flow } from './components/Flow'
import { Privacy } from './pages/Privacy'
import { useStageLayout } from './hooks/useMediaQuery'

export default function App() {
  const stage = useStageLayout()
  if (window.location.pathname.replace(/\/$/, '') === '/privacy') return <Privacy />
  return stage ? <Stage /> : <Flow />
}
