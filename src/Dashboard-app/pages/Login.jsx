import { useForm } from "react-hook-form";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

function Login() {

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const navigate = useNavigate();
  const { login } = useAuth();

  const onSubmit = async (data) => {

    try {

      setLoading(true);

      const response = await api.post("/auth/login", {
        username: data.username,
        password: data.password
      });

      const token = response.data.accessToken;

      login(token);

      navigate("/dashboard");

    } catch (error) {

      setApiError("Invalid Credentials");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div>

      <h1>Login</h1>

      <form onSubmit={handleSubmit(onSubmit)}>

        <input
          placeholder="Username"
          {...register("username", {
            required: "Username Required"
          })}
        />

        <p>{errors.username?.message}</p>

        <input
          type="password"
          placeholder="Password"
          {...register("password", {
            required: "Password Required",
            minLength: {
              value: 4,
              message: "Minimum 4 Characters"
            }
          })}
        />

        <p>{errors.password?.message}</p>

        <button type="submit">

          {loading ? "Loading..." : "Login"}

        </button>

      </form>

      <p>{apiError}</p>

    </div>
  );
}

export default Login;