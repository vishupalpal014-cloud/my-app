import "./globals.css"
import Navbar from "./components/Navbar"
import Sidebar from "./components/Sidebar"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        <div className="min-h-screen flex">
          {/* Sidebar */}
          <aside className="w-64 bg-black text-white">
            <Sidebar />
          </aside>

          {/* Main Content */}
          <div className="flex-1 flex flex-col">
            <Navbar />
            <main className="p-6 bg-black text-white flex-100 min-h-screen">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  )
}