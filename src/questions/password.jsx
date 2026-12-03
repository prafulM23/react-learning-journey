import { useState } from "react"

const PasswordCheck = () => {
    const [password, setPassword] = useState("")
    const [result, setResult] = useState("")

    const handleCheckPassword = () => {
        if (password.length < 8) {
            return setResult("At least 8 characters !")
        }
        if (!(/[A-Z]/).test(password)) {
            return setResult("At least one Uppercase letter !")
        }
        if (!(/[a-z]/).test(password)) {
            return setResult("At least one Lowercase letter !")
        }
        if (!(/[0-9]/).test(password)) {
            return setResult("At least one Number !")
        }
        if (!(/[!@#$%^&*]/).test(password)) {
            return setResult("At least one Special characters !")
        }

        setResult("Strong password")
    }
    return (
        <>
            <h2>Password check Program</h2>
            <input required type="text" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <p>Passowrd : {result}</p>
            <button onClick={handleCheckPassword}>Check</button>
        </>
    )
}

export default PasswordCheck