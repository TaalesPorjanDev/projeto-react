import { Routes, Route} from 'react-router-dom'
import { Home } from './pages/Home'
import { TodoList } from './pages/TodoList'
import { Sobre } from './pages/Sobre'
import { Menu } from './components/Menu'

export function App() {
  return (
    <>
    <Menu />
    <main className='container mx-auto px-4 py-8'>
    <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/tarefas" element={<TodoList />}/>
      <Route path="/sobre" element={<Sobre />}/>
    </Routes>
    </main>
    </>
  )
}

