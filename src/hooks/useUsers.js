import { useEffect, useState } from "react"
import { getUsers } from "../services/users"

 export const useUsers = () => {

    const [users, setUsers] = useState()
    const [error, setError] = useState()

    useEffect(() => {
        getUsers()
            .then(users => {
                setUsers(users)
            })
            .catch(error => setError(error))
    }, [])

    return { users, error }

}