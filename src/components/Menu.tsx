import { Link } from "react-router-dom"

export function Menu() {
  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <div className="font-bold text-xl">📋 TodoList</div>
        
        {/* Links */}
        <div className="flex gap-4">
          <Link to="/">Home</Link>
          <Link to="/tarefas">Tarefas</Link>
          <Link to="/sobre">Sobre</Link>
        </div>
      </div>
    </nav>
  )
}