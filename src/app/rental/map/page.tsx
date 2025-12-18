
export default function RentalMapPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white h-screen flex flex-col overflow-hidden">
      {/* Header Section */}
      <header className="flex flex-col border-b border-slate-200 dark:border-slate-800 bg-surface-light dark:bg-surface-dark z-20 shadow-sm relative shrink-0">
        {/* Top Nav */}
        <div className="flex items-center justify-between px-6 py-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center size-8 bg-primary rounded-lg text-white">
              <span className="material-symbols-outlined text-[20px]">real_estate_agent</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">EstateMap</h2>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a className="text-sm font-semibold hover:text-primary transition-colors border-b-2 border-primary pb-0.5" href="#">Buy</a>
            <a className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary transition-colors" href="#">Rent</a>
            <a className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary transition-colors" href="#">Sell</a>
            <a className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary transition-colors" href="#">Home Loans</a>
            <a className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary transition-colors" href="#">Agent Finder</a>
          </nav>
          <div className="flex items-center gap-4">
            <button className="text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 p-2 rounded-full transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <div 
              className="size-9 rounded-full bg-cover bg-center ring-2 ring-white dark:ring-slate-700 shadow-sm cursor-pointer" 
              data-alt="User profile avatar showing a smiling person" 
              style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDEqwiWmYyr8i_6u-QItM-PSrS8nJJA8EZZGQ81e1ZbNAOUGc_4wRP2zjONypMFjUjmIdwG6bX592a-sdTCPCODxCMZ271BNeqjdMZHiIOQBCx_5Fpq_m_a46Pc4NHq-QcPxSyHhmMPOOE_6ROO01vOj5k4CGgks2IOTDC9rpItWqmcF0pwgXrUxfdK98ufLCyo-laYew5muoVopAuirYTnJCArvtRfS-_1--CTABw1jnVvmWTupLFyupamIDeFBFBi4rUGWlC-7oUm")'}}
            >
            </div>
          </div>
        </div>
        {/* Filter Bar */}
        <div className="flex items-center gap-4 px-6 py-3 overflow-x-auto no-scrollbar">
          {/* Search Input */}
          <div className="relative min-w-[320px]">
            <input className="w-full pl-10 pr-4 py-2.5 bg-slate-100 dark:bg-background-dark border-transparent focus:border-primary focus:ring-0 rounded-lg text-sm transition-all outline-none placeholder:text-slate-500 text-slate-900 dark:text-white" placeholder="Address, Neighborhood, or Zip" type="text"/>
            <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-500 text-[20px]">search</span>
          </div>
          <div className="h-8 w-px bg-slate-200 dark:bg-slate-700 mx-2 hidden md:block"></div>
          {/* Chips */}
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-surface-light dark:bg-surface-dark border border-slate-300 dark:border-slate-700 rounded-lg hover:border-primary hover:text-primary dark:hover:border-primary dark:hover:text-primary transition-colors group">
              <span className="text-sm font-medium">Price</span>
              <span className="material-symbols-outlined text-[18px] text-slate-400 group-hover:text-primary">expand_more</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-surface-light dark:bg-surface-dark border border-slate-300 dark:border-slate-700 rounded-lg hover:border-primary hover:text-primary dark:hover:border-primary dark:hover:text-primary transition-colors group">
              <span className="text-sm font-medium">Beds & Baths</span>
              <span className="material-symbols-outlined text-[18px] text-slate-400 group-hover:text-primary">expand_more</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-surface-light dark:bg-surface-dark border border-slate-300 dark:border-slate-700 rounded-lg hover:border-primary hover:text-primary dark:hover:border-primary dark:hover:text-primary transition-colors group">
              <span className="text-sm font-medium">Home Type</span>
              <span className="material-symbols-outlined text-[18px] text-slate-400 group-hover:text-primary">expand_more</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 text-primary rounded-lg hover:bg-primary/20 transition-colors">
              <span className="text-sm font-medium">More Filters</span>
              <span className="material-symbols-outlined text-[18px]">tune</span>
            </button>
          </div>
          <div className="flex-1"></div>
          <button className="hidden lg:flex items-center gap-2 text-primary font-semibold hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors">
            <span className="material-symbols-outlined">bookmark_border</span>
            <span className="text-sm">Save Search</span>
          </button>
        </div>
      </header>
      {/* Main Content Area */}
      <main className="flex flex-1 overflow-hidden relative">
        {/* Left Panel: Property List */}
        <aside className="w-full lg:w-[45%] xl:w-[38%] max-w-[600px] bg-surface-light dark:bg-surface-dark border-r border-slate-200 dark:border-slate-800 flex flex-col z-10 shadow-lg">
          {/* List Header */}
          <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-surface-light dark:bg-surface-dark sticky top-0 z-10">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">145 Homes for Sale</h3>
            <div className="flex items-center gap-2">
              <label className="text-sm text-slate-500 dark:text-slate-400">Sort by:</label>
              <select className="bg-transparent border-none text-sm font-semibold text-slate-900 dark:text-white focus:ring-0 cursor-pointer pr-8 p-0">
                <option>Newest</option>
                <option>Price (High to Low)</option>
                <option>Price (Low to High)</option>
                <option>Bedrooms</option>
              </select>
            </div>
          </div>
          {/* Scrollable List */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">
            {/* Property Card 1 */}
            <div className="group bg-white dark:bg-[#1f3638] rounded-xl overflow-hidden shadow-sm hover:shadow-md border border-slate-200 dark:border-slate-700 transition-all cursor-pointer">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <div className="absolute top-3 left-3 bg-slate-900/70 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded">12 hours ago</div>
                <button className="absolute top-3 right-3 p-1.5 rounded-full bg-white/20 backdrop-blur-md hover:bg-white text-white hover:text-red-500 transition-colors">
                  <span className="material-symbols-outlined text-[20px] block">favorite</span>
                </button>
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Modern luxury home exterior with large windows and landscaping" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZdwoPF6a5-QiS-VGtfp5huO6rS-je_nchuR-NFsrqxAgIArACXTOdF6yQyvmqz66KpYORmqXMVvoh3NoCs9Ok352FdaBIWxFeB1OMLjmPc9NGC-LzB4FxQfiF56JsBSUCw-Lk5wQTbrL6qGFFjCuiRZXdRlpJP394k4LNLMrzDtASLHJJBeFT03MLSMNGCC-gVWM4R49GCIivHNQD2mkKqCdXaIhRmjqCPusyoHkAxtoN9oJJiTSVAALzqfsKcmjabO0iVHNjIMwJ"/>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-2xl font-bold text-slate-900 dark:text-white">$1,250,000</h4>
                  <div className="flex items-center gap-1">
                    <span className="size-2 rounded-full bg-green-500"></span>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Active</span>
                  </div>
                </div>
                <div className="flex gap-4 mb-3 text-sm text-slate-600 dark:text-slate-300 font-medium">
                  <div className="flex items-center gap-1"><span className="font-bold text-slate-900 dark:text-white">4</span> bds</div>
                  <div className="w-px h-4 bg-slate-300 dark:bg-slate-600"></div>
                  <div className="flex items-center gap-1"><span className="font-bold text-slate-900 dark:text-white">3</span> ba</div>
                  <div className="w-px h-4 bg-slate-300 dark:bg-slate-600"></div>
                  <div className="flex items-center gap-1"><span className="font-bold text-slate-900 dark:text-white">2,850</span> sqft</div>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm truncate">1234 Highland Park Dr, Austin, TX 78703</p>
                <p className="text-xs text-slate-400 mt-2 uppercase tracking-wide font-bold">Realty Austin</p>
              </div>
            </div>
            {/* Property Card 2 */}
            <div className="group bg-white dark:bg-[#1f3638] rounded-xl overflow-hidden shadow-sm hover:shadow-md border border-slate-200 dark:border-slate-700 transition-all cursor-pointer">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <button className="absolute top-3 right-3 p-1.5 rounded-full bg-white/20 backdrop-blur-md hover:bg-white text-white hover:text-red-500 transition-colors">
                  <span className="material-symbols-outlined text-[20px] block">favorite</span>
                </button>
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Contemporary white house with pool and garden" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1hGuuroPLDwbkzuClZF_pPROcGqwp2homOH3HdGtTlju8lH1lINY7SvoxsJbWdsKR5nR0zQ-SIGT2sm8Uxtanf338YPn5ohffEhSIzo4ZBUnII62V-9DhgTSeObzxA-4JdNSliGRSiY9zDn3zNodgHgmJeBboe4yK9C3H37T7cT1LIDpCJz0tT8bJl9YQvz_BDmtbQVpIkxUdKl2a0YAhnjv2mSFV1BPTAItPaP-pYr1gh5dkbOVWtMcf8vTpe_91OF3zBH5eANPX"/>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-2xl font-bold text-slate-900 dark:text-white">$850,000</h4>
                </div>
                <div className="flex gap-4 mb-3 text-sm text-slate-600 dark:text-slate-300 font-medium">
                  <div className="flex items-center gap-1"><span className="font-bold text-slate-900 dark:text-white">3</span> bds</div>
                  <div className="w-px h-4 bg-slate-300 dark:bg-slate-600"></div>
                  <div className="flex items-center gap-1"><span className="font-bold text-slate-900 dark:text-white">2</span> ba</div>
                  <div className="w-px h-4 bg-slate-300 dark:bg-slate-600"></div>
                  <div className="flex items-center gap-1"><span className="font-bold text-slate-900 dark:text-white">1,900</span> sqft</div>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm truncate">808 S Lamar Blvd, Austin, TX 78704</p>
                <p className="text-xs text-slate-400 mt-2 uppercase tracking-wide font-bold">Compass RE</p>
              </div>
            </div>
            {/* Property Card 3 */}
            <div className="group bg-white dark:bg-[#1f3638] rounded-xl overflow-hidden shadow-sm hover:shadow-md border border-slate-200 dark:border-slate-700 transition-all cursor-pointer ring-2 ring-primary ring-offset-2 ring-offset-white dark:ring-offset-surface-dark">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <div className="absolute top-3 left-3 bg-primary text-background-dark text-xs font-bold px-2 py-1 rounded">Open House Sat</div>
                <button className="absolute top-3 right-3 p-1.5 rounded-full bg-white/20 backdrop-blur-md hover:bg-white text-white hover:text-red-500 transition-colors">
                  <span className="material-symbols-outlined text-[20px] block">favorite</span>
                </button>
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Modern interior living room with high ceilings" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXCd_SScTAr5nD1SIxvSKQtVbXkdeg00IVxupA2550V_gvXzIJ1jQJ8sIc17JZUZiariIweC-fVKeZ7f0XCEgPQtmAAkdq3gIcM9287TsARAxax3xpBG1Nj3ueUiarg0b9-K2IfPkr4aG9gjh7luyoEFgxF5Na4Ibl0TNT1aCAHAcpB5ggtdR5ttzNfbv8bl0iuB5maSdXQTvkS5-uGrt6XCQtHJlfwKWOjjj8hctdX5-T-A52eq7HgQqcAsCIhbFbJv1josH64wt_"/>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-2xl font-bold text-slate-900 dark:text-white">$2,100,000</h4>
                </div>
                <div className="flex gap-4 mb-3 text-sm text-slate-600 dark:text-slate-300 font-medium">
                  <div className="flex items-center gap-1"><span className="font-bold text-slate-900 dark:text-white">5</span> bds</div>
                  <div className="w-px h-4 bg-slate-300 dark:bg-slate-600"></div>
                  <div className="flex items-center gap-1"><span className="font-bold text-slate-900 dark:text-white">4.5</span> ba</div>
                  <div className="w-px h-4 bg-slate-300 dark:bg-slate-600"></div>
                  <div className="flex items-center gap-1"><span className="font-bold text-slate-900 dark:text-white">4,200</span> sqft</div>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm truncate">404 West Ave, Austin, TX 78701</p>
                <p className="text-xs text-slate-400 mt-2 uppercase tracking-wide font-bold">Douglas Elliman</p>
              </div>
            </div>
            {/* Property Card 4 */}
            <div className="group bg-white dark:bg-[#1f3638] rounded-xl overflow-hidden shadow-sm hover:shadow-md border border-slate-200 dark:border-slate-700 transition-all cursor-pointer">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <button className="absolute top-3 right-3 p-1.5 rounded-full bg-white/20 backdrop-blur-md hover:bg-white text-white hover:text-red-500 transition-colors">
                  <span className="material-symbols-outlined text-[20px] block">favorite</span>
                </button>
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Suburban family home with front porch" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbaR-dlpLMrEDH5BZmp25Onyi0hYghPss0ABwhzJ4u8LKkC3qnex0AGWm0dglRGBoFW84d7v9kbiV48_JwHWODdkcil6EU9ha_2xTTuNK17dK2jTSz9oZrb9fabwLH-TD6No6WPL5gdEpdJLU7qzLF9xv8_RwzE-ko6fpymvaYtGKLCFyhL21ibcKM-PEtD3JNsFkbhLA_9tviiVa_mYzbzdwD5VfdFlsnODYAdhG0MqE96mnghOKCYArDwpL1YFO0CYPni2q6QsP6"/>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-2xl font-bold text-slate-900 dark:text-white">$650,000</h4>
                </div>
                <div className="flex gap-4 mb-3 text-sm text-slate-600 dark:text-slate-300 font-medium">
                  <div className="flex items-center gap-1"><span className="font-bold text-slate-900 dark:text-white">3</span> bds</div>
                  <div className="w-px h-4 bg-slate-300 dark:bg-slate-600"></div>
                  <div className="flex items-center gap-1"><span className="font-bold text-slate-900 dark:text-white">2</span> ba</div>
                  <div className="w-px h-4 bg-slate-300 dark:bg-slate-600"></div>
                  <div className="flex items-center gap-1"><span className="font-bold text-slate-900 dark:text-white">1,600</span> sqft</div>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm truncate">9902 Scenic Dr, Austin, TX 78703</p>
                <p className="text-xs text-slate-400 mt-2 uppercase tracking-wide font-bold">Keller Williams</p>
              </div>
            </div>
          </div>
          {/* List Footer / Pagination */}
          <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark flex justify-center">
            <div className="flex items-center gap-2">
              <button className="size-8 flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50">
                <span className="material-symbols-outlined text-sm">chevron_left</span>
              </button>
              <span className="text-sm font-medium px-2">Page 1 of 12</span>
              <button className="size-8 flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800">
                <span className="material-symbols-outlined text-sm">chevron_right</span>
              </button>
            </div>
          </div>
        </aside>
        {/* Right Panel: Map View */}
        <div className="flex-1 relative bg-[#e5e7eb] dark:bg-[#111] overflow-hidden group/map">
          {/* Map Background Image */}
          <div 
            className="absolute inset-0 z-0 bg-cover bg-center grayscale contrast-[0.9] brightness-[1.1] dark:invert dark:hue-rotate-180 dark:brightness-[0.7]" 
            data-alt="Map view of Austin Texas streets" 
            data-location="Austin, Texas" 
            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuApZWb2059E_6JkJb1G292t-VCMV9-_IlDOEIg5DIK0oYNFj4B3QrmRJD7UlYxwt2_4UUZz8WdTm42PJ5g_MnRN8CmcTExl0IpJBDLa6XSXJN53lxYlwrWHX7ajCCnf6eHlMgsrLSBGVxqGpRNcgQdKSqbDPt9uGZVLNLiv4qlyjPiehLU-IYhYuTSjLdslVKoEkyvIunw9fw-38aqaDwHnTNZquvdmP7tOmeS-2r_NBVURwO6mmeT123E3fZS4dTIfiiIJ4zmMX7Xk")'}}
          >
          </div>
          {/* Map Controls */}
          <div className="absolute top-6 left-6 flex flex-col gap-2 z-10">
            <div className="bg-white dark:bg-surface-dark rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 flex flex-col overflow-hidden">
              <button className="size-10 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-b border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200">
                <span className="material-symbols-outlined">add</span>
              </button>
              <button className="size-10 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-200">
                <span className="material-symbols-outlined">remove</span>
              </button>
            </div>
            <button className="size-10 flex items-center justify-center bg-white dark:bg-surface-dark rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-200 group-btn">
              <span className="material-symbols-outlined group-btn-hover:text-primary">my_location</span>
            </button>
          </div>
          <div className="absolute top-6 right-6 z-10 flex gap-2">
            <button className="px-4 py-2 bg-white dark:bg-surface-dark rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-sm font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">layers</span>
              Map View
            </button>
            <button className="px-4 py-2 bg-white dark:bg-surface-dark rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-sm font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">draw</span>
              Draw
            </button>
          </div>
          {/* Map Pins */}
          {/* Pin 1 (Active) */}
          <div className="absolute top-[40%] left-[45%] z-40 flex flex-col items-center">
            {/* Popover Card for Active Pin */}
            <div className="absolute bottom-full mb-3 w-64 bg-white dark:bg-[#1f3638] rounded-xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
              <div 
                className="h-32 w-full bg-cover bg-center" 
                data-alt="Thumbnail of luxury home" 
                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuByyTnfDIxr3vfYjwv3Fh6QdYep7kljQ7q53VIgQAAsGHUA99BEa21eojIXnSffhqszymQNz3S5Kz7yE9a_nJJXvciNk_zRHJnGx8dfNpN2ueNoNgmXATu2gIKvaGtF6MuqVnDK3y3QJFe7QoYSZipecI6DoTNWDiYTmth3tbnFASDtf-KKJJHvOGIC_HH-aP6H7dY5WWZ6Jj0pPS10Dih838GCSl6VrA-uaYNm7gz2ScLcfcNfshmiSC9G1Tat9T0pXBV5i3Um0Pbf")'}}
              ></div>
              <div className="p-3">
                <div className="flex justify-between items-center mb-1">
                  <h5 className="text-lg font-bold text-slate-900 dark:text-white">$2.1M</h5>
                  <span className="text-xs font-bold text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400 px-1.5 py-0.5 rounded">New</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">5 bds | 4.5 ba | 4,200 sqft</p>
                <button className="w-full py-1.5 bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white text-xs font-bold rounded hover:bg-primary hover:text-white dark:hover:bg-primary transition-colors">View Details</button>
              </div>
              {/* Arrow */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white dark:bg-[#1f3638] rotate-45"></div>
            </div>
            {/* The Pin Itself */}
            <button className="map-pin relative bg-primary text-white text-sm font-bold px-3 py-1.5 rounded-full shadow-lg border-2 border-white dark:border-slate-800 ring-4 ring-primary/20 scale-110">
              $2.1M
            </button>
          </div>
          {/* Pin 2 */}
          <div className="absolute top-[30%] left-[30%] z-20">
            <button className="map-pin bg-white dark:bg-surface-dark text-slate-900 dark:text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md border border-slate-200 dark:border-slate-600 hover:bg-primary hover:text-white hover:border-primary transition-colors">
              $1.25M
            </button>
          </div>
          {/* Pin 3 */}
          <div className="absolute top-[60%] left-[60%] z-20">
            <button className="map-pin bg-white dark:bg-surface-dark text-slate-900 dark:text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md border border-slate-200 dark:border-slate-600 hover:bg-primary hover:text-white hover:border-primary transition-colors">
              $850k
            </button>
          </div>
          {/* Pin 4 */}
          <div className="absolute top-[25%] left-[55%] z-20">
            <button className="map-pin bg-white dark:bg-surface-dark text-slate-900 dark:text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md border border-slate-200 dark:border-slate-600 hover:bg-primary hover:text-white hover:border-primary transition-colors">
              $650k
            </button>
          </div>
          {/* Pin 5 */}
          <div className="absolute bottom-[25%] left-[35%] z-20">
            <button className="map-pin bg-white dark:bg-surface-dark text-slate-900 dark:text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md border border-slate-200 dark:border-slate-600 hover:bg-primary hover:text-white hover:border-primary transition-colors">
              $925k
            </button>
          </div>
          {/* Cluster Pin */}
          <div className="absolute top-[50%] left-[20%] z-20">
            <button className="map-pin flex items-center justify-center size-10 bg-primary text-white text-sm font-bold rounded-full shadow-lg border-2 border-white dark:border-slate-800 hover:scale-110 transition-transform">
              12
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}