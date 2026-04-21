import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { CheckSquare } from "lucide-react"

export function Home() {
  return (
    <div className="flex flex-col items-center justify-center mt-24 text-center">
      <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-purple-400 bg-clip-text text-transparent">
        Bem vindo ao TodoList
      </h1>
      <p className="text-lg text-muted-foreground mt-4 max-w-md">
        Organize suas tarefas de forma simples e eficiente
      </p>
      <Button variant="outline" size="lg" className="mt-8 border-2 " asChild>
        <Link to="/tarefas">
          <CheckSquare className="mr-2 h-4 w-4" />
          Ver minhas tarefas
        </Link>
      </Button>
    </div>
  )
}