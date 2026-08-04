import {
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Droplets,
  Eye,
  Gauge,
  LoaderCircle,
  MapPin,
  Search,
  SunMedium,
  Thermometer,
  Wind,
} from "lucide-react";
import axios from "axios";
import { useEffect, useRef, useState } from "react";

const API_KEY = "564a40a75dd349e2b5270720262505";

const getWeatherTheme = (conditionText = "", tempC = 0) => {
  const text = conditionText.toLowerCase();
  const isCold = tempC < 16;

  if (text.includes("rain") || text.includes("drizzle") || text.includes("storm")) {
    return {
      bg: "from-slate-700 via-slate-800 to-slate-950",
      accent: "text-cyan-100",
      badge: "bg-cyan-400/20 text-cyan-100",
      icon: CloudRain,
    };
  }

  if (text.includes("snow")) {
    return {
      bg: "from-sky-700 via-indigo-800 to-slate-950",
      accent: "text-sky-100",
      badge: "bg-sky-400/20 text-sky-100",
      icon: CloudSnow,
    };
  }

  if (text.includes("cloud") || text.includes("overcast") || text.includes("mist") || text.includes("fog")) {
    return {
      bg: isCold
        ? "from-slate-500 via-slate-700 to-slate-900"
        : "from-slate-600 via-slate-700 to-slate-900",
      accent: "text-slate-100",
      badge: "bg-slate-400/20 text-slate-100",
      icon: CloudSun,
    };
  }

  if (text.includes("clear") || text.includes("sun")) {
    return {
      bg: isCold
        ? "from-sky-600 via-slate-700 to-slate-900"
        : "from-amber-500 via-orange-600 to-rose-700",
      accent: isCold ? "text-sky-100" : "text-amber-100",
      badge: isCold ? "bg-sky-400/20 text-sky-100" : "bg-amber-400/20 text-amber-100",
      icon: isCold ? CloudSun : SunMedium,
    };
  }

  return {
    bg: isCold
      ? "from-sky-600 via-slate-700 to-slate-900"
      : "from-violet-600 via-slate-700 to-slate-950",
    accent: "text-violet-100",
    badge: "bg-violet-400/20 text-violet-100",
    icon: CloudLightning,
  };
};

function App() {
  const [city, setCity] = useState("new york");
  const [weatherData, setWeatherData] = useState(null);
  const [input, setInput] = useState(city);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const isFetched = useRef(false);

  useEffect(() => {
    if (isFetched.current) return;

    const getData = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(
          `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`,
        );
        setWeatherData(response.data);
        setErrorMessage(null);
      } catch (error) {
        setErrorMessage("Kota tidak ditemukan. Coba cari kota lain.");
        console.error(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    isFetched.current = true;
    getData();
  }, [city]);

  const handleSearch = (event) => {
    event.preventDefault();

    if (!input.trim()) return;

    isFetched.current = false;
    setCity(input.trim());
  };

  if (!weatherData) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.25),_transparent_40%),linear-gradient(135deg,_#07111f,_#111827)] px-4 text-slate-50">
        <div className="flex flex-col items-center gap-4 rounded-[28px] border border-white/15 bg-white/10 px-8 py-10 text-center shadow-2xl backdrop-blur-xl">
          <LoaderCircle className="h-10 w-10 animate-spin text-cyan-200" />
          <div>
            <p className="text-xl font-semibold">Mengambil data cuaca...</p>
            <p className="mt-2 text-sm text-slate-300">Silakan tunggu sebentar.</p>
          </div>
        </div>
      </main>
    );
  }

  const current = weatherData.current;
  const location = weatherData.location;
  const theme = getWeatherTheme(current.condition.text, current.temp_c);
  const Icon = theme.icon;
  const localTime = new Date(location.localtime.replace(" ", "T")).toLocaleString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.25),_transparent_40%),linear-gradient(135deg,_#07111f,_#111827)] px-4 py-6 text-slate-50 sm:px-6 lg:px-8">
      <div className={`mx-auto flex min-h-[calc(100vh-3rem)] max-w-6xl flex-col overflow-hidden rounded-[32px] border border-white/15 bg-gradient-to-br ${theme.bg} p-6 shadow-[0_25px_80px_rgba(2,8,23,0.45)] backdrop-blur-xl md:p-8`}>
        <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-200/80">Weather Forecast</p>
            <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">
              Prediksi cuaca yang terasa lebih hidup
            </h1>
          </div>

          <form
            onSubmit={handleSearch}
            className="flex w-full max-w-md items-center gap-3 rounded-full border border-white/20 bg-white/10 px-3 py-3 shadow-lg shadow-black/10 backdrop-blur"
          >
            <Search className="h-5 w-5 text-slate-200" />
            <input
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-300"
              placeholder="Cari nama kota..."
              value={input}
              onChange={(event) => setInput(event.target.value)}
            />
            <button
              type="submit"
              className="rounded-full bg-white/20 px-4 py-2 text-sm font-medium transition hover:bg-white/30"
            >
              Cari
            </button>
          </form>
        </header>

        {errorMessage && (
          <p className="mt-4 rounded-full border border-rose-300/30 bg-rose-500/15 px-4 py-2 text-sm text-rose-100">
            {errorMessage}
          </p>
        )}

        <section className="mt-8 grid flex-1 gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="rounded-[28px] border border-white/15 bg-white/10 p-6 shadow-xl shadow-black/10 backdrop-blur">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-slate-200/80">
                  <MapPin className="h-4 w-4" />
                  <span>
                    {location.name}, {location.country}
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-200">{localTime}</p>
              </div>

              <span className={`rounded-full px-3 py-1 text-sm font-medium ${theme.badge}`}>
                {current.condition.text}
              </span>
            </div>

            <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="flex items-center gap-5">
                <div className={`rounded-[24px] border border-white/20 bg-white/15 p-4 ${theme.accent}`}>
                  <Icon className="h-16 w-16" />
                </div>
                <div>
                  <p className="text-6xl font-semibold sm:text-7xl">
                    {Math.round(current.temp_c)}
                    <span className="ml-1 text-3xl text-slate-200">°C</span>
                  </p>
                  <p className="mt-2 text-lg text-slate-200">
                    Terasa seperti {Math.round(current.feelslike_c)}°C
                  </p>
                </div>
              </div>

              <div className="rounded-[24px] border border-white/15 bg-slate-950/20 px-5 py-4">
                <div className="flex items-center gap-2 text-slate-200">
                  <Droplets className="h-4 w-4" />
                  <span className="text-sm">Kelembapan</span>
                </div>
                <p className="mt-2 text-3xl font-semibold">{current.humidity}%</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="rounded-[28px] border border-white/15 bg-slate-950/20 p-5 shadow-lg shadow-black/10 backdrop-blur">
              <div className="flex items-center justify-between">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-200/80">Detail cuaca</p>
                <span className="rounded-full bg-cyan-400/20 px-3 py-1 text-xs font-medium text-cyan-100">
                  Live
                </span>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/10 p-3">
                  <div className="flex items-center gap-2 text-slate-200">
                    <Wind className="h-4 w-4" />
                    <span className="text-sm">Angin</span>
                  </div>
                  <p className="mt-2 text-xl font-semibold">{current.wind_kph} km/j</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-3">
                  <div className="flex items-center gap-2 text-slate-200">
                    <Gauge className="h-4 w-4" />
                    <span className="text-sm">Tekanan</span>
                  </div>
                  <p className="mt-2 text-xl font-semibold">{current.pressure_mb} mb</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-3">
                  <div className="flex items-center gap-2 text-slate-200">
                    <Eye className="h-4 w-4" />
                    <span className="text-sm">Visibilitas</span>
                  </div>
                  <p className="mt-2 text-xl font-semibold">{current.vis_km} km</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-3">
                  <div className="flex items-center gap-2 text-slate-200">
                    <Thermometer className="h-4 w-4" />
                    <span className="text-sm">Suhu</span>
                  </div>
                  <p className="mt-2 text-xl font-semibold">{Math.round(current.temp_c)}°C</p>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] border border-white/15 bg-white/10 p-5 shadow-lg shadow-black/10 backdrop-blur">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-200/80">Hari ini</p>
              <p className="mt-3 text-2xl font-semibold">{current.condition.text}</p>
              <p className="mt-2 text-sm leading-6 text-slate-200">
                Kecepatan angin {current.wind_kph} km/jam • Tekanan {current.pressure_mb} mb •
                Kelembapan {current.humidity}%
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;
