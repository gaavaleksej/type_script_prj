import { useState } from "react";
import { Text } from "../components/Text";
import { useNavigate } from "react-router-dom";

function Sign() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    password: "",
    role: "user",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.firstName.trim()) newErrors.firstName = "Имя обязательно";
    if (!form.lastName.trim()) newErrors.lastName = "Фамилия обязательна";
    if (!form.phone.trim()) newErrors.phone = "Телефон обязателен";
    if (!form.email.trim()) {
      newErrors.email = "Email обязателен";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Некорректный email";
    }
    if (!form.password) {
      newErrors.password = "Пароль обязателен";
    } else if (form.password.length < 6) {
      newErrors.password = "Минимум 6 символов";
    }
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
      const response = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) {
        setServerError(data.error || "Ошибка регистрации");
      } else {
        navigate("/comment");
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
        text="Регистрация"
        className="font-bold block text-center mt-10"
      />
      <form className="text-center mt-8 space-y-4" onSubmit={handleSubmit}>
        <div>
          <input
            name="firstName"
            placeholder="Имя"
            value={form.firstName}
            onChange={handleChange}
            className={inputClass}
          />
          {errors.firstName && (
            <p className="text-red-500 text-sm text-left">{errors.firstName}</p>
          )}
        </div>
        <div>
          <input
            name="lastName"
            placeholder="Фамилия"
            value={form.lastName}
            onChange={handleChange}
            className={inputClass}
          />
          {errors.lastName && (
            <p className="text-red-500 text-sm text-left">{errors.lastName}</p>
          )}
        </div>
        <div>
          <input
            name="phone"
            placeholder="Телефон"
            value={form.phone}
            onChange={handleChange}
            className={inputClass}
          />
          {errors.phone && (
            <p className="text-red-500 text-sm text-left">{errors.phone}</p>
          )}
        </div>
        <div>
          <input
            name="email"
            type="email"
            placeholder="Адрес эл. почты"
            value={form.email}
            onChange={handleChange}
            className={inputClass}
          />
          {errors.email && (
            <p className="text-red-500 text-sm text-left">{errors.email}</p>
          )}
        </div>
        <div>
          <input
            name="password"
            type="password"
            placeholder="Пароль"
            value={form.password}
            onChange={handleChange}
            className={inputClass}
          />
          {errors.password && (
            <p className="text-red-500 text-sm text-left">{errors.password}</p>
          )}
        </div>
        <div>
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="border-2 border-gray-300 rounded px-3 py-2 w-full italic focus:outline-none focus:ring-0"
          >
            <option value="user">Пользователь</option>
            <option value="admin">Админ</option>
          </select>
        </div>
        {serverError && <p className="text-red-500 text-sm">{serverError}</p>}

        <button
          type="submit"
          className="bg-gray-300 hover:bg-gray-400 text-black font-arial transition-colors duration-200 rounded-[14px] px-4 py-2 cursor-pointer"
        >
          Зарегистрироваться
        </button>
      </form>
    </div>
  );
}

export default Sign;