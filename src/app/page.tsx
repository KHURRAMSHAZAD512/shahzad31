export default function HomePage() {
  return (
    <section className="bg-white rounded-2xl shadow-lg p-10 text-center border border-green-200">
      <h1 className="text-4xl mb-4 text-green-600">Welcome to My Portfolio</h1>
      <p className="text-gray-600 mb-6">
        A simple, modern portfolio made with Next.js 15 & Tailwind CSS.
      </p>
      <img
        src="khurram.jpg"
        alt="Portfolio Preview"
        className="mx-auto rounded-lg shadow-md border-4 border-purple-300"width={150} height={150}
      />
    </section>
  );
}
