export default function TrustedAgents() {
  return (
    <section className="py-24 bg-[#f5f6fb]">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* IMAGE SIDE */}
          <div className="rounded-[40px] overflow-hidden">
            <img
              src="https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg"
              alt="Trusted Agents"
              className="w-full h-[420px] object-cover"
            />
          </div>

          {/* CONTENT SIDE */}
          <div className="bg-white rounded-[40px] p-10 md:p-14">
            <h2 className="text-3xl font-bold text-gray-900">
              Trusted By Best Exclusive Agents
            </h2>

            <p className="mt-4 text-gray-600">
              Sample text. Click to select the Text Element.
            </p>

            <ul className="mt-6 space-y-3 text-gray-700">
              <li>• Find excellent deals</li>
              <li>• Friendly host & fast support</li>
              <li>• List your own property</li>
            </ul>

            <p className="mt-6 text-sm text-gray-500">
              Image from Freepik
            </p>
          </div>

        </div>

      </div>
    </section>
  )
}
