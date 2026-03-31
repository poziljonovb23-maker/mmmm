import { FaSteam, FaPlaystation, FaXbox, FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";
import { SiEpicgames } from "react-icons/si";

function App() {
  return (
    <>
      <div className="w-full h-screen relative mt-[px]">
        <img
          src="https://wstatic-prod.pubg.com/web/live/main_f31e0ca/img/1337804.webp"
          className="w-full h-screen object-cover"
          alt=""
        />
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="absolute top-[20%] left-0 w-full text-center z-10 px-2">
          <h1 className="text-xl sm:text-4xl font-bold text-blue-600 mt-40">PUBG: BATTLEGROUNDS</h1>
          <p className="text-xs sm:text-xl font-bold text-white mt-2">ПРИЗЕМЛИСЬ, СНАРЯДИСЬ, УЦЕЛЕЙ!</p>
          <p className="text-xs sm:text-xl font-bold text-white">Играйте в PUBG: BATTLEGROUNDS бесплатно</p>

          <div className="flex flex-wrap justify-center gap-2 mt-6 px-2">
            {[
              { icon: <FaSteam />, label: "Steam" },
              { icon: <SiEpicgames />, label: "Epic Games" },
              { icon: <FaPlaystation />, label: "Play Station" },
              { icon: <FaXbox />, label: "Xbox" },
            ].map((btn, i) => (
              <button
                key={i}
                className="w-[100px] sm:w-[150px] h-[36px] sm:h-[50px] bg-blue-600 hover:bg-yellow-500 active:bg-red-600 text-white font-bold text-xs flex items-center justify-center gap-1"
              >
                {btn.icon} {btn.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full bg-black text-white py-8 px-4 text-center">
        <h2 className="text-xl sm:text-3xl font-bold mb-4">PUBG haqida</h2>
        <p className="text-xs sm:text-lg max-w-3xl mx-auto">PUBG: BATTLEGROUNDS — bu omon qolish janridagi mashhur onlayn o‘yin. Siz qurollanasiz, raqiblaringiz bilan kurashasiz va faqat bitta g‘olib bo‘ladi! </p>
      </div>

      <div className="bg-gray-800 text-white py-8 px-4 text-center">
        <h2 className="text-xl sm:text-3xl font-bold mb-6">O'yinning asosiy xususiyatlari</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          <div className="bg-gray-900 p-4 rounded-lg shadow-md">
            <h3 className="text-base sm:text-lg font-bold mb-2">Realistik Grafika</h3>
            <p className="text-xs sm:text-sm">HD darajasidagi detallangan xaritalar va animatsiyalar bilan o'yinga sho‘ng‘ing.</p>
          </div>
          <div className="bg-gray-900 p-4 rounded-lg shadow-md">
            <h3 className="text-base sm:text-lg font-bold mb-2">Jangovar Strategiyalar</h3>
            <p className="text-xs sm:text-sm">Turli qurollar va uskunalar orqali o‘zingizga mos strategiyalarni tanlang.</p>
          </div>
          <div className="bg-gray-900 p-4 rounded-lg shadow-md">
            <h3 className="text-base sm:text-lg font-bold mb-2">Do‘stlar bilan o‘ynang</h3>
            <p className="text-xs sm:text-sm">Squad rejimida do‘stlaringiz bilan birga raqiblaringizga qarshi kurashing. </p>
          </div>
        </div>
      </div>

      <div className="bg-black text-white py-8 px-4 text-center">
        <h2 className="text-xl sm:text-3xl font-bold mb-6">Mashhur xaritalar</h2>
        <ol className="space-y-2 text-xs sm:text-lg">
          <li>Erangel</li>
          <li>Sanhok</li>
          <li>Miramar</li>
          <li>Vikendi</li>
        </ol>
      </div>

      <div className="bg-gray-800 text-white py-8 px-4 text-center">
        <h2 className="text-xl sm:text-3xl font-bold mb-6">O'yindagi qurollar</h2>
        <p className="text-xs sm:text-lg"> AKM, M416, Kar98k, AWM, UMP45, M24, SCAR-L, DP-28</p>
      </div>

      <div className="bg-black text-white py-8 px-4 text-center">
        <h2 className="text-xl sm:text-3xl font-bold mb-6">So'nggi yangiliklar</h2>
        <p className="text-xs sm:text-lg"> Yangi Battle Pass chiqdi! Yangi xaritalar, skinlar va qurollar qo‘shildi</p>
      </div>

      <div className="bg-gray-800 text-white py-8 px-4 text-center">
        <h2 className="text-xl sm:text-3xl font-bold mb-4">Aloqa</h2>
        <p className="text-xs sm:text-lg">Email: pziljonov@bunyod.com</p>
        <p className="text-xs sm:text-lg">Telefon: +998 97 060 84 48</p>
      </div>

      <div className="bg-black text-white py-6 px-4 text-center">
        <p className="text-[10px] sm:text-sm mb-2"> 2025 PUBG Corporation. Barcha huquqlar himoyalangan. </p>
        <div className="flex justify-center gap-4 text-base">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"> <FaFacebook /> </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"> <FaInstagram /></a>
        </div>
      </div>
    
    </>
  );
}

export default App;
