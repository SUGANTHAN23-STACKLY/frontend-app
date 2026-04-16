import { useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { AppContext } from "../context/AppContext";
import Button from "../components/Button";

function Login() {
  const navigate = useNavigate();

  const { setUser } = useContext(AppContext);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const onSubmit = (data) => {
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (
      savedUser &&
      data.email === savedUser.email &&
      data.password === savedUser.password
    ) {
      localStorage.setItem("token", "demoToken");
      setUser(savedUser);
      navigate("/home");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

      <div className="bg-white shadow-xl rounded-2xl p-6 sm:p-8 w-full max-w-md">

        <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
          Login
        </h1>

        <form onSubmit={handleSubmit(onSubmit)}>

          <input
            placeholder="Email"
            className="border p-3 w-full rounded-xl mb-1"
            {...register("email", {
              required: "Email required"
            })}
          />
          <p className="text-red-500 text-sm mb-3">
            {errors.email?.message}
          </p>

          <input
            type="password"
            placeholder="Password"
            className="border p-3 w-full rounded-xl mb-1"
            {...register("password", {
              required: "Password required"
            })}
          />
          <p className="text-red-500 text-sm mb-4">
            {errors.password?.message}
          </p>

          <Button text="Login" />

        </form>

        <p className="text-center mt-4 text-sm sm:text-base">
          New User?{" "}
          <Link
            to="/signup"
            className="text-blue-600"
          >
            Signup
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;