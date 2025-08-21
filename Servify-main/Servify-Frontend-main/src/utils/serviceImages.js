// Maps service names to local or external image URLs for unique service display
// Add or update mappings as new images/assets are added

const serviceImages = {
  // Women's Salon & Spa
  'Hair Cut': 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=400&q=80',
  'Hair Coloring': 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
  'Facial': 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
  'Manicure': 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',

  // Men's Salon & Spa
  'Shaving': 'https://images.unsplash.com/photo-1519415943484-cfb9a4a4b6e9?auto=format&fit=crop&w=400&q=80',
  'Beard Trim': 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80',
  'Hair Styling': 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=400&q=80',
  'Massage': 'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?auto=format&fit=crop&w=400&q=80',

  // Home Cleaning
  'Sofa Cleaning': 'https://images.unsplash.com/photo-1507662228758-08d030c4820b?auto=format&fit=crop&w=400&q=80',
  'Carpet Cleaning': 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
  'Bathroom Cleaning': 'https://images.unsplash.com/photo-1508873699372-7aeab60b44c9?auto=format&fit=crop&w=400&q=80',
  'Kitchen Cleaning': 'https://images.unsplash.com/photo-1465101178521-c1a9136a3d41?auto=format&fit=crop&w=400&q=80',

  // Appliance Repair
  'AC Repair': 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
  'Washing Machine Repair': 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80',
  'Refrigerator Repair': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  'Microwave Repair': 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80',

  // Default fallback
  'default': 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
};

export default serviceImages;
