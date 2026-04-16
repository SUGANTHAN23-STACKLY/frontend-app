import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import Input from "../components/Input";
import Button from "../components/Button";

function Signup() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const onSubmit = (data) => {
    localStorage.setItem("user", JSON.stringify(data));
    alert("Signup Successful");
    navigate("/");
  };

  return (
    <div className="p-10 max-w-md mx-auto">
      <h1 className="text-3xl mb-5 font-bold">
        Signup
      </h1>

      <form onSubmit={handleSubmit(onSubmit)}>

        <input
          placeholder="Name"
          className="border p-2 w-full mb-1 rounded"
          {...register("name", {
            required: "Name is required"
          })}
        />
        <p className="text-red-500 text-sm mb-2">
          {errors.name?.message}
        </p>

        <input
          placeholder="Email"
          className="border p-2 w-full mb-1 rounded"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value:
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Invalid email"
            }
          })}
        />
        <p className="text-red-500 text-sm mb-2">
          {errors.email?.message}
        </p>

        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-1 rounded"
          {...register("password", {
            required: "Password required",
            minLength: {
              value: 6,
              message:
                "Minimum 6 characters"
            }
          })}
        />
        <p className="text-red-500 text-sm mb-4">
          {errors.password?.message}
        </p>

        <Button text="Signup" />

      </form>

      <p className="mt-4">
        Already have account?{" "}
        <Link
          to="/"
          className="text-blue-600"
        >
          Login
        </Link>
      </p>
    </div>
  );
}

export default Signup;