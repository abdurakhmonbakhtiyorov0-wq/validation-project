import { useState } from "react";
import "./App.css";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";

function App() {
  const [result, setResult] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();
  const onSubmit = (data) => {
    if (data.Password === data.PasswordCheck) {
      setResult(data);
    }
  };
  const passwordMatch = watch("Password");
  const notifyRemove = () => {
    toast.error("a password is not match", {
      icon: () => (
        <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
          <svg
            className="w-4 h-4 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
      ),
    });
  };
  const handleClear = () => {
    reset();
    setResult(null);
  };
  return (
    <div className="flex justify-center items-center h-screen">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="shadow-2xl w-115 rounded-3xl px-5! py-4! flex flex-col gap-y-2"
      >
        <h1 className="font-bold text-2xl">Ro'yxatdan o'tish</h1>
        <div>
          <label className="text-gray-500 text-[14px] " htmlFor="">
            ism familya
          </label>
          <input
            {...register("firstName", {
              required: true,
              pattern: /^[A-Za-z]+$/,
            })}
            className={`outline-none w-full mt-1! border border-gray-100 rounded-lg px-3! py-2! text-gray-500 h-8 ${errors.firstName && "border-red-500"}`}
            type="text"
            placeholder="Aziza Karimova"
          />
          {errors.firstName?.type === "required" && (
            <p className="absolute -mt-1! text-red-500 ">
              Please enter your name
            </p>
          )}
          {errors.firstName?.type === "pattern" && (
            <p className="absolute -mt-1! text-red-500 ">
              Please use only small and big characters
            </p>
          )}
        </div>
        <div className="mt-2!">
          <label className="text-gray-500 text-[14px] " htmlFor="">
            Email
          </label>
          <input
            {...register("Email", {
              required: true,
              pattern: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/,
            })}
            className={`outline-none w-full mt-1! border border-gray-100 rounded-lg px-3! py-2! text-gray-500 h-8 ${errors.Email && "border-red-500"}`}
            placeholder="user@mail.com"
          />
          {errors.Email?.type === "required" && (
            <p className="absolute -mt-1! text-red-500 ">
              Please enter you email
            </p>
          )}
          {errors.Email?.type === "pattern" && (
            <p className="absolute -mt-1! text-red-500 ">
              Please enter your email correctly
            </p>
          )}
        </div>{" "}
        <div className="mt-2!">
          <label className="text-gray-500 text-[14px] " htmlFor="">
            Yosh (18 +)
          </label>
          <input
            {...register("Age", { required: true, min: 18, max: 80 })}
            className={`outline-none w-full mt-1! border border-gray-100 rounded-lg px-3! py-2! text-gray-500 h-8 ${errors.Age && "border-red-500"}`}
            type="number"
            placeholder="18"
          />
          {errors.Age?.type === "min" && (
            <p className="absolute -mt-1! text-red-500">you still litle</p>
          )}
          {errors.Age?.type === "required" && (
            <p className="absolute -mt-1! text-red-500">
              Please enter your Age
            </p>
          )}
          {errors.Age?.type === "max" && (
            <p className="absolute -mt-1! text-red-500">you very old</p>
          )}
        </div>{" "}
        <div className="mt-2!">
          <label className="text-gray-500 text-[14px] " htmlFor="">
            Parol
          </label>
          <input
            {...register("Password", {
              required: true,
              maxLength: 20,
              minLength: 8,
            })}
            className={`outline-none w-full mt-1! border border-gray-100 rounded-lg px-3! py-2! text-gray-500 h-8 ${errors.Password && "border-red-500"}`}
            type="password"
            placeholder=""
          />
          {errors.Password?.type === "required" && (
            <p className="absolute -mt-1! text-red-500">
              Please enter your password
            </p>
          )}
        </div>{" "}
        <div className="mt-2!">
          <label className="text-gray-500 text-[14px]" htmlFor="">
            Parol tasqiqlash
          </label>
          <input
            {...register("PasswordCheck", {
              required: true,
              maxLength: 20,
              minLength: 8,
              pattern: /^[0-9]+$/,
              validate: (value) => value === passwordMatch,
            })}
            className={`outline-none w-full mt-1! border border-gray-100 rounded-lg px-3! py-2! text-gray-500 h-8 ${errors.PasswordCheck && "border-red-500"}`}
            type="password"
            placeholder=""
          />
          {errors.PasswordCheck?.type === "required" && (
            <p className="absolute -mt-1! text-red-500 text-sm">
              Please enter your password
            </p>
          )}
          {errors.PasswordCheck?.type === "pattern" && (
            <p className="absolute -mt-1! text-red-500">
              Please use only number from 1-9
            </p>
          )}
          {errors.PasswordCheck?.type === "minLength" && (
            <p className="absolute -mt-1! text-red-500">
              Please enter at least 8 characters
            </p>
          )}
          {errors.PasswordCheck?.type === "validate" && (
            <p className="absolute -mt-1! text-red-500">
              Please enter the same password
            </p>
          )}
        </div>
        <div className="flex gap-2 mb-2! mt-4!">
          <button
            type="submit"
            className="bg-black text-white font-bold text-[14px] px-6! py-2.5! rounded-xl"
          >
            Ro'yxatdan o'tish
          </button>
          <ToastContainer />
          <button
            onClick={handleClear}
            type="button"
            className="bg-gray-600 text-white font-bold text-[14px] px-5! py-2.5! rounded-xl"
          >
            Tozalash
          </button>
        </div>
        <footer className="border border-gray-100 bg-gray-50 w-full h-37 rounded-xl py-3! px-5!">
          <p className="font-bold">Natija</p>
          <ul>
            <li className="font-bold">Ism familya: {result?.firstName}</li>
            <li className="font-bold">Email: {result?.Email}</li>
            <li className="font-bold">Yosh: {result?.Age}</li>
            <li className="font-bold">
              Parol mosligi:{" "}
              {result?.Password === result?.PasswordCheck ? "mos" : "mos emas"}
            </li>
          </ul>
        </footer>
      </form>
    </div>
  );
}

export default App;
