
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    age: "",
    email: "",
    password: "",
    dob: "",
  });

  const handlechange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlesubmit = (e) => {
    e.preventDefault();

    alert(
      `My datas in Registration form: 
      Name: ${form.name},
      Age: ${form.age},
      Email: ${form.email},
      Password: ${form.password},
      DoB: ${form.dob}`
    );


    setForm({ name: "", age: "", email: "", password: "", dob: "" });

    navigate("/login");
  };

  return (
    <>
      <div className="bg-gray-100 flex justify-center items-center min-h-screen">
        <form
          className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md space-y-5"
          onSubmit={handlesubmit}
        >
          <h1 className="text-2xl font-bold text-center text-blue-600">
            Registration Form
          </h1>

          <div>
            <label htmlFor="name" className="block font-medium mb-1">
              Name
            </label>
            <input
              type="text"
              id="name"
              onChange={handlechange}
              value={form.name}
              name="name"
              placeholder="Enter your name"
              required
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          <div>
            <label htmlFor="age" className="block font-medium mb-1">
              Age
            </label>
            <input
              type="number"
              id="age"
              onChange={handlechange}
              value={form.age}
              name="age"
              required
              placeholder="Enter your age"
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          <div>
            <label htmlFor="email" className="block font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              onChange={handlechange}
              value={form.email}
              name="email"
              placeholder="Enter your email"
              required
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          <div>
            <label htmlFor="password" className="block font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              id="password"
              onChange={handlechange}
              value={form.password}
              name="password"
              placeholder="Enter your password"
              required
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          <div>
            <label htmlFor="dob" className="block font-medium mb-1">
              Date of Birth
            </label>
            <input
              type="date"
              id="dob"
              onChange={handlechange}
              value={form.dob}
              name="dob"
              required
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Submit
          </button>
        </form>
      </div>
    </>
  );
};

export default Login;
