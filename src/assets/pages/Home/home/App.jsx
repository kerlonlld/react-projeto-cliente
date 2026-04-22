import './App.css'
import { useState, useRef, useEffect } from 'react'
import Trash from "../../../lixera.webp"

function Home() {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('users')
    return saved ? JSON.parse(saved) : []
  })

  const [editingId, setEditingId] = useState(null)
  const [erro, setErro] = useState("")

 
  const inputNome = useRef()
  const inputIdade = useRef()
  const inputEmail = useRef()

  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users))
  }, [users])

  function deleteUser(userId) {
    const newUsers = users.filter((user) => user.id !== userId)
    setUsers(newUsers)
  }

  function createUser() {
    const newUser = {
      id: crypto.randomUUID(),
      nome: inputNome.current.value.trim(),
      idade: inputIdade.current.value,
      email: inputEmail.current.value.trim()
    }

    if (!newUser.nome) return setErro("Nome é obrigatório")
    if (!newUser.idade || newUser.idade <= 0) return setErro("Idade inválida")
    if (!newUser.email.includes('@')) return setErro("Email inválido")

    setErro("")
    setUsers([...users, newUser])
    inputNome.current.value = ""
    inputIdade.current.value = ""
    inputEmail.current.value = ""
  }

  function editUser(user) {
    setEditingId(user.id)
    inputNome.current.value = user.nome
    inputIdade.current.value = user.idade
    inputEmail.current.value = user.email
  }

  function updateUser() {
    setUsers(users.map(user =>
      user.id === editingId
        ? { ...user,
            nome: inputNome.current.value,
            idade: inputIdade.current.value,
            email: inputEmail.current.value
          }
        : user
    ))
    setEditingId(null)
    inputNome.current.value = ""
    inputIdade.current.value = ""
    inputEmail.current.value = ""
  }

  return (
    <div className="Container">
      <form>
        <h1>Cadastro de usuarios</h1>
        <input placeholder='Nome' name='nome' type="text" ref={inputNome} />
        <input placeholder='Idade' name='idade' type="number" ref={inputIdade} />
        <input placeholder='Email' name='email' type="email" ref={inputEmail} />
        <button type='button' onClick={editingId ? updateUser : createUser}>{editingId ? 'Salvar' : 'Cadastrar'}</button>
        {erro && <p style={{color: 'red'}}>{erro}</p>}
      </form>

      {users.map((user) => (
        <div key={user.id} className='card'>
          <div>
            <p>nome: <span>{user.nome}</span></p>
            <p>idade: <span>{user.idade}</span></p>
            <p>email: <span>{user.email}</span></p>
          </div>
          <div>
            <button onClick={() => editUser(user)}>Editar</button>
            <button onClick={() => deleteUser(user.id)} className='delete'>
              <img src={Trash} alt="Deletar" />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Home