
import { useNavigate } from "react-router-dom";

const About = () => {
    const navigate = useNavigate()
    const changefile = (e) => {
        e.preventDefault()
        navigate("/about")
    }
  return (
    <>
    <section
      id="about"
      className="from-blue-50 to-white text-gray-800 py-20 px-6 md:px-16">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
    
        <div className="md:w-1/2 flex justify-center">
          <img
            src="./image.jpg"
            alt="About Illustration"
            className="w-72 md:w-96 rounded-2xl shadow-lg hover:scale-105 transition duration-300"/>
        </div>

        <div className="md:w-1/2 space-y-6">
          <h2 className="text-4xl font-extrabold text-blue-700 mb-4">
            About <span className="text-indigo-600">Us</span>
          </h2>
          <p className="text-lg leading-relaxed text-gray-700">
            Welcome to <span className="font-semibold text-blue-700">ThiruTech</span> — where
            creativity meets innovation. We are passionate developers and designers who love
            crafting beautiful web experiences using modern technologies like{" "}
            <span className="font-medium text-indigo-600">React</span>,{" "}
            <span className="font-medium text-indigo-600">Tailwind CSS</span>, and{" "}
            <span className="font-medium text-indigo-600">Node.js</span>.
          </p>
          <p className="text-lg leading-relaxed text-gray-700">
            Our mission is to help people build fast, responsive, and visually stunning websites
            that not only look good but also perform seamlessly across all devices.
          </p>

          <button onClick={changefile} className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-indigo-600 transition duration-300 shadow-md">
            Learn More
          </button>
        </div>
      </div>
    </section>
    </>
  )}

export default About;
