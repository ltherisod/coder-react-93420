const useAuth = () => {

    const [user, setUser] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Aquí podríamos verificar si el usuario ya tiene un token válido en localStorage
        const token = localStorage.getItem('token');
        if (token) {
            // Aquí podríamos decodificar el token y establecer el usuario
        }
    }, []);

    const login = (username, password) => {

    }

    const register = (username, password, phone, address) => {
        // Imp
    }

    const recoveryPassword = (email) => {

    }

    const loginWithGoogle = () => {

    }

    const loginWithToken = (token) => {

    }

    const logout = () => {

    }

    return { user, error, login, register, recoveryPassword, loginWithGoogle, loginWithToken, logout }


}