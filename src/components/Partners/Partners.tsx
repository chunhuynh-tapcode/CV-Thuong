export default function Partners() {
  const partners = [
    "/partners/google.png",
    "/partners/microsoft.png",
    "/partners/meta.png",
    "/partners/amazon.png",
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-10">Partners</h2>

        <div className="marquee">
          <div className="marquee-track gap-12">
            {[...partners, ...partners].map((logo, index) => (
              <div
                key={index}
                className="flex items-center justify-center min-w-40"
              >
                <img
                  src={logo}
                  alt="partner"
                  className="h-12 object-contain grayscale hover:grayscale-0 transition"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}