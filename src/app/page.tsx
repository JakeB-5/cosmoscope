import { Header } from "@/components/Header";
import { ApodCard } from "@/components/ApodCard";
import { AsteroidTracker } from "@/components/AsteroidTracker";
import { ISSTracker } from "@/components/ISSTracker";
import { SpaceWeather } from "@/components/SpaceWeather";
import { MarsGallery } from "@/components/MarsGallery";

export default function Home() {
  return (
    <div className="relative z-10 flex flex-1 flex-col">
      <Header />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        {/* Bento grid layout */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Row 1: APOD (2 cols) + ISS (1 col) */}
          <ApodCard />
          <ISSTracker />

          {/* Row 2: Space Weather (1 col) */}
          <SpaceWeather />

          {/* Row 3: Asteroid Tracker (2 cols spanning) */}
          <AsteroidTracker />

          {/* Row 4: Mars Gallery (full width) */}
          <MarsGallery />
        </div>

        {/* Footer */}
        <footer className="mt-8 border-t border-white/10 py-6 text-center">
          <p className="text-xs text-white/30">
            Powered by{" "}
            <a
              href="https://api.nasa.gov"
              className="text-white/50 hover:text-white/70 underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              NASA Open APIs
            </a>
            {" "}•{" "}
            <a
              href="http://open-notify.org"
              className="text-white/50 hover:text-white/70 underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Notify
            </a>
            {" "}• Built with Next.js & Tailwind CSS
          </p>
        </footer>
      </main>
    </div>
  );
}
