function Register() {
    return (
        <div className="card">

            <h2>Create Account</h2>

            <p>Register to get started</p>

            <input
                type="text"
                placeholder="Enter your full name"
            />

            <br /><br />

            <input
                type="email"
                placeholder="Enter your email"
            />

            <br /><br />

            <input
                type="text"
                placeholder="Enter your phone number"
            />

            <br /><br />

            <input
                type="password"
                placeholder="Create a password"
            />

            <br /><br />

            <input
                type="password"
                placeholder="Confirm your password"
            />

            <br /><br />

            <button>Register</button>

            <p>
                Already have an account? Login
            </p>

        </div>
    );
}

export default Register;