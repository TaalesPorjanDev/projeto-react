import { useEffect } from 'react'
import { useTarefaStore } from '../store/tarefaStore'

export function TodoList() {
  const {tarefas, textoInput, setTextoInput, adicionarTarefa, deletarTarefa, alternarStatus, carregarTarefas} = useTarefaStore()

   useEffect(() => {
      carregarTarefas()
    }, [])
    
    
  
  return (
    <div>
      <input 
        value={textoInput}
        onChange={(event) => setTextoInput(event.target.value)}
        placeholder='Nova Tarefa' 
      />

      <button onClick={adicionarTarefa}>Adicionar Tarefa</button>

      <ul>
        {tarefas.map(tarefaAtual => (
          <li key={tarefaAtual.id}>
            <input 
              type="checkbox" 
              checked={tarefaAtual.completed}
              onChange={() => alternarStatus(tarefaAtual.id, tarefaAtual.completed)}  
            />
          {tarefaAtual.title}
          <button onClick={() => deletarTarefa(tarefaAtual.id)}>Deletar</button>
          </li>
        ))}
      </ul>
    </div>
  )
}





