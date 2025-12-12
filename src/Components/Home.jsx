import { useNavigate } from "react-router-dom";


const Home = () => {
    const navigate = useNavigate()
    const changefile = (e) => {
        e.preventDefault()
        navigate("/home")
    }
  return (
    <>
   
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center text-center px-6">
      <div className="w-full max-w-4xl rounded-2xl overflow-hidden shadow-lg mb-8">
        <img
          src="./imagee.jpg"
          alt="Beautiful Beach Banner"
          className="w-full h-80 object-cover"
        />
      </div>
      <div className="max-w-2xl">
        <h1 className="text-4xl font-bold mb-4 text-gray-800">Welcome to Our Home Page</h1>
        <p className="text-gray-600 text-lg leading-relaxed">
          Experience the power of Tailwind CSS — a modern utility-first framework that helps you create beautiful, responsive designs with ease. This simple homepage features a clean banner image and engaging content to get you started.
        </p>
        <p className="mt-4 text-gray-500">
          Build fast, responsive, and elegant interfaces effortlessly with Tailwind. Customize everything — colors, spacing, typography — to make your design stand out.
        </p>
      </div>
    </div>
     </>
  );
};

export default Home;