import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* TEMP ROUTES (until real pages are created) */}
        <Route path="/landing" element={<SimplePage title="Landing Page" />} />
        <Route path="/about" element={<SimplePage title="About Page" />} />
        <Route path="/team" element={<SimplePage title="Team Page" />} />
        <Route path="/gallery" element={<SimplePage title="Gallery Page" />} />
        <Route path="/contact" element={<SimplePage title="Contact Page" />} />
      </Routes>
    </BrowserRouter>
  )
}

function SimplePage({ title }) {
  return (
    <div className="min-h-screen flex items-center justify-center text-4xl font-bold">
      {title}
    </div>
  )
}
