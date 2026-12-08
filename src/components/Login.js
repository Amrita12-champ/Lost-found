function Login() {
    return (
        <div className="card">

            <h2>Welcome Back!</h2>

            <p>Login to your account</p>

            <input
                type="email"
                placeholder="Enter your email"
            />

            <br /><br />

            <input
                type="password"
                placeholder="Enter your password"
            />

            <br /><br />

            <button>Login</button>

            <p>
                Don't have an account? Register
            </p>

        </div>
    );
}

export default Login;