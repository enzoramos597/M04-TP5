import bgImage from "./assets/Inicio_portada.webp";
import Footer from "./components/Footer";
import Header from "./components/Header";

function App() {
  return (
    <div
      className="min-h-screen flex flex-col text-neutral-100"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Overlay oscuro */}
      <div className="bg-black/70 flex flex-col min-h-screen">
     <Header/>

        {/* Contenido */}
        <main className="max-w-7xl mx-auto px-4 py-6 flex-1">
          {/* <AppRouter /> */}
        </main>

        {/* Footer fijo abajo */}
        <Footer />
      </div>
    </div>
  );
}

export default App;
