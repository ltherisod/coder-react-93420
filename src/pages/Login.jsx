const Login = () => {

    const { login } = useAuth()

    const handleSubmit = (e) => {
        e.preventDefault()


        login('usuario', 'contraseña')
    }

    return (
        <>
            <h1>Login</h1>

            <form action="">
                <input type="text" placeholder='Usuario' />
                <input type="password" placeholder='Contraseña' />
                <button onClick={handleSubmit}>Ingresar</button>
            </form>
        </>
    )

}