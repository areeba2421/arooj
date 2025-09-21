"use client";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="bg-gray-100 text-gray-900">
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-md z-50">
        <nav className="container mx-auto flex justify-between items-center p-4">
          {/* Logo */}
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-green-500 to-orange-500 bg-clip-text text-transparent">
            🍴 GreenBites
          </h1>
          <ul className="flex gap-6 text-gray-700 font-medium">
            <li><a href="#home" className="hover:text-green-500">Home</a></li>
            <li><a href="#about" className="hover:text-green-500">About</a></li>
            <li><a href="#menu" className="hover:text-green-500">Menu</a></li>
            <li><a href="#visitor" className="hover:text-green-500">Visitor</a></li>
            <li><a href="#contact" className="hover:text-green-500">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col justify-center items-center text-center relative bg-[url('https://source.unsplash.com/1600x900/?healthy-food,restaurant')] bg-cover bg-center"
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-6xl font-extrabold mb-4 text-white drop-shadow-lg">
            Welcome to GreenBites
          </h2>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Fresh • Organic • Delicious 🌿  
            Bringing nature’s best flavors to your table.
          </p>
          <a
            href="#menu"
            className="mt-6 inline-block bg-gradient-to-r from-green-500 to-orange-500 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform"
          >
            Explore Menu
          </a>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 text-center container mx-auto">
        <motion.h2
          className="text-4xl font-bold mb-6 text-green-600"
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          About Us
        </motion.h2>
        <p className="mb-10 text-gray-600 max-w-2xl mx-auto">
          At GreenBites, we believe in healthy eating without compromising taste.  
          Our chefs craft recipes from the freshest organic ingredients to give you the ultimate dining experience.
        </p>
        <motion.img
          src="cg.jpg"
          alt="Restaurant Interior"
          className="rounded-xl shadow-2xl mx-auto hover:scale-105 transition-transform"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 container mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12 text-orange-500">Our Menu</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Veggie Pizza", img: "https://source.unsplash.com/400x300/?vegetarian,pizza", price: "$10" },
            { title: "Avocado Salad", img: "https://source.unsplash.com/400x300/?salad", price: "$7" },
            { title: "Grilled Fish", img: "https://source.unsplash.com/400x300/?grilled,fish", price: "$15" },
            { title: "Fruit Smoothie", img: "https://source.unsplash.com/400x300/?smoothie", price: "$5" },
            { title: "Vegan Burger", img: "https://source.unsplash.com/400x300/?vegan,burger", price: "$9" },
            { title: "Dessert Bowl", img: "https://source.unsplash.com/400x300/?dessert", price: "$6" },
          ].map((food, i) => (
            <motion.div
              key={i}
              className="p-6 rounded-2xl bg-white shadow-lg hover:shadow-green-400/50 hover:scale-105 transition-transform"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
            >
              <img src={food.img} alt={food.title} className="rounded-xl mb-4 w-full h-40 object-cover" />
              <h3 className="text-2xl font-semibold text-green-600 mb-2">{food.title}</h3>
              <p className="text-orange-500 font-bold">{food.price}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Visitor Section */}
      <section id="visitor" className="py-20 bg-green-50 text-center">
        <h2 className="text-4xl font-bold mb-6 text-green-600">Happy Visitor</h2>
        <motion.div
          className="max-w-2xl mx-auto p-8 bg-white rounded-2xl shadow-lg"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="person,happy"
            alt="Visitor"
            className="w-28 h-28 rounded-full mx-auto mb-4 border-4 border-green-400 object-cover"
          />
          <p className="italic text-gray-600">
            “The food here is absolutely delicious and healthy. The ambiance makes me feel at home.  
            Definitely my favorite restaurant in town! 🌿”
          </p>
          <h3 className="mt-4 font-bold text-green-700">— Sarah, Food Blogger</h3>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-r from-green-500 to-orange-500 text-center text-white">
        <h2 className="text-4xl font-bold mb-6">Contact Us</h2>
        <p className="mb-8">Book a table or order online – we’d love to serve you!</p>
        <motion.form
          className="max-w-lg mx-auto bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg space-y-4"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-300"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-300"
          />
          <textarea
            placeholder="Your Message"
            className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-yellow-300"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-white text-green-600 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Send Message
          </button>
        </motion.form>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 text-center p-4">
        © {new Date().getFullYear()} GreenBites | Fresh & Organic 🌿
      </footer>
    </div>
  );
}
