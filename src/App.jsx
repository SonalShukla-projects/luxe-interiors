export default function InteriorDesignWebsite() {
  const projects = [
    {
      title: "Modern Luxury Living",
      desc: "Elegant interiors crafted with premium textures, warm lighting, and timeless aesthetics.",
      img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Minimal Scandinavian",
      desc: "A clean and functional design language focused on comfort and simplicity.",
      img: "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Luxury Workspace",
      desc: "Sophisticated office interiors designed for creativity, focus, and productivity.",
      img: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  const services = [
    "Residential Interior Design",
    "Commercial Spaces",
    "3D Visualization & Planning",
    "Furniture & Decor Styling",
    "Luxury Renovation Projects",
    "Lighting & Space Optimization",
  ];

  return (
    <div className="min-h-screen bg-[#093C5D] text-[#E8FFFF] overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center text-center px-6">
        <img
          src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600&auto=format&fit=crop"
          alt="Interior"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-[#093C5D]/40 via-[#3B7597]/70 to-[#093C5D]"></div>

        <div className="relative z-10 max-w-5xl">
          <p className="uppercase tracking-[8px] text-[#B8F5F7] mb-4 text-sm">
            Luxury Interior Studio
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Designing Spaces <br />
            That Inspire Life
          </h1>

          <p className="text-[#B8F5F7] text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Premium interior design solutions crafted with creativity,
            elegance, and modern aesthetics for homes, offices, and luxury
            spaces.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <button className="px-8 py-4 rounded-full bg-[#5DF8D8] text-[#093C5D] font-semibold hover:scale-105 transition duration-300 shadow-2xl">
              Explore Projects
            </button>

            <button className="px-8 py-4 rounded-full border border-[#5DF8D8] hover:bg-[#5DF8D8] hover:text-[#093C5D] transition duration-300">
              Book Consultation
            </button>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-24 px-6 md:px-16 bg-[#0d4a73]">
        <div className="grid md:grid-cols-2 gap-14 items-center max-w-7xl mx-auto">
          <div>
            <img
              src="https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1200&auto=format&fit=crop"
              alt="Interior"
              className="rounded-3xl shadow-2xl h-[500px] w-full object-cover"
            />
          </div>

          <div>
            <p className="uppercase tracking-[6px] text-[#6FD1D7] mb-4 text-sm">
              About Us
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Turning Empty Spaces Into Beautiful Experiences
            </h2>

            <p className="text-[#B8F5F7] text-lg leading-relaxed mb-8">
              We create luxurious and functional interiors tailored to your
              lifestyle. Our design philosophy blends elegance, comfort, and
              innovation to transform every project into a timeless masterpiece.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-[#3B7597]/20 backdrop-blur-md p-6 rounded-2xl border border-[#3B7597]">
                <h3 className="text-4xl font-bold mb-2">250+</h3>
                <p className="text-[#6FD1D7]">Projects Completed</p>
              </div>

              <div className="bg-[#3B7597]/20 backdrop-blur-md p-6 rounded-2xl border border-[#3B7597]">
                <h3 className="text-4xl font-bold mb-2">10+</h3>
                <p className="text-[#6FD1D7]">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 px-6 md:px-16 bg-[#093C5D]">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <p className="uppercase tracking-[6px] text-[#6FD1D7] mb-4 text-sm">
            Services
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What We Offer
          </h2>

          <p className="text-[#6FD1D7] max-w-2xl mx-auto text-lg">
            High-end interior solutions designed to elevate residential and
            commercial environments.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-[#0d4a73] border border-[#3B7597] rounded-3xl p-8 hover:-translate-y-2 hover:border-[#5DF8D8] hover:shadow-2xl transition duration-300 shadow-xl"
            >
              <div className="text-5xl mb-6">✨</div>
              <h3 className="text-2xl font-semibold mb-4">{service}</h3>
              <p className="text-[#6FD1D7] leading-relaxed">
                Beautifully designed interiors tailored for modern lifestyles and
                luxury experiences.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="py-24 px-6 md:px-16 bg-[#0d4a73]">
        <div className="max-w-7xl mx-auto mb-16 text-center">
          <p className="uppercase tracking-[6px] text-[#6FD1D7] mb-4 text-sm">
            Portfolio
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured Projects
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-3xl bg-[#093C5D] border border-[#3B7597] shadow-2xl"
            >
              <div className="overflow-hidden h-[350px]">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                <p className="text-[#6FD1D7] leading-relaxed">
                  {project.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="py-24 px-6 md:px-16 bg-[#093C5D] text-center">
        <div className="max-w-4xl mx-auto">
          <p className="uppercase tracking-[6px] text-[#6FD1D7] mb-6 text-sm">
            Client Review
          </p>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-10">
            “Absolutely stunning work. Our home feels luxurious, modern, and perfectly personalized.”
          </h2>

          <div className="flex items-center justify-center gap-4">
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="Client"
              className="w-16 h-16 rounded-full object-cover"
            />

            <div className="text-left">
              <p className="font-semibold">Sophia Williams</p>
              <p className="text-[#6FD1D7] text-sm">Luxury Villa Owner</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="py-24 px-6 md:px-16 bg-gradient-to-r from-[#3B7597] to-[#093C5D] text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
            Ready To Transform Your Space?
          </h2>

          <p className="text-[#B8F5F7] text-lg mb-10 max-w-2xl mx-auto">
            Let’s create a beautiful and functional interior that reflects your
            personality and lifestyle.
          </p>

          <button className="px-10 py-5 rounded-full bg-[#5DF8D8] text-[#093C5D] font-semibold hover:scale-105 transition duration-300 shadow-2xl text-lg">
            Start Your Project
          </button>
        </div>
      </section>

      {/* CHATBOT + FLOATING BUTTONS */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">
        <a
          href="https://wa.me/919999999999"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full bg-[#5DF8D8] text-[#093C5D] flex items-center justify-center shadow-2xl hover:scale-110 transition duration-300"
        >
          <span className="text-2xl">💬</span>
        </a>

        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full bg-[#3B7597] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition duration-300"
        >
          <span className="text-2xl font-bold">f</span>
        </a>

        <a
          href="mailto:luxeinteriors@gmail.com"
          className="w-14 h-14 rounded-full bg-[#6FD1D7] text-[#093C5D] flex items-center justify-center shadow-2xl hover:scale-110 transition duration-300"
        >
          <span className="text-2xl">✉️</span>
        </a>
      </div>

      {/* AI CHATBOT SECTION */}
      <section className="py-24 px-6 md:px-16 bg-[#0d4a73]">
        <div className="max-w-5xl mx-auto bg-[#093C5D] border border-[#3B7597] rounded-[40px] p-10 shadow-2xl">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-full bg-[#5DF8D8] text-[#093C5D] flex items-center justify-center">
              <span className="text-3xl">🤖</span>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold">
                AI Design Assistant
              </h2>
              <p className="text-[#6FD1D7] mt-2">
                Ask about pricing, consultation, interior styles, or project ideas.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <div className="bg-[#3B7597]/20 border border-[#3B7597] rounded-3xl p-5 w-fit max-w-[80%]">
              <p>Hello 👋 Welcome to Luxe Interiors. How can we help you today?</p>
            </div>

            <div className="bg-[#5DF8D8] text-[#093C5D] rounded-3xl p-5 ml-auto w-fit max-w-[80%]">
              <p>I want a modern luxury living room design for my apartment.</p>
            </div>

            <div className="bg-[#3B7597]/20 border border-[#3B7597] rounded-3xl p-5 w-fit max-w-[80%]">
              <p>
                Great choice ✨ We can create a premium modern living room with elegant lighting, marble textures, and minimalist furniture.
              </p>
            </div>
          </div>

          <div className="mt-8 flex gap-4">
            <input
              type="text"
              placeholder="Ask your question..."
              className="flex-1 bg-[#0d4a73] border border-[#3B7597] rounded-full px-6 py-4 outline-none focus:border-[#5DF8D8]"
            />

            <button className="px-8 py-4 rounded-full bg-[#5DF8D8] text-[#093C5D] font-semibold hover:scale-105 transition duration-300">
              Send
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#3B7597] py-10 px-6 text-center bg-[#093C5D] text-[#6FD1D7]">
        <h3 className="text-2xl font-bold text-[#E8FFFF] mb-3">
          LUXE INTERIORS
        </h3>

        <p className="mb-4">
          Premium Interior Design Studio • Modern • Luxury • Elegant
        </p>

        <p className="text-sm text-gray-500">
          © 2026 Luxe Interiors. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
