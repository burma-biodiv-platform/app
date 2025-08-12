"use client";

import React, { useState, useRef, useEffect } from 'react';
import {
  Layers,
  Sprout,
  Leaf,
  MapPin,
  HeartHandshake,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

// Reusable Tab Button component
const TabButton = ({ icon, title, active, onClick }) => (
  <button
    className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all duration-300 transform hover:scale-105 shadow-md
      ${active
        ? 'bg-teal-600 text-white shadow-lg'
        : 'bg-white text-teal-700 hover:bg-teal-50'
      }`}
    onClick={onClick}
  >
    {icon}
    <span className="hidden sm:inline">{title}</span>
  </button>
);

// Species Detail component
const SpeciesCard = ({ species }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden transform transition-all duration-300 hover:scale-105">
      <img
        src={species.imageUrl}
        alt={species.name}
        className="w-full h-48 object-cover"
        onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/CCCCCC/333333?text=Image+Not+Found' }}
      />
      <div className="p-4">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex justify-between items-center w-full text-left text-xl font-bold text-teal-700 hover:text-teal-900 transition-colors"
        >
          <span>{species.name}</span>
          {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
        {isOpen && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-700">
              **Conservation Status:** <span className="font-medium">{species.status}</span>
            </p>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">{species.description}</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Key Area Card
const KeyAreaCard = ({ area }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
      <div className="p-4">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex justify-between items-center w-full text-left text-xl font-bold text-teal-700 hover:text-teal-900 transition-colors"
        >
          <span>{area.name}</span>
          {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
        {isOpen && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-600">{area.description}</p>
            <a href={area.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center text-teal-500 hover:underline text-sm font-medium">
              View on Map
              <MapPin size={16} className="ml-1" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
};


// Content for the Overview section
const OverviewContent = () => (
  <div>
    <h2 className="text-3xl font-bold text-teal-800 mb-4">An Overview of Myanmar&apos;s Biodiversity</h2>
    <p className="text-lg text-gray-700 leading-relaxed">
      Myanmar is a biodiversity hotspot located within the Indo-Burma region, one of the most biologically important areas on the planet. Its diverse geography, which includes snow-capped mountains in the north, major river systems, a long coastline with islands, and extensive forests, supports a remarkable array of life.
    </p>
    <p className="mt-4 text-lg text-gray-700 leading-relaxed">
      The country is home to a vast number of species, including over 11,800 species of vascular plants, 251 mammals, 1,056 birds, 279 reptiles, and over 350 freshwater fish species, many of which are endemic. However, this rich biodiversity is under threat from habitat loss, poaching, and climate change, making conservation efforts crucial.
    </p>
  </div>
);

// Content for the Ecosystems section
const EcosystemsContent = () => (
  <div>
    <h2 className="text-3xl font-bold text-teal-800 mb-4">Diverse and Unique Ecosystems</h2>
    <p className="text-lg text-gray-700 leading-relaxed">
      Myanmar&apos;s landscape is a mosaic of different ecosystems, each with its own unique flora and fauna. These include:
    </p>
    <ul className="list-disc list-inside mt-4 text-lg text-gray-700 leading-relaxed space-y-2">
      <li>**Forests:** Covering a large portion of the country, forests range from wet evergreen to dry deciduous, providing habitats for species like tigers, elephants, and leopards.</li>
      <li>**Freshwater Systems:** Major rivers like the Ayeyarwady (Irrawaddy) and Thanlwin (Salween), along with notable lakes such as Inle Lake and Indawgyi Lake, are home to a significant number of endemic fish species.</li>
      <li>**Coastal and Marine Areas:** With its extensive coastline and the Myeik Archipelago, Myanmar&apos;s marine ecosystems feature coral reefs, mangroves, and seagrass beds that support a variety of marine life, including several species of sea turtles and Irrawaddy dolphins.</li>
    </ul>
  </div>
);

// Content for the Species section
const SpeciesContent = () => {
  const endemicSpecies = [
    {
      name: "Burmese Star Tortoise",
      status: "Critically Endangered",
      description: "This rare tortoise is endemic to the dry forests of central Myanmar. Its population has been decimated by illegal collection for the exotic pet trade and traditional medicine.",
      imageUrl: "https://placehold.co/600x400/94a3b8/FFFFFF?text=Burmese+Star+Tortoise"
    },
    {
      name: "Popa Langur",
      status: "Critically Endangered",
      description: "A species of Old World monkey, the Popa Langur was only officially described in 2020. It is found on the isolated volcanic Mount Popa and surrounding areas, with a population estimated at only around 200-260 individuals.",
      imageUrl: "https://placehold.co/600x400/94a3b8/FFFFFF?text=Popa+Langur"
    },
    {
      name: "White-browed Nuthatch",
      status: "Endangered",
      description: "An endemic bird species found only in the high-altitude oak groves of Nat Ma Taung (Mount Victoria). Its habitat is under threat from fire and human pressure.",
      imageUrl: "https://placehold.co/600x400/94a3b8/FFFFFF?text=White-browed+Nuthatch"
    },
    {
      name: "Hooded Treepie",
      status: "Vulnerable",
      description: "This bird is endemic to Myanmar and is found in subtropical or tropical moist lowland forests. It is threatened by habitat loss.",
      imageUrl: "https://placehold.co/600x400/94a3b8/FFFFFF?text=Hooded+Treepie"
    },
  ];

  const threatenedSpecies = [
    {
      name: "Indochinese Tiger",
      status: "Endangered",
      description: "A tiger subspecies, once widespread across Southeast Asia, now has small, fragmented populations in Myanmar. It is highly threatened by poaching and habitat loss.",
      imageUrl: "https://placehold.co/600x400/94a3b8/FFFFFF?text=Indochinese+Tiger"
    },
    {
      name: "Asian Elephant",
      status: "Endangered",
      description: "Myanmar holds one of the largest populations of Asian elephants, but they are severely threatened by human-elephant conflict, poaching for ivory, and habitat destruction.",
      imageUrl: "https://placehold.co/600x400/94a3b8/FFFFFF?text=Asian+Elephant"
    },
    {
      name: "Dhole (Asiatic Wild Dog)",
      status: "Endangered",
      description: "A highly social canid that lives in packs. Dholes are facing a significant population decline due to habitat loss, prey depletion, and disease from domestic animals.",
      imageUrl: "https://placehold.co/600x400/94a3b8/FFFFFF?text=Dhole"
    },
    {
      name: "Gaur (Indian Bison)",
      status: "Vulnerable",
      description: "The gaur is the largest species of wild cattle and is found in the forests of Myanmar. It is threatened by poaching, habitat loss, and disease from domestic livestock.",
      imageUrl: "https://placehold.co/600x400/94a3b8/FFFFFF?text=Gaur"
    }
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold text-teal-800 mb-4">Endemic and Threatened Species</h2>
      <p className="text-lg text-gray-700 leading-relaxed">
        Myanmar&apos;s unique ecosystems support many endemic and threatened species. Click on a species card to learn more.
      </p>

      <h3 className="text-2xl font-semibold text-teal-700 mt-6 mb-4">Endemic Species:</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {endemicSpecies.map((species, index) => (
          <SpeciesCard key={index} species={species} />
        ))}
      </div>

      <h3 className="text-2xl font-semibold text-teal-700 mt-10 mb-4">Globally Threatened Species:</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {threatenedSpecies.map((species, index) => (
          <SpeciesCard key={index} species={species} />
        ))}
      </div>
    </div>
  );
};

// Content for the Key Areas section
const KeyAreasContent = () => {
  const keyAreas = [
    {
      name: "Gulf of Mottama",
      description: "This is a confirmed Key Biodiversity Area known for its critical habitats for migratory birds, including the critically endangered Spoon-billed Sandpiper.",
      mapUrl: "https://www.google.com/maps/place/Gulf+of+Mottama"
    },
    {
      name: "Myeik Archipelago",
      description: "Located along the southern coastline, this area is a biologically rich seascape with a diverse range of marine life, including coral reefs, sea turtles, and dolphins.",
      mapUrl: "https://www.google.com/maps/place/Myeik+Archipelago"
    },
    {
      name: "Nat Ma Taung National Park",
      description: "This national park is home to the endemic White-browed Nuthatch and other high-altitude species. The park&apos;s diverse habitats are crucial for conservation.",
      mapUrl: "https://www.google.com/maps/place/Nat+Ma+Taung+National+Park"
    },
    {
      name: "Mahamyaing Wildlife Sanctuary",
      description: "A large sanctuary in the country&apos;s central region, Mahamyaing is an important habitat for several globally threatened mammals, including the Asian Elephant and Eastern Hoolock Gibbon.",
      mapUrl: "https://www.google.com/maps/place/Mahamyaing+Wildlife+Sanctuary"
    },
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold text-teal-800 mb-4">Key Biodiversity Areas (KBAs)</h2>
      <p className="text-lg text-gray-700 leading-relaxed">
        Myanmar has numerous Key Biodiversity Areas (KBAs) that are vital for preserving its unique flora and fauna. These are some of the most notable locations.
      </p>
      
      <div className="mt-6 space-y-4">
        {keyAreas.map((area, index) => (
          <KeyAreaCard key={index} area={area} />
        ))}
      </div>
    </div>
  );
};

// Content for the Conservation section
const ConservationContent = () => (
  <div>
    <h2 className="text-3xl font-bold text-teal-800 mb-4">Conservation Efforts and Challenges</h2>
    <p className="text-lg text-gray-700 leading-relaxed">
      Conservation in Myanmar is a critical and ongoing process, facing challenges from habitat loss, illegal wildlife trade, and increasing human pressure.
    </p>
    <h3 className="text-2xl font-semibold text-teal-700 mt-6 mb-2">Protected Areas:</h3>
    <ul className="list-disc list-inside mt-4 text-lg text-gray-700 leading-relaxed space-y-2">
      <li>**Key Biodiversity Areas (KBAs):** Myanmar has identified 132 KBAs and 57 Important Bird and Biodiversity Areas (IBAs) to prioritize conservation efforts.</li>
      <li>**National Parks and Wildlife Sanctuaries:** The country has a network of protected areas, although their effectiveness can be limited by lack of resources and enforcement.</li>
    </ul>
    <h3 className="text-2xl font-semibold text-teal-700 mt-6 mb-2">Conservation Strategies:</h3>
    <p className="text-lg text-gray-700 leading-relaxed">
      Efforts are focused on a National Biodiversity Strategy and Action Plan (NBSAP), which aims to increase the coverage of protected areas and strengthen community participation. Urgent measures such as law enforcement, increased patrolling, and public education are needed to combat the decline of wildlife.
    </p>
  </div>
);


export default function App() {
  const [activeTab, setActiveTab] = useState('Overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'Overview':
        return <OverviewContent />;
      case 'Ecosystems':
        return <EcosystemsContent />;
      case 'Species':
        return <SpeciesContent />;
      case 'KeyAreas':
        return <KeyAreasContent />;
      case 'Conservation':
        return <ConservationContent />;
      default:
        return <OverviewContent />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-100 font-sans text-gray-800 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto bg-white/70 backdrop-blur-md rounded-3xl shadow-2xl p-6 sm:p-10">
        <header className="mb-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-teal-800 drop-shadow-md">
            Myanmar Biodiversity Portal
          </h1>
          <p className="mt-2 text-lg sm:text-xl text-gray-600">
            Exploring the rich ecosystems and unique species of Burma
          </p>
        </header>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-8">
          <TabButton icon={<Layers size={20} />} title="Overview" active={activeTab === 'Overview'} onClick={() => setActiveTab('Overview')} />
          <TabButton icon={<Sprout size={20} />} title="Ecosystems" active={activeTab === 'Ecosystems'} onClick={() => setActiveTab('Ecosystems')} />
          <TabButton icon={<Leaf size={20} />} title="Species" active={activeTab === 'Species'} onClick={() => setActiveTab('Species')} />
          <TabButton icon={<MapPin size={20} />} title="Key Areas" active={activeTab === 'KeyAreas'} onClick={() => setActiveTab('KeyAreas')} />
          <TabButton icon={<HeartHandshake size={20} />} title="Conservation" active={activeTab === 'Conservation'} onClick={() => setActiveTab('Conservation')} />
        </div>

        {/* Dynamic Content Section */}
        <main className="p-4 sm:p-8 bg-white rounded-2xl shadow-inner">
          {renderContent()}
        </main>
        
      </div>
    </div>
  );
}
