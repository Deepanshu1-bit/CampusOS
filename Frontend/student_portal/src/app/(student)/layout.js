import Navbar from "@/components/Navbar";
import Sidebar from "@/components/sidebar";
import StudentProvider from "@/Context/StudentContext";

export default function MainLayout({ children }) {
  return (
    <div className="flex min-h-screen">
      <StudentProvider>
        <Sidebar />
        <main className="flex-1">
          <Navbar />
          {children}
        </main>
      </StudentProvider>
    </div>
  );
}
