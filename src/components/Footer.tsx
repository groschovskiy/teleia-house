export default function Footer() {
  return (
    <footer className="bg-white dark:bg-[#1a2c2e] border-t border-gray-200 dark:border-gray-800 py-16 px-10">
      <div className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-[#111718] dark:text-white text-base">Real Estate</h4>
          <a className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors" href="#">Browse all homes</a>
          <a className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors" href="#">Albuquerque real estate</a>
          <a className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors" href="#">Atlanta real estate</a>
          <a className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors" href="#">Austin real estate</a>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-[#111718] dark:text-white text-base">Rentals</h4>
          <a className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors" href="#">Rental Buildings</a>
          <a className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors" href="#">Apartments for rent</a>
          <a className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors" href="#">Houses for rent</a>
          <a className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors" href="#">All Rental Listings</a>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-[#111718] dark:text-white text-base">Mortgage</h4>
          <a className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors" href="#">Apply for a loan</a>
          <a className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors" href="#">Mortgage calculator</a>
          <a className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors" href="#">Affordability calculator</a>
          <a className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors" href="#">Refinance rates</a>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-[#111718] dark:text-white text-base">EstateMarket</h4>
          <a className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors" href="#">About us</a>
          <a className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors" href="#">Careers</a>
          <a className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors" href="#">Help</a>
          <a className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors" href="#">Advertising</a>
        </div>
      </div>
      <div className="max-w-[1200px] mx-auto pt-8 border-t border-gray-100 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2 text-[#111718] dark:text-white font-bold">
          <span className="material-symbols-outlined text-primary text-2xl">real_estate_agent</span>
          <span className="font-display">EstateMarket</span>
        </div>
        <p className="text-sm text-gray-400">© 2023 EstateMarket, Inc. All rights reserved.</p>
        <div className="flex gap-4">
          <span className="material-symbols-outlined text-gray-400 hover:text-primary cursor-pointer transition-colors">public</span>
          <span className="material-symbols-outlined text-gray-400 hover:text-primary cursor-pointer transition-colors">rss_feed</span>
        </div>
      </div>
    </footer>
  );
}
