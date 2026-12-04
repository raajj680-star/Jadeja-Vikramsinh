import { Product } from '../types';

// Real generated high-definition visual assets
import activatedCarbonImg from '../assets/images/activated_carbon_1787734795382.jpg';
import woodCharcoalImg from '../assets/images/wood_charcoal_1787734814773.jpg';
import firewoodImg from '../assets/images/firewood_1787734832058.jpg';
import carbonMicroImg from '../assets/images/annotation_carbon.png';
import heroFacilityImg from '../assets/images/mrs1122.png';
import plantFacilityImg from '../assets/images/mrs1122.png';
import companyPlantImg from '../assets/images/company_plant_chatgpt.png';

export {
  heroFacilityImg,
  plantFacilityImg,
  companyPlantImg,
  carbonMicroImg,
  activatedCarbonImg,
  woodCharcoalImg,
  firewoodImg,
};

export const PRODUCTS: Product[] = [
  {
    id: 'prod-01',
    slug: 'activated-carbon-powder',
    name: 'Activated Carbon Powder',
    subtitle: 'High Surface Area Microporous Adsorbent',
    shortDescription: 'Premium grade activated carbon designed for demanding industrial and commercial applications.',
    fullDescription: 'Apex Activated Carbon Powder is manufactured with state-of-the-art steam activation technology resulting in exceptional internal pore structure, rapid adsorption kinetics, and high purity. Specifically formulated for decolorization, chemical purification, effluent treatment, and potable water filtration.',
    price: '₹110 / Kg',
    image: activatedCarbonImg,
    grade: 'Industrial & Pharmaceutical Grade',
    specifications: [
      { label: 'Form', value: 'Powder (PAC)' },
      { label: 'Packaging Detail', value: '30 Kg HDPE Bag' },
      { label: 'CAS Number', value: '100' },
      { label: 'Type', value: 'Coal & Wood Carbon' },
      { label: 'Colour', value: 'Black' },
      { label: 'Mesh Size', value: '200' },
      { label: 'Purity', value: '99%' },
      { label: 'Moisture', value: 'Less than 5%' }
    ],
    minOrderQuantity: '500 Kg',
    applications: [
      'Industrial Effluent Water Treatment (ETP/STP)',
      'Chemical & Pharmaceutical Intermediate Purification',
      'Food & Beverage Decolorization',
      'Edible Oil & Sugar Refining',
      'Catalyst Support & Flue Gas Cleaning'
    ],
    packaging: [
      '30 Kg HDPE Bag with Inner Liner'
    ],
    keyFeatures: [
      'High Methylene Blue & Iodine adsorption value',
      'Low ash content and minimal heavy metal trace',
      'Rapid kinetics with ultra-fine uniform mesh',
      'Consistent batch-to-batch chemical stability'
    ]
  },
  {
    id: 'prod-02',
    slug: 'wood-charcoal',
    name: 'Wood Charcoal',
    subtitle: 'High-Density Pure Hardwood Lump Charcoal',
    shortDescription: 'High-grade raw wood charcoal for industrial and commercial applications.',
    fullDescription: 'Carefully carbonized from selected dense hardwood species in Gujarat, Apex Wood Charcoal delivers sustained high calorific value, clean smokeless burning, and low moisture. Ideal for industrial furnaces, metallurgy, smithy, activated carbon feedstocks, and commercial applications.',
    price: '₹30 / Kg',
    image: woodCharcoalImg,
    grade: 'Commercial / Industrial Hardwood Lump',
    meshSize: '20mm – 100mm Lump Size',
    moisture: '< 4%',
    carbonContent: '> 78% Fixed Carbon',
    minOrderQuantity: '1,000 Kg (1 Ton)',
    applications: [
      'Industrial Metallurgy & Smelting Reduction',
      'Foundry, Forging & Metal Smithy Operations',
      'Feedstock for Activated Carbon Processing',
      'Commercial Heating & Thermal Fuel',
      'Agricultural Soil Amendment (Biochar formulation)'
    ],
    packaging: [
      '30 Kg / 40 Kg Gunny / Polypropylene Bags',
      'Loose Bulk Truckloads (10 - 25 Metric Tons)'
    ],
    keyFeatures: [
      'High fixed carbon with minimal spark emission',
      'Long-lasting uniform burning temperature',
      'Low volatile matter and negligible sulfur content',
      'Solid chunk density with minimal breakage fines'
    ]
  },
  {
    id: 'prod-03',
    slug: 'industrial-firewood',
    name: 'Industrial Firewood',
    subtitle: 'Seasoned Hardwood Biomass Fuel',
    shortDescription: 'Reliable industrial firewood supplied for commercial and process requirements.',
    fullDescription: 'Seasoned, split, and consistently sized hardwood logs sourced sustainably in the Kachchh region. Engineered to provide steady boiler combustion, high thermal efficiency, and minimal residue for manufacturing boilers, brick kilns, and thermal heat plants.',
    price: '₹6 / Kg',
    image: firewoodImg,
    grade: 'Industrial Seasoned Hardwood Logs',
    meshSize: '2 to 4 Feet Cut Lengths (Customizable)',
    moisture: '< 15% (Air Dried & Seasoned)',
    carbonContent: 'Natural Hardwood Biomass',
    minOrderQuantity: '5,000 Kg (5 Metric Tons)',
    applications: [
      'Industrial Steam Boilers & Thermic Fluid Heaters',
      'Ceramic & Brick Kiln Firing',
      'Textile Processing Thermal Utilities',
      'Chemical & Dye Manufacturing Boilers',
      'Agricultural Produce Drying & Processing Units'
    ],
    packaging: [
      'Loose Ton-Weight Truckload / Trailer Supply',
      'Bundled Hardwood Pallets on request'
    ],
    keyFeatures: [
      'High thermal heat output with sustained burn duration',
      'Well-seasoned with low moisture for rapid ignition',
      'Uniform sizing for easy mechanical or manual feeding',
      'Dependable high-volume daily fleet dispatch'
    ]
  }
];

export const COMPANY_STATS = [
  { value: '8+ Years', label: 'Manufacturing Experience', detail: 'Serving B2B industries across India' },
  { value: '99%', label: 'Premium Grade Purity', detail: 'Rigorous laboratory quality standards' },
  { value: '200+ Mesh', label: 'Activated Carbon Fineness', detail: 'Optimized internal surface area' },
  { value: '100%', label: 'Quality Inspected', detail: 'Certified batch-by-batch consistency' }
];

export const QUALITY_PILLARS = [
  {
    title: 'Quality',
    description: 'Every batch undergoes rigorous quality checks for surface area, moisture, fixed carbon, and particle size integrity.',
    iconName: 'ShieldCheck'
  },
  {
    title: 'Consistency',
    description: 'Standardized carbonization and steam activation processes guarantee uniform thermal and adsorption performance year-round.',
    iconName: 'Layers'
  },
  {
    title: 'Reliability',
    description: 'Robust supply chain located in Kachchh with immediate highway and multi-port connectivity for non-stop industrial delivery.',
    iconName: 'Truck'
  },
  {
    title: 'B2B Partnership',
    description: 'Long-term contracts, custom packaging, flexible logistics, and dedicated account managers for industrial manufacturers.',
    iconName: 'Handshake'
  }
];
