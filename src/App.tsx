import { useState } from 'react'
import reactLogo from './assets/react.svg'
import TaskCard from './components/TaskCard'
import viteLogo from '/vite.svg'
import './App.css'
import ListTasks from './components/ListTasks'
import DropDown from './components/DropDown'
import Test from './components/Test'

function App() {
  const [count, setCount] = useState(0);
  const tasks = ["rocambolerocambolerocambolerocambolerocambolerocambolerocambolerocambole","Echeverria","maicon"];
  const newTasks = {"rocambole": "makeRocambole", "Echeverria": "very smart"}
  return (
    <>
	<Test> Olá, amigo </Test>

      <TaskCard title='Minhas Tarefas' buttonMessage='Adicionar uma tarefa'>
        <ListTasks title='sem data'>{tasks}</ListTasks>
      </TaskCard>
      <DropDown>{["rocambole", "Echeverria"]}</DropDown>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>


    </>
  )
}

export default App
