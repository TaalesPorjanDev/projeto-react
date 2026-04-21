// @ts-nocheck

import { createServer, Model } from 'miragejs'

createServer({
    models: {
        task: Model
        
    },
    seeds(server) {
        server.create('task', {title: 'Estudar React', completed: false})
        server.create('task', {title: 'Estudar Typescript', completed: false})
        server.create('task', {title: 'Estudar Lógica', completed: false})
    },
    routes() {
        this.get('/tasks', (schema) => {
            return schema.all('task')
        });
        
        this.post('/tasks', (schema, request) => {
            const dados = JSON.parse(request.requestBody)
            const novaTarefa = schema.create('task', { title: dados.title, completed: false })
            return novaTarefa
           
        });

        this.put('/tasks/:id', (schema,request) => {
            const id = request.params.id;
            const dados = JSON.parse(request.requestBody)

            const tarefa = schema.find('task', id)

            return tarefa?.update(dados)
        });

        this.delete('/tasks/:id', (schema,request) => {
            const id = request.params.id
            const tarefaRemovida = schema.find('task', id)

            tarefaRemovida?.destroy()
            return {message: 'Tarefa Removida com Sucesso!'}
        })
    },
    
})