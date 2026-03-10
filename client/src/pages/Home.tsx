import { useState } from "react";
import { ChevronDown, MapPin, Home as HomeIcon, DollarSign, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Property {
  id: number;
  title: string;
  image: string;
  beds: number;
  baths: number;
  area?: number;
  price: number;
  type: "rent" | "sale";
  featured: boolean;
  location: string;
}

interface PropertyCategory {
  id: number;
  name: string;
  count: number;
  image: string;
}

interface LocationItem {
  id: number;
  name: string;
  count: number;
}

const mockProperties: Property[] = [
  {
    id: 1,
    title: "Casa by Meridian: One Bedroom for Rent",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop",
    beds: 1,
    baths: 1,
    price: 550,
    type: "rent",
    featured: true,
    location: "Phnom Penh"
  },
  {
    id: 2,
    title: "BKK3: Spacious 2-Bedroom Condo for Rent",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop",
    beds: 2,
    baths: 2,
    price: 500,
    type: "rent",
    featured: true,
    location: "BKK3"
  },
  {
    id: 3,
    title: "Time Square 3: Two Bedroom for Rent",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
    beds: 2,
    baths: 1,
    price: 600,
    type: "rent",
    featured: true,
    location: "Time Square"
  },
  {
    id: 4,
    title: "Skylar by Meridian: Two-bedroom condo for Rent",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400https://images.unsplash.com/photo-1545324418-cc1a9a6fded0?w=400&h=300&fit=croph=300https://images.unsplash.com/photo-1545324418-cc1a9a6fded0?w=400&h=300&fit=cropfit=crop",
    beds: 2,
    baths: 2,
    price: 1000,
    type: "rent",
    featured: true,
    location: "Skylar"
  }
];

const mockCategories: PropertyCategory[] = [
  { id: 1, name: "Condominium", count: 799, image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=300&h=300&fit=crop" },
  { id: 2, name: "Service Apartment", count: 289, image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=300&h=300&fit=crop" },
  { id: 3, name: "Villa", count: 202, image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=300&h=300&fit=crop" },
  { id: 4, name: "Borey", count: 136, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300https://images.unsplash.com/photo-1570129477492-45a003537e1f?w=300&h=300&fit=croph=300https://images.unsplash.com/photo-1570129477492-45a003537e1f?w=300&h=300&fit=cropfit=crop" },
  { id: 5, name: "Shop House", count: 130, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop" },
  { id: 6, name: "Land", count: 84, image: "https://images.unsplash.com/photo-1500595046891-9fdf3a3a0e2e?w=300https://images.unsplash.com/photo-1500382017468-7049fae79249?w=300&h=300&fit=croph=300https://images.unsplash.com/photo-1500382017468-7049fae79249?w=300&h=300&fit=cropfit=crop" },
  { id: 7, name: "Warehouse", count: 68, image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300https://images.unsplash.com/photo-1553531088-be0c60dd8fbe?w=300&h=300&fit=croph=300https://images.unsplash.com/photo-1553531088-be0c60dd8fbe?w=300&h=300&fit=cropfit=crop" },
  { id: 8, name: "Flat House", count: 60, image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=300&h=300&fit=crop" },
  { id: 9, name: "Building", count: 43, image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300&h=300&fit=crop" },
  { id: 10, name: "Office", count: 22, image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=300&h=300&fit=crop" }
];

const mockLocations: LocationItem[] = [
  { id: 1, name: "Boeung Keng Kang1", count: 24 },
  { id: 2, name: "Boung Kengkong", count: 12 },
  { id: 3, name: "Boeung Keng Kang2", count: 8 },
  { id: 4, name: "Doun Penh", count: 7 },
  { id: 5, name: "Chamkar mon", count: 7 },
  { id: 6, name: "Boeung Keng Kang3", count: 7 },
  { id: 7, name: "Sensok", count: 4 },
  { id: 8, name: "Toul Kok", count: 4 },
  { id: 9, name: "7Makara", count: 3 },
  { id: 10, name: "Por Senchey", count: 3 }
];

export default function Home() {
  const [propertyType, setPropertyType] = useState("Condominium");
  const [location, setLocation] = useState("Teuk Laak 3");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#3a3a3a] text-white shadow-lg">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-600 to-yellow-800 flex items-center justify-center font-bold text-lg">
              21
            </div>
            <div className="text-sm font-semibold">
              <div>CENTURY 21</div>
              <div className="text-xs text-gray-300">Fuji Realty Cambodia</div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="hover:text-yellow-300 transition">Home</a>
            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-yellow-300 transition">
                Properties <ChevronDown size={16} />
              </button>
            </div>
            <a href="#" className="hover:text-yellow-300 transition">News & Events</a>
            <a href="#" className="hover:text-yellow-300 transition">About Us</a>
            <a href="#" className="hover:text-yellow-300 transition">Contact Us</a>
          </div>

          <button className="md:hidden">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-96 bg-cover bg-center" style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=600&fit=crop')",
      }}>
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative h-full flex flex-col items-center justify-center text-center">
          <p className="text-white text-sm mb-2">It's great to be home!!</p>
          <h1 className="text-5xl font-medium text-white mb-8">Find Your Perfect Property</h1>

          {/* Filter Tabs */}
          <div className="flex gap-3 mb-8">
            {["All", "Rent", "Sale", "Hot", "Sold"].map((tab) => (
              <button
                key={tab}
                className="px-4 py-2 rounded-full bg-white text-gray-800 font-medium hover:bg-yellow-100 transition"
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Search Bar */}
      <section className="bg-white -mt-12 relative z-10 pb-12">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-lg shadow-lg p-6 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">LOCATION PROJECT OR PROPERTY NAME</label>
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">PROPERTY TYPE</label>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
              >
                <option>Condominium</option>
                <option>Service Apartment</option>
                <option>Villa</option>
                <option>Borey</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">LOCATION</label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
              >
                <option>Teuk Laak 3</option>
                <option>Phsar Deumkor</option>
                <option>Teuk Laak 1</option>
                <option>Teuk Laak 2</option>
              </select>
            </div>

            <div className="flex items-end gap-2">
              <button className="flex-1 px-4 py-2 text-sm text-gray-700 hover:text-gray-900 font-medium">
                Advanced search
              </button>
              <button className="flex-1 px-4 py-2 bg-[#d4c5a0] text-gray-800 rounded-md font-medium hover:bg-[#c9b890] transition">
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-medium text-gray-800 text-center mb-2">Discover Our Featured Properties</h2>
          <p className="text-gray-600 text-center mb-12">Our Properties to Buy or Rent</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockProperties.map((property) => (
              <div key={property.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition">
                <div className="relative h-48 bg-gray-200 overflow-hidden">
                  <img src={property.image} alt={property.title} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3 bg-[#3b5bdb] text-white text-xs font-bold px-3 py-1 rounded">
                    FOR RENT
                  </div>
                  <div className="absolute top-3 right-3 bg-[#9c36b5] text-white text-xs font-bold px-3 py-1 rounded">
                    FEATURED
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 mb-3 text-sm line-clamp-2">{property.title}</h3>

                  <div className="flex gap-4 text-xs text-gray-600 mb-3">
                    <div className="flex items-center gap-1">
                      <HomeIcon size={14} />
                      <span>{property.beds} Beds</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <HomeIcon size={14} />
                      <span>{property.baths} Baths</span>
                    </div>
                    {property.area && (
                      <div className="flex items-center gap-1">
                        <Maximize2 size={14} />
                        <span>{property.area} sqm</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500 uppercase">RENT</p>
                      <p className="text-lg font-bold text-[#51a000]">${property.price}/month</p>
                    </div>
                    <button className="px-3 py-1 bg-[#d4c5a0] text-gray-800 text-xs font-semibold rounded hover:bg-[#c9b890] transition">
                      Detail
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button className="px-6 py-2 border-2 border-[#7cfc00] text-[#7cfc00] font-semibold rounded hover:bg-[#7cfc00] hover:text-gray-800 transition">
              See more
            </button>
          </div>
        </div>
      </section>

      {/* Property Categories */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-medium text-gray-800 text-center mb-2">Explore Our Properties</h2>
          <p className="text-gray-600 text-center mb-12">Buy or Rent</p>

          <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-5 gap-4">
            {mockCategories.map((category) => (
              <div
                key={category.id}
                className="relative h-40 rounded-lg overflow-hidden cursor-pointer group"
                style={{
                  backgroundImage: `url('${category.image}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center"
                }}
              >
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                  <p className="font-bold text-center text-sm">{category.name}</p>
                  <p className="text-xs text-gray-200">{category.count} Properties</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Properties */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-medium text-gray-800 text-center mb-2">Discover Our Latest Properties</h2>
          <p className="text-gray-600 text-center mb-12">Our Properties to Buy or Rent</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockProperties.map((property) => (
              <div key={property.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition">
                <div className="relative h-48 bg-gray-200 overflow-hidden">
                  <img src={property.image} alt={property.title} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3 bg-[#3b5bdb] text-white text-xs font-bold px-3 py-1 rounded">
                    FOR RENT
                  </div>
                  <div className="absolute top-3 right-3 bg-[#9c36b5] text-white text-xs font-bold px-3 py-1 rounded">
                    FEATURED
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 mb-3 text-sm line-clamp-2">{property.title}</h3>

                  <div className="flex gap-4 text-xs text-gray-600 mb-3">
                    <div className="flex items-center gap-1">
                      <HomeIcon size={14} />
                      <span>{property.beds} Beds</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <HomeIcon size={14} />
                      <span>{property.baths} Baths</span>
                    </div>
                    {property.area && (
                      <div className="flex items-center gap-1">
                        <Maximize2 size={14} />
                        <span>{property.area} sqm</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500 uppercase">RENT</p>
                      <p className="text-lg font-bold text-[#51a000]">${property.price}/month</p>
                    </div>
                    <button className="px-3 py-1 bg-[#d4c5a0] text-gray-800 text-xs font-semibold rounded hover:bg-[#c9b890] transition">
                      Detail
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button className="px-6 py-2 border-2 border-[#7cfc00] text-[#7cfc00] font-semibold rounded hover:bg-[#7cfc00] hover:text-gray-800 transition">
              See more
            </button>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-medium text-gray-800 text-center mb-2">Explore Locations</h2>
          <p className="text-gray-600 text-center mb-12">Buy or Rent</p>

          <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-5 gap-4">
            {mockLocations.map((loc) => (
              <div
                key={loc.id}
                className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition cursor-pointer"
              >
                <h3 className="font-semibold text-gray-800 mb-2">{loc.name}</h3>
                <p className="text-sm text-gray-600">{loc.count} Properties</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#3a3a3a] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-yellow-300 transition">Home</a></li>
                <li><a href="#" className="hover:text-yellow-300 transition">Properties for Sale</a></li>
                <li><a href="#" className="hover:text-yellow-300 transition">Properties for Rent</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-yellow-300 transition">About Us</a></li>
                <li><a href="#" className="hover:text-yellow-300 transition">Contact Us</a></li>
              </ul>
            </div>
            <div className="md:col-span-2">
              <h4 className="font-semibold mb-4">About Fuji Realty Cambodia</h4>
              <p className="text-sm text-gray-300">Your trusted partner in finding the perfect property in Cambodia.</p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 Fuji Realty Cambodia. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
