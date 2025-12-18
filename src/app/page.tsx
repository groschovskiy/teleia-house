import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative flex flex-col min-h-screen w-full overflow-x-hidden">
      <Header />

      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <div className="relative w-full h-[600px] md:h-[700px] bg-gray-900 overflow-hidden">
          <div 
            className="absolute inset-0 w-full h-full bg-cover bg-center animate-fade-in" 
            style={{ 
              backgroundImage: 'url("https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=frames-for-your-heart-mR1CIDduGLc-unsplash.jpg&w=1920")' 
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/70"></div>
          </div>
          <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 w-full max-w-[1400px] mx-auto text-center pb-16">
            <h1 className="text-white text-4xl sm:text-5xl md:text-7xl font-display font-bold leading-tight tracking-tight mb-4 drop-shadow-xl max-w-4xl">
              The simplest way to find your new home
            </h1>
            <p className="text-white/90 text-lg md:text-xl font-medium mb-10 max-w-2xl drop-shadow-md">
              Explore immersive photos, neighborhood insights, and find listings you won't see anywhere else.
            </p>
            <div className="w-full max-w-[800px] flex flex-col items-center">
              <div className="flex gap-2 mb-2 self-start md:self-center pl-2 md:pl-0">
                <button className="bg-white text-[#111718] px-8 py-2.5 rounded-t-lg font-bold text-sm shadow-lg">Buy</button>
                <button className="bg-black/50 hover:bg-black/70 backdrop-blur-md text-white px-8 py-2.5 rounded-t-lg font-bold text-sm transition-colors">Rent</button>
                <button className="bg-black/50 hover:bg-black/70 backdrop-blur-md text-white px-8 py-2.5 rounded-t-lg font-bold text-sm transition-colors">Sold</button>
              </div>
              <div className="w-full bg-white dark:bg-[#1a2c2e] p-2 rounded-lg md:rounded-full shadow-2xl flex flex-col md:flex-row items-center gap-2">
                <div className="flex-1 flex items-center w-full px-4 h-12 md:h-14">
                  <span className="material-symbols-outlined text-gray-400 mr-3">location_on</span>
                  <input 
                    className="w-full bg-transparent border-none p-0 text-[#111718] dark:text-white placeholder:text-gray-400 focus:ring-0 text-base md:text-lg font-medium" 
                    placeholder="City, neighborhood, ZIP, or address"
                  />
                </div>
                <div className="hidden md:block w-px h-8 bg-gray-200 dark:bg-gray-700 mx-2"></div>
                <button className="w-full md:w-auto flex items-center justify-center h-12 md:h-14 px-8 rounded-md md:rounded-full bg-primary hover:bg-[#c2ad88] text-[#111718] text-base font-bold transition-all shadow-lg">
                  <span className="material-symbols-outlined mr-2 md:hidden">search</span>
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="sticky top-[72px] z-40 bg-white/95 dark:bg-[#1a2c2e]/95 backdrop-blur shadow-sm border-b border-gray-200 dark:border-gray-800">
          <div className="max-w-[1400px] mx-auto px-4 md:px-10 py-3">
            <div className="flex items-center gap-3 overflow-x-auto pb-1 scrollbar-hide">
              <div className="flex items-center border-r border-gray-300 dark:border-gray-700 pr-4 mr-1">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mr-2">Filter by:</span>
              </div>
              <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full border border-gray-200 dark:border-gray-600 hover:border-primary dark:hover:border-primary bg-white dark:bg-transparent px-5 transition-colors group">
                <span className="text-[#111718] dark:text-white text-sm font-medium">Any Price</span>
                <span className="material-symbols-outlined text-gray-500 group-hover:text-primary text-sm">expand_more</span>
              </button>
              <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full border border-gray-200 dark:border-gray-600 hover:border-primary dark:hover:border-primary bg-white dark:bg-transparent px-5 transition-colors group">
                <span className="text-[#111718] dark:text-white text-sm font-medium">All Home Types</span>
                <span className="material-symbols-outlined text-gray-500 group-hover:text-primary text-sm">expand_more</span>
              </button>
              <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full border border-gray-200 dark:border-gray-600 hover:border-primary dark:hover:border-primary bg-white dark:bg-transparent px-5 transition-colors group">
                <span className="text-[#111718] dark:text-white text-sm font-medium">Beds & Baths</span>
                <span className="material-symbols-outlined text-gray-500 group-hover:text-primary text-sm">expand_more</span>
              </button>
              <button className="ml-auto md:ml-2 flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-gray-100 dark:bg-gray-800 px-5 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-[#111718] dark:text-white text-sm font-medium">
                <span className="material-symbols-outlined text-sm">tune</span>
                <span>More</span>
              </button>
              <div className="hidden md:flex ml-auto items-center gap-3 pl-4 border-l border-gray-300 dark:border-gray-700">
                <button className="flex items-center gap-2 text-sm font-bold text-primary hover:text-[#bca47d] transition-colors">
                  <span className="material-symbols-outlined">save</span>
                  Save Search
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Properties */}
        <section className="w-full bg-background-light dark:bg-background-dark py-16 px-4 md:px-10">
          <div className="max-w-[1400px] mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-display font-bold text-[#111718] dark:text-white">Featured Properties</h2>
                <p className="text-gray-500 dark:text-gray-400 mt-2">Handpicked luxury homes just added to the market</p>
              </div>
              <a className="hidden md:flex items-center gap-1 text-primary font-bold hover:underline" href="#">
                View all featured <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </a>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Property 1 */}
              <div className="group relative rounded-2xl overflow-hidden bg-white dark:bg-[#1a2c2e] shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800">
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-md text-xs font-extrabold tracking-wider text-[#111718] shadow-sm">EDITOR'S CHOICE</span>
                </div>
                <button className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors backdrop-blur-sm">
                  <span className="material-symbols-outlined icon-filled">favorite_border</span>
                </button>
                <div className="w-full aspect-[16/9] bg-gray-200 overflow-hidden">
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                    data-alt="Luxury bedroom with large bed and view of the city"
                    style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD3pgfMqlBHKIEHvxvtz-x9xG1gmDr5dIiLcl2NL3n0mdI7F7FM7wvOTWovQu5-JjQwnnEbErfGRFUotlZ4NyGpjEhDz1t8wiF0qHAUphIY1fNoDn1YKub37lHlSGQuMxSUdFS-B4XN1Ar1vAR-XWSno-yVUo_YulyZJHXo2yUbyLrmNNBoNBGG9CZI2-U-VSBLC-iCX7xlhLdGlS4Of3Am-fYPpzfJ-AypTKvaBj1MwmbD0iDJjGBxZULJ-B4REg4XA_gb6rZU-gFH")' }}
                  ></div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-[#111718] dark:text-white mb-2">$2,100,000</h3>
                      <p className="text-gray-600 dark:text-gray-300 text-lg mb-4">789 Marina Blvd, San Francisco</p>
                    </div>
                    <div className="flex gap-4">
                      <div className="text-center">
                        <p className="font-bold text-[#111718] dark:text-white text-lg">4</p>
                        <p className="text-xs text-gray-500 uppercase">Beds</p>
                      </div>
                      <div className="w-px bg-gray-200 dark:bg-gray-700"></div>
                      <div className="text-center">
                        <p className="font-bold text-[#111718] dark:text-white text-lg">3</p>
                        <p className="text-xs text-gray-500 uppercase">Baths</p>
                      </div>
                      <div className="w-px bg-gray-200 dark:bg-gray-700"></div>
                      <div className="text-center">
                        <p className="font-bold text-[#111718] dark:text-white text-lg">2,200</p>
                        <p className="text-xs text-gray-500 uppercase">Sq Ft</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Property 2 */}
              <div className="group relative rounded-2xl overflow-hidden bg-white dark:bg-[#1a2c2e] shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800">
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 bg-primary text-[#111718] rounded-md text-xs font-extrabold tracking-wider shadow-sm">PRICE CUT</span>
                </div>
                <button className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors backdrop-blur-sm">
                  <span className="material-symbols-outlined icon-filled">favorite_border</span>
                </button>
                <div className="w-full aspect-[16/9] bg-gray-200 overflow-hidden">
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                    data-alt="Modern minimalist living room"
                    style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDPraGWnaKQL4kqfZ1UgUSrWmBGRz-EiQm9yJrZOn4MQodeHUVVcc01ZrKwSC6QkIuUBH8GVTon3PDYCiGMJCGpiuvvbSI-nl5pVuo-O2VMiFHY5QG2GoRm56jPG89MoFeH9ZfZbCTP-COYmqfq4soemb9D0xfoMKl6l-Ykwnlp1F03uANSu_DJ3pnt295rOk-BfgiQphz_zgLmEdt1i4GEYpzS23HXkCyx9g2FJGCUpZq7RkK3FjmwlyuaPh3FkFVFQe78sd8wxdGk")' }}
                  ></div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-[#111718] dark:text-white mb-2">$1,250,000</h3>
                      <p className="text-gray-600 dark:text-gray-300 text-lg mb-4">123 Mission St, San Francisco</p>
                    </div>
                    <div className="flex gap-4">
                      <div className="text-center">
                        <p className="font-bold text-[#111718] dark:text-white text-lg">3</p>
                        <p className="text-xs text-gray-500 uppercase">Beds</p>
                      </div>
                      <div className="w-px bg-gray-200 dark:bg-gray-700"></div>
                      <div className="text-center">
                        <p className="font-bold text-[#111718] dark:text-white text-lg">2</p>
                        <p className="text-xs text-gray-500 uppercase">Baths</p>
                      </div>
                      <div className="w-px bg-gray-200 dark:bg-gray-700"></div>
                      <div className="text-center">
                        <p className="font-bold text-[#111718] dark:text-white text-lg">1,500</p>
                        <p className="text-xs text-gray-500 uppercase">Sq Ft</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Service Cards */}
        <div className="py-16 px-4 md:px-10 bg-white dark:bg-background-dark border-y border-gray-100 dark:border-gray-800">
          <div className="max-w-[1200px] mx-auto text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-[#111718] dark:text-white">See how EstateMarket can help</h2>
          </div>
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-8 rounded-2xl bg-background-light dark:bg-[#1a2c2e]/50 hover:bg-[#ebebeb] dark:hover:bg-[#1a2c2e] transition-colors cursor-pointer group">
              <div className="w-16 h-16 rounded-full bg-white dark:bg-gray-700 flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary text-3xl">home</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-[#111718] dark:text-white">Buy a home</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">Find your place with an immersive photo experience and the most listings.</p>
              <button className="text-primary font-bold hover:text-[#bca47d] transition-colors">Browse homes</button>
            </div>
            <div className="flex flex-col items-center text-center p-8 rounded-2xl bg-background-light dark:bg-[#1a2c2e]/50 hover:bg-[#ebebeb] dark:hover:bg-[#1a2c2e] transition-colors cursor-pointer group">
              <div className="w-16 h-16 rounded-full bg-white dark:bg-gray-700 flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary text-3xl">sell</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-[#111718] dark:text-white">Sell a home</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">No matter what path you take to sell your home, we can help you navigate a successful sale.</p>
              <button className="text-primary font-bold hover:text-[#bca47d] transition-colors">See your options</button>
            </div>
            <div className="flex flex-col items-center text-center p-8 rounded-2xl bg-background-light dark:bg-[#1a2c2e]/50 hover:bg-[#ebebeb] dark:hover:bg-[#1a2c2e] transition-colors cursor-pointer group">
              <div className="w-16 h-16 rounded-full bg-white dark:bg-gray-700 flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary text-3xl">apartment</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-[#111718] dark:text-white">Rent a home</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">Discover a seamless online experience from shopping to applying.</p>
              <button className="text-primary font-bold hover:text-[#bca47d] transition-colors">Find rentals</button>
            </div>
          </div>
        </div>

        {/* Property Listings */}
        <div className="w-full max-w-[1400px] mx-auto px-4 md:px-10 py-16">
          <div className="flex items-end justify-between px-2 pb-8">
            <div>
              <h2 className="text-[#111718] dark:text-white text-2xl md:text-3xl font-display font-bold leading-tight">Newest Listings in San Francisco</h2>
              <p className="text-gray-500 dark:text-gray-400 mt-2">Homes that match your recent search criteria</p>
            </div>
            <div className="flex gap-2">
              <button className="p-2 rounded-full border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <span className="material-symbols-outlined">arrow_back</span>
              </button>
              <button className="p-2 rounded-full border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Listing 1 */}
            <div className="group flex flex-col gap-3 pb-3 bg-white dark:bg-[#1a2c2e] rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 border border-transparent dark:border-gray-700">
              <div className="relative w-full aspect-[4/3] bg-gray-200 overflow-hidden">
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded text-[10px] font-bold text-[#111718] z-10">OPEN HOUSE</div>
                <button className="absolute top-3 right-3 p-1.5 rounded-full bg-black/20 hover:bg-black/40 text-white z-10 transition-colors">
                  <span className="material-symbols-outlined icon-filled text-lg">favorite_border</span>
                </button>
                <div 
                  className="w-full h-full bg-center bg-no-repeat bg-cover group-hover:scale-105 transition-transform duration-500" 
                  data-alt="Bright kitchen with white island"
                  style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDdVYgCg2nmybemMbON5I-xKMzT-AfZ5IQCQlVv4300Y_jAI52F-J9HyzL4NsbsCYJIgpluCDfhSPK6oS2CTk3f64EqxN4lnxcPP72wwsiyEhMhna-26zYQFntkC6wyAnMiAARvLuGhQsyxc5o5N_jU47ZXmHj7kwtg7zObEmOC4qszXwGE5jVXGMF9sK4dN7EtogUYhIGBljMePzOwMFOAakm9dk7JILyiFaEzZ2J1v8sqQbkLKtkbLvCl19mP8M_WnDZch33bS-SJ")' }}
                ></div>
              </div>
              <div className="px-4 pb-2">
                <div className="flex items-baseline gap-2 mb-1">
                  <p className="text-[#111718] dark:text-white text-xl font-bold">$890,000</p>
                </div>
                <div className="flex items-center gap-3 text-[#618689] dark:text-gray-400 text-xs font-medium my-1">
                  <span><strong className="text-[#111718] dark:text-white">2</strong> bds</span>
                  <span className="size-1 rounded-full bg-gray-300"></span>
                  <span><strong className="text-[#111718] dark:text-white">1</strong> ba</span>
                  <span className="size-1 rounded-full bg-gray-300"></span>
                  <span><strong className="text-[#111718] dark:text-white">900</strong> sqft</span>
                </div>
                <p className="text-[#618689] dark:text-gray-400 text-xs font-normal truncate">456 Valencia St, San Francisco</p>
              </div>
            </div>

            {/* Listing 2 */}
            <div className="group flex flex-col gap-3 pb-3 bg-white dark:bg-[#1a2c2e] rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 border border-transparent dark:border-gray-700">
              <div className="relative w-full aspect-[4/3] bg-gray-200 overflow-hidden">
                <button className="absolute top-3 right-3 p-1.5 rounded-full bg-black/20 hover:bg-black/40 text-white z-10 transition-colors">
                  <span className="material-symbols-outlined icon-filled text-lg">favorite_border</span>
                </button>
                <div 
                  className="w-full h-full bg-center bg-no-repeat bg-cover group-hover:scale-105 transition-transform duration-500" 
                  data-alt="Cozy backyard patio"
                  style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDwHjoS_mEyqsBz9u6cq6OB-9x9jYhK8y-N2u7LKhGlNu_7liITPLx_XrtC2loclskDJ-3qwybrOAKm5zD7SeOoL7Tc8yLfrMo9OsmuX4D_4Wn5K6jkEO2StHlZYSLpwGI1Xk_eaYWrW2r5MdN9CjfEx83PAcE-jbTMR2E6MIcElUS-dDBpf95IIDPEGnO_AgtUjKZL1orlD0ww1tbmeXsvNLn1dgCNNszRjkLHFl5YxSD2ZsWneVQyCOlH0b3sRDptgBFMFW8gjQ2f")' }}
                ></div>
              </div>
              <div className="px-4 pb-2">
                <div className="flex items-baseline gap-2 mb-1">
                  <p className="text-[#111718] dark:text-white text-xl font-bold">$1,450,000</p>
                </div>
                <div className="flex items-center gap-3 text-[#618689] dark:text-gray-400 text-xs font-medium my-1">
                  <span><strong className="text-[#111718] dark:text-white">3</strong> bds</span>
                  <span className="size-1 rounded-full bg-gray-300"></span>
                  <span><strong className="text-[#111718] dark:text-white">2.5</strong> ba</span>
                  <span className="size-1 rounded-full bg-gray-300"></span>
                  <span><strong className="text-[#111718] dark:text-white">1,850</strong> sqft</span>
                </div>
                <p className="text-[#618689] dark:text-gray-400 text-xs font-normal truncate">342 Hillside Dr, San Francisco</p>
              </div>
            </div>

            {/* Listing 3 */}
            <div className="group flex flex-col gap-3 pb-3 bg-white dark:bg-[#1a2c2e] rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 border border-transparent dark:border-gray-700">
              <div className="relative w-full aspect-[4/3] bg-gray-200 overflow-hidden">
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded text-[10px] font-bold text-[#111718] z-10">VIRTUAL TOUR</div>
                <button className="absolute top-3 right-3 p-1.5 rounded-full bg-black/20 hover:bg-black/40 text-white z-10 transition-colors">
                  <span className="material-symbols-outlined icon-filled text-lg">favorite_border</span>
                </button>
                <div 
                  className="w-full h-full bg-center bg-no-repeat bg-cover group-hover:scale-105 transition-transform duration-500" 
                  data-alt="Modern bathroom"
                  style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBpxTXTWwyDU3H24vEUeZ3avljnz3L0mPFjW6uxCIwkPVt7DMTQsAkxK5O09kUDC4G9NcVhq_ow-rGgjFjyAt86ROWzQJvIHA-LYCRDNFkH7-JMd0wLGUyMbd3-L4POXlMoP4NPwA972-GmpYgO01OVIzM6pglSNFFBcSSW-MntpFGpP4mYrkXt29V--RVmR-2Qq_j4tRKrn9GKpGKQMlawVsrIMhE-7VzvOPm4Es6Gu4Id0T16fp_qJsm3RbhpKAmf-vv0ZnAj_XD1")' }}
                ></div>
              </div>
              <div className="px-4 pb-2">
                <div className="flex items-baseline gap-2 mb-1">
                  <p className="text-[#111718] dark:text-white text-xl font-bold">$920,000</p>
                </div>
                <div className="flex items-center gap-3 text-[#618689] dark:text-gray-400 text-xs font-medium my-1">
                  <span><strong className="text-[#111718] dark:text-white">2</strong> bds</span>
                  <span className="size-1 rounded-full bg-gray-300"></span>
                  <span><strong className="text-[#111718] dark:text-white">2</strong> ba</span>
                  <span className="size-1 rounded-full bg-gray-300"></span>
                  <span><strong className="text-[#111718] dark:text-white">1,100</strong> sqft</span>
                </div>
                <p className="text-[#618689] dark:text-gray-400 text-xs font-normal truncate">881 Pine St, San Francisco</p>
              </div>
            </div>

            {/* Listing 4 */}
            <div className="group flex flex-col gap-3 pb-3 bg-white dark:bg-[#1a2c2e] rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 border border-transparent dark:border-gray-700">
              <div className="relative w-full aspect-[4/3] bg-gray-200 overflow-hidden">
                <button className="absolute top-3 right-3 p-1.5 rounded-full bg-black/20 hover:bg-black/40 text-white z-10 transition-colors">
                  <span className="material-symbols-outlined icon-filled text-lg">favorite_border</span>
                </button>
                <div 
                  className="w-full h-full bg-center bg-no-repeat bg-cover group-hover:scale-105 transition-transform duration-500" 
                  data-alt="Exterior of a modern condo"
                  style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAVf0B9n82YC9mGqMUUjswX_Rl892oyK6wCsRkS8fUDYhZUFPXw2R0X7lGoK_QVQBpfbRoHzCPmmNHpzC_Fkp-v8gSAB60_oec-3S0t1W5RTyhsYi7TH3Vdzv_mhy2rpGNXVTascGR8vgUz890iMdqYKCTzJv0JIh_m3Znyh_VA3ONLU9FVGtIO-EIjA_fottSDoWVUmymj71E3YWn7-g_jX-8_-WlfLmbW04nlextXbX1dcdSsaTd4jeFtYXt8QNq5tW-wISXwScPP")' }}
                ></div>
              </div>
              <div className="px-4 pb-2">
                <div className="flex items-baseline gap-2 mb-1">
                  <p className="text-[#111718] dark:text-white text-xl font-bold">$650,000</p>
                </div>
                <div className="flex items-center gap-3 text-[#618689] dark:text-gray-400 text-xs font-medium my-1">
                  <span><strong className="text-[#111718] dark:text-white">1</strong> bds</span>
                  <span className="size-1 rounded-full bg-gray-300"></span>
                  <span><strong className="text-[#111718] dark:text-white">1</strong> ba</span>
                  <span className="size-1 rounded-full bg-gray-300"></span>
                  <span><strong className="text-[#111718] dark:text-white">750</strong> sqft</span>
                </div>
                <p className="text-[#618689] dark:text-gray-400 text-xs font-normal truncate">220 4th St, San Francisco</p>
              </div>
            </div>
          </div>
          <div className="flex justify-center mt-12 mb-4">
            <button className="bg-white dark:bg-[#1a2c2e] border border-gray-300 dark:border-gray-600 text-[#111718] dark:text-white font-bold px-8 py-3 rounded-full hover:border-primary hover:text-primary transition-all shadow-sm">
              View more listings
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
