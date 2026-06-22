import users from '../data/mock.json'

const success = true

export const getUsers = () => {

    return new Promise((resolve, reject) => {

        setTimeout(() => {
            if(success) {
                // Hacemos algo y si no funciona invocamos a resolve
                resolve(users)
            } else {
                // si algo va mal invocamos a reject
                reject(new Error('Error al obtener los usuarios'))
            }
        }, 2000)

    })

}