import { create } from 'zustand'
import axiosInstance from '../api/api'


interface Task {
  id: string
  title: string
  completed: boolean
}

interface TarefaStore {
    tarefas: Task[]
    textoInput: string
    setTextoInput: (title: string) => void
    carregarTarefas: () => Promise<void>
    adicionarTarefa: () => Promise<void>
    deletarTarefa: (id: string) => Promise<void>
    alternarStatus: (id: string, completed: boolean) => Promise<void>
}

export const useTarefaStore = create<TarefaStore>((set, get) => ({
    tarefas: [],
    textoInput: '',

    setTextoInput: (title: string) => {
        set({textoInput: title})
    },

    carregarTarefas: async () => {
        try {
           const res =  await axiosInstance.get('/tasks')
           set({ tarefas: res.data.tasks })
        } catch(error) {
            console.error('Não foi Possivel Carregar , tente novamente!', error)
        }
    },

    adicionarTarefa: async () => {
        const texto = get().textoInput
        await axiosInstance.post('/tasks', {title: texto})
        set({textoInput: ''})
        get().carregarTarefas()
    },

    deletarTarefa: async (id: string) => {
        try {
            await axiosInstance.delete(`/tasks/${id}`)
            get().carregarTarefas()
        } catch(error) {
            console.error('Erro ao deletar tarefa', error)
        }
    },

    alternarStatus: async (id, completed) => {
        try {
            await axiosInstance.put(`/tasks/${id}`, {completed: !completed})
            get().carregarTarefas()
        } catch(error) {
            console.error('Erro ao alternar status da tarefa', error)
        }
    }


}))


