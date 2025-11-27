## Petshop Scheduler - Sistema de Agendamentos 
Aplicação front-end para gerenciamento de agendamentos de um petshop.
O sistema permite cadastrar, visualizar e remover agendamentos filtrados por data, com divisão automática por períodos (manhã, tarde e noite).

Feito com foco em **experiência do usuário, boa organização de código e interface moderna.**

## Funcionalidades
✅ Criar novos agendamento via modal. 
✅ Validar dados do formulário (nome, telefone, descrição). 
✅ Aplicar máscara e sanitização no número de telefone.
✅ Separar os agendamentos por período. 
✅ Filtrar automaticamente pela data selecionada. 
✅ Recarregar a interface após criações e exclusões. 
✅ Estrutura modular usando serviços.
✅ Uso de webpack como Bundler e Babel como transpilador. 


## Como executar o projeto? 

### 1. Clone o repo. 

```bash
git clone https://github.com/PedroMResende/petshop-scheduler.git
cd petshop-scheduler
```
### 2. Instale as dependências.
```bash
npm install
```
### 3. Suba o servidor
```bash
json-server --watch db.json --port 3000
```

### 4. Execute o projeto 
```bash
npm run dev
```


#### O Principal foco do trabalho foi trabalhar os conceitos base de Front-End antes de entrar no React/Vue/Angular ... 

