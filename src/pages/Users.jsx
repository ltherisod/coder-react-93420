import { useUsers } from '../hooks/useUsers'

const Users = () => {
    const { users, error } = useUsers()

    if(error) return <h1>Error: {error.message}</h1>

    if(!users) return <h1>Cargando...</h1>

    return (
        <>
            <h1>Users</h1>

            <ul>
                {users.map(user => (
                    <li key={user.id}>
                        Nombre: {user.nombre}
                    </li>
                ))}
            </ul>

        </>
    )
}

export default Users