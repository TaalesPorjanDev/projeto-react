import { useEffect } from "react"
import { useTarefaStore } from "../store/tarefaStore"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Card } from "@/components/ui/card"
import { Trash2 } from "lucide-react"

export function TodoList() {
  const { tarefas, textoInput, setTextoInput, adicionarTarefa, deletarTarefa, alternarStatus, carregarTarefas } = useTarefaStore()

  useEffect(() => {
    carregarTarefas()
  }, [])

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Formulário */}
      <div className="flex gap-2">
        <Input
          value={textoInput}
          onChange={(e) => setTextoInput(e.target.value)}
          placeholder="Nova tarefa..."
          onKeyDown={(e) => e.key === "Enter" && adicionarTarefa()}
        />
        <Button onClick={adicionarTarefa}>Adicionar</Button>
      </div>

      {/* Lista de tarefas */}
      <div className="space-y-2">
        {tarefas.map((tarefa) => (
          <Card key={tarefa.id} className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Checkbox
                  checked={tarefa.completed}
                  onCheckedChange={() => alternarStatus(tarefa.id, tarefa.completed)}
                />
                <span className={tarefa.completed ? "line-through text-muted-foreground" : ""}>
                  {tarefa.title}
                </span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => deletarTarefa(tarefa.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}