import { useState } from "react";
import { Text } from "../components/Text";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [serverError, setServerError] = useState("");

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};
    if (!email.trim()) newErrors.email = "Email обязателен";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      newErrors.email = "Некорректный email";
    if (!password) newErrors.password = "Пароль обязателен";
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setServerError(data.error || "Ошибка входа");
      } else {
        navigate("/");
      }
    } catch (err) {
      console.error("Ошибка запроса:", err);
      setServerError("Сервер недоступен. Проверьте, запущен ли сервер на порту 5000");
    }
  };

  const inputClass =
    "border-2 border-gray-300 rounded px-3 py-2 w-full italic focus:outline-none focus:ring-0";

  return (
    <div className="h-180 max-w-md mx-auto p-4">
      <Text
        size="title"
        color="primary"
        text="Вход"
        className="font-bold block text-center mt-10"
      />
      <form className="text-center mt-8 space-y-4" onSubmit={handleSubmit}>
        <div>
          <input
            type="email"
            placeholder="Адрес почты"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors({ ...errors, email: undefined });
            }}
            className={inputClass}
          />
          {errors.email && (
            <p className="text-red-500 text-sm text-left">{errors.email}</p>
          )}
        </div>
        <div>
          <input
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setErrors({ ...errors, password: undefined });
            }}
            className={inputClass}
          />
          {errors.password && (
            <p className="text-red-500 text-sm text-left">{errors.password}</p>
          )}
        </div>
        {serverError && <p className="text-red-500 text-sm">{serverError}</p>}

        <button
          type="submit"
          className="bg-gray-300 hover:bg-gray-400 text-black font-arial transition-colors duration-200 rounded-[14px] px-4 py-2 cursor-pointer"
        >
          Войти
        </button>
      </form>
    </div>
  );
}

export default Login;