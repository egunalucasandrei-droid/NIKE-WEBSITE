import React, { useState, useEffect, useContext, createContext, useMemo } from 'react';
import { ShoppingBag, Search, Menu, X, User, ArrowRight, Trash2, ChevronRight, Check } from 'lucide-react';
import nikeVideo from './vids/nike-video.mp4';

// ============================================================================
// FOLDER STRUCTURE MAPPING & SETUP
// When extracting to your local project, use this structure:
// /src
//   /components
//      Navbar.jsx, Footer.jsx, ProductCard.jsx, CartItem.jsx
//   /pages
//      Home.jsx, ProductList.jsx, ProductDetail.jsx, Cart.jsx, Checkout.jsx, Auth.jsx
//   /context
//      AppContext.jsx
//   App.jsx
// ============================================================================

// --- /src/context/AppContext.jsx ---
const AppContext = createContext();

const AppProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [currentRoute, setCurrentRoute] = useState({ path: 'home', params: {} });
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Custom Router Navigation (Replace with react-router-dom locally)
  const navigate = (path, params = {}) => {
    window.scrollTo(0, 0);
    setCurrentRoute({ path, params });
    setIsMenuOpen(false);
  };

  const addToCart = (product, size, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id && item.size === size);
      if (existing) {
        return prev.map(item => 
          item === existing ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { product, size, quantity }];
    });
  };

  const removeFromCart = (productId, size) => {
    setCart(prev => prev.filter(item => !(item.product.id === productId && item.size === size)));
  };

  const updateQuantity = (productId, size, quantity) => {
    if (quantity < 1) return;
    setCart(prev => prev.map(item => 
      (item.product.id === productId && item.size === size) ? { ...item, quantity } : item
    ));
  };

  const cartTotal = cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  const cartItemCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <AppContext.Provider value={{
      cart, addToCart, removeFromCart, updateQuantity, cartTotal, cartItemCount,
      user, setUser,
      currentRoute, navigate,
      isMenuOpen, setIsMenuOpen
    }}>
      {children}
    </AppContext.Provider>
  );
};

// --- MOCK DATA & API (Simulates your Express/MongoDB backend) ---
const MOCK_PRODUCTS = [
  // MEN
  {
    id: 1,
    name: "Nike Air Force 1 '07",
    category: "Men",
    price: 115,
    image: "https://cdn-images.farfetch-contents.com/19/30/28/51/19302851_42366108_1000.jpg",
    description: "Classic white leather with timeless Nike style.",
    sizes: [7,8,9,10,11,12],
    isFeatured: true
  },
  {
    id: 2,
    name: "Nike Dunk Low Retro Panda",
    category: "Men",
    price: 110,
    image: "https://cdn-images.farfetch-contents.com/16/40/35/69/16403569_31752432_1000.jpg",
    description: "Iconic black and white Dunk for everyday wear.",
    sizes: [8,9,10,11],
    isFeatured: true
  },
  {
    id: 3,
    name: "Air Jordan 1 Mid",
    category: "Men",
    price: 125,
    image: "https://cdn-images.farfetch-contents.com/13/55/57/09/13555709_21559085_1000.jpg",
    description: "Basketball heritage with street style.",
    sizes: [9,10,11,12],
    isFeatured: true
  },
  {
    id: 4,
    name: "Nike Air Max 90",
    category: "Men",
    price: 140,
    image: "https://cdn-images.farfetch-contents.com/14/47/58/54/14475854_21477030_1000.jpg",
    description: "Legendary Air Max comfort and design.",
    sizes: [8,9,10,11],
    isFeatured: false
  },

  // WOMEN
  {
    id: 5,
    name: "Nike Air Force 1 Shadow",
    category: "Women",
    price: 120,
    image: "https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/odhlk8ksqmstmdcjjyn0/W+AF1+SHADOW.png",
    description: "Bold layered design for women.",
    sizes: [5,6,7,8],
    isFeatured: true
  },
  {
    id: 6,
    name: "Nike Dunk Low Women",
    category: "Women",
    price: 110,
    image: "https://shoenami.com.ph/cdn/shop/files/DD1503-118.jpg?v=1689153567&width=800",
    description: "Stylish everyday sneaker for women.",
    sizes: [5,6,7,8,9],
    isFeatured: true
  },
  {
    id: 7,
    name: "Nike Blazer Mid '77 Women",
    category: "Women",
    price: 105,
    image: "https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/9af9bf83-f7ab-429b-adc6-16fd7dae0db8/W+BLAZER+MID+%2777.png",
    description: "Vintage basketball look.",
    sizes: [6,7,8],
    isFeatured: false
  },

  // RUNNING
  {
    id: 8,
    name: "Nike ZoomX Vaporfly NEXT%",
    category: "Running",
    price: 250,
    image: "https://cdn-images.farfetch-contents.com/19/82/10/94/19821094_44445105_1000.jpg",
    description: "Elite racing shoe built for speed.",
    sizes: [7,8,9,10,11],
    isFeatured: true
  },
  {
    id: 9,
    name: "Nike Pegasus 40",
    category: "Running",
    price: 130,
    image: "https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/1abaae51-d7c4-4ca6-8e2b-8133b90d168b/AIR+ZOOM+PEGASUS+40.png",
    description: "Reliable daily trainer.",
    sizes: [7,8,9,10],
    isFeatured: false
  },
  {
    id: 10,
    name: "Nike React Infinity Run",
    category: "Running",
    price: 160,
    image: "https://cdn-images.farfetch-contents.com/19/66/60/67/19666067_43915256_1000.jpg",
    description: "Smooth and stable running experience.",
    sizes: [7,8,9],
    isFeatured: true
  },

  // KIDS
  {
    id: 11,
    name: "Nike Dunk Low Kids",
    category: "Kids",
    price: 95,
    image: "https://cdn-images.farfetch-contents.com/17/14/13/11/17141311_34974156_1000.jpg",
    description: "Classic Dunk made for kids.",
    sizes: [1,2,3,4,5],
    isFeatured: true
  },
  {
    id: 12,
    name: "Nike Air Force 1 Kids",
    category: "Kids",
    price: 100,
    image: "https://cdn-images.farfetch-contents.com/21/68/74/12/21687412_51590030_1000.jpg",
    description: "Everyday comfort for young feet.",
    sizes: [1,2,3,4,5],
    isFeatured: true
  },
  {
    id: 13,
    name: "Nike Star Runner Kids",
    category: "Kids",
    price: 75,
    image: "https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/a42f6eb6-1e78-4b12-adfa-43e3befcd812/NIKE+STAR+RUNNER+3+%28PSV%29.png",
    description: "Lightweight running shoe for kids.",
    sizes: [1,2,3,4],
    isFeatured: false
  }
];

const mockApi = {
  getProducts: () => new Promise(resolve => setTimeout(() => resolve(MOCK_PRODUCTS), 600)),
  getProduct: (id) => new Promise(resolve => setTimeout(() => resolve(MOCK_PRODUCTS.find(p => p.id === parseInt(id))), 400)),
  login: (email, pass) => new Promise((resolve, reject) => setTimeout(() => {
    if(email === 'test@nike.com' && pass === 'password') resolve({ name: 'Demo User', email });
    else reject(new Error('Invalid credentials. Use test@nike.com / password'));
  }, 800))
};


// --- /src/components/Navbar.jsx ---
const Navbar = () => {
  const { cartItemCount, navigate, isMenuOpen, setIsMenuOpen, user, setUser } = useContext(AppContext);

  return (
    <nav className="fixed w-full bg-white z-50 transition-all duration-300 border-b border-gray-100">
      {/* Top utility bar */}
      <div className="bg-[#f5f5f5] text-[#111] text-xs py-2 px-6 flex justify-between items-center md:flex font-medium">
        <div>Jordan</div>
        <div className="flex space-x-4">
          <button className="hover:text-gray-500 transition">Find a Store</button>
          <span>|</span>
          <button className="hover:text-gray-500 transition">Help</button>
          <span>|</span>
          {user ? (
             <div className="flex gap-4">
               <span>Hi, {user.name}</span>
               <button onClick={() => setUser(null)} className="hover:text-gray-500 transition">Sign Out</button>
             </div>
          ) : (
            <button onClick={() => navigate('auth')} className="hover:text-gray-500 transition">Sign In</button>
          )}
        </div>
      </div>

      {/* Main Navbar */}
      <div className="flex justify-between items-center px-6 py-4 md:px-10">
        {/* Logo */}
        <div 
          className="cursor-pointer font-black italic text-3xl tracking-tighter hover:opacity-70 transition"
          onClick={() => navigate('home')}
        >
          NIKE
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8 font-medium text-[15px]">
          <button onClick={() => navigate('products')} className="hover:text-gray-500 transition-colors border-b-2 border-transparent hover:border-black pb-1">New & Featured</button>
          <button onClick={() => navigate('products', { category: 'Men' })} className="hover:text-gray-500 transition-colors border-b-2 border-transparent hover:border-black pb-1">Men</button>
          <button onClick={() => navigate('products', { category: 'Women' })} className="hover:text-gray-500 transition-colors border-b-2 border-transparent hover:border-black pb-1">Women</button>
          <button onClick={() => navigate('products', { category: 'Kids' })} className="hover:text-gray-500 transition-colors border-b-2 border-transparent hover:border-black pb-1">Kids</button>
          <button onClick={() => navigate('products')} className="hover:text-gray-500 transition-colors border-b-2 border-transparent hover:border-black pb-1">Sale</button>
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-5">
          <div className="hidden md:flex items-center bg-[#f5f5f5] rounded-full px-4 py-2 hover:bg-[#ebebeb] transition-colors cursor-pointer group">
            <Search className="w-4 h-4 text-gray-500 group-hover:text-black" />
            <input 
              type="text" 
              placeholder="Search" 
              className="bg-transparent border-none outline-none text-sm ml-2 w-24 group-hover:w-32 transition-all duration-300"
              onKeyDown={(e) => e.key === 'Enter' && navigate('products', { search: e.target.value })}
            />
          </div>
          
          <button onClick={() => navigate('auth')} className="md:hidden">
            <User className="w-6 h-6 hover:text-gray-500 transition" />
          </button>
          
          <button onClick={() => navigate('cart')} className="relative p-1 hover:bg-gray-100 rounded-full transition">
            <ShoppingBag className="w-6 h-6" />
            {cartItemCount > 0 && (
              <span className="absolute top-0 right-0 bg-[#111] text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center translate-x-1 -translate-y-1">
                {cartItemCount}
              </span>
            )}
          </button>
          
          <button className="md:hidden p-1" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 top-18 bg-white z-40 overflow-y-auto px-6 py-8 flex flex-col space-y-6 text-2xl font-medium animate-in slide-in-from-right">
          <button onClick={() => navigate('products')} className="text-left flex justify-between items-center group">
            New & Featured <ChevronRight className="text-gray-400 group-hover:text-black transition" />
          </button>
          <button onClick={() => navigate('products', { category: 'Men' })} className="text-left flex justify-between items-center group">
            Men <ChevronRight className="text-gray-400 group-hover:text-black transition" />
          </button>
          <button onClick={() => navigate('products', { category: 'Women' })} className="text-left flex justify-between items-center group">
            Women <ChevronRight className="text-gray-400 group-hover:text-black transition" />
          </button>
          <button onClick={() => navigate('products', { category: 'Kids' })} className="text-left flex justify-between items-center group">
            Kids <ChevronRight className="text-gray-400 group-hover:text-black transition" />
          </button>
        </div>
      )}
    </nav>
  );
};

// --- /src/components/Footer.jsx ---
const Footer = () => (
  <footer className="bg-[#111] text-white pt-16 pb-8 px-6 md:px-10 mt-20">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
      <div className="flex flex-col space-y-3 uppercase font-bold text-sm tracking-wider">
        <a href="#" className="hover:text-gray-400 transition">Find a Store</a>
        <a href="#" className="hover:text-gray-400 transition">Become a Member</a>
        <a href="#" className="hover:text-gray-400 transition">Sign Up for Email</a>
        <a href="#" className="hover:text-gray-400 transition">Send Us Feedback</a>
      </div>
      <div className="flex flex-col space-y-3">
        <h4 className="uppercase font-bold text-sm tracking-wider mb-2">Get Help</h4>
        <a href="#" className="text-gray-400 text-sm hover:text-white transition">Order Status</a>
        <a href="#" className="text-gray-400 text-sm hover:text-white transition">Delivery</a>
        <a href="#" className="text-gray-400 text-sm hover:text-white transition">Returns</a>
        <a href="#" className="text-gray-400 text-sm hover:text-white transition">Payment Options</a>
      </div>
      <div className="flex flex-col space-y-3">
        <h4 className="uppercase font-bold text-sm tracking-wider mb-2">About Nike</h4>
        <a href="#" className="text-gray-400 text-sm hover:text-white transition">News</a>
        <a href="#" className="text-gray-400 text-sm hover:text-white transition">Careers</a>
        <a href="#" className="text-gray-400 text-sm hover:text-white transition">Investors</a>
        <a href="#" className="text-gray-400 text-sm hover:text-white transition">Sustainability</a>
      </div>
      <div className="flex justify-start md:justify-end space-x-4">
        {/* Social Icons Placeholder */}
        <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-500 cursor-pointer transition">X</div>
        <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-500 cursor-pointer transition">F</div>
        <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-500 cursor-pointer transition">I</div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
      <div className="mb-4 md:mb-0">
        &copy; {new Date().getFullYear()} Nike, Inc. All Rights Reserved
      </div>
      <div className="flex space-x-6">
        <a href="#" className="hover:text-white transition">Guides</a>
        <a href="#" className="hover:text-white transition">Terms of Sale</a>
        <a href="#" className="hover:text-white transition">Terms of Use</a>
        <a href="#" className="hover:text-white transition">Privacy Policy</a>
      </div>
    </div>
  </footer>
);

// --- /src/components/ProductCard.jsx ---
const ProductCard = ({ product }) => {
  const { navigate } = useContext(AppContext);
  return (
    <div 
      className="group cursor-pointer flex flex-col gap-2"
      onClick={() => navigate('product', { id: product.id })}
    >
      <div className="bg-[#f6f6f6] aspect-square overflow-hidden mb-2 relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
        />
      </div>
      <div>
        <h3 className="font-medium text-[16px] text-[#111]">{product.name}</h3>
        <p className="text-[#757575] text-[15px]">{product.category}</p>
        <p className="font-medium text-[16px] text-[#111] mt-1">${product.price}</p>
      </div>
    </div>
  );
};

// --- /src/pages/Home.jsx ---
const Home = () => {
  const { navigate } = useContext(AppContext);
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    mockApi.getProducts().then(res => {
      setFeatured(res.filter(p => p.isFeatured));
      setLoading(false);
    });
  }, []);

  return (
    <div className="animate-in fade-in duration-500 pt-26">
      {/* Hero Section */}
      <div className="px-6 md:px-10 mb-16">
        <div className="w-full h-[60vh] md:h-[80vh] relative bg-[#f5f5f5] overflow-hidden group">
          <img 
            src="https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute bottom-10 left-6 md:left-14 text-white max-w-2xl">
            <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-4 leading-none text-shadow-sm">
              Feel the <br/> Unreal
            </h1>
            <p className="text-lg md:text-xl font-medium mb-6">Experience the latest innovation in comfort and style.</p>
            <button 
              onClick={() => navigate('products')}
              className="bg-white text-black px-8 py-3.5 rounded-full font-medium hover:bg-gray-200 transition-colors"
            >
              Shop Now
            </button>
          </div>
        </div>
      </div>

      {/* Featured Section */}
      <div className="max-w-350 mx-auto px-6 md:px-10 mb-20">
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-medium">Trending Now</h2>
          <button 
            onClick={() => navigate('products')}
            className="flex items-center text-[15px] font-medium hover:text-gray-500 transition"
          >
            Shop All <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>
        
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[1, 2, 3].map(n => (
              <div key={n} className="animate-pulse bg-gray-200 aspect-square"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {featured.slice(0,3).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      {/* Categories Promo */}
      <div className="max-w-350 mx-auto px-6 md:px-10 mb-20">
  <h2 className="text-2xl font-medium mb-6">The Essentials</h2>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
    {[
      {
        name: "Men",
        image: "https://cdn-images.farfetch-contents.com/13/55/57/09/13555709_21559085_1000.jpg"
      },
      {
        name: "Women",
        image: "https://shoenami.com.ph/cdn/shop/files/DD1503-118.jpg?v=1689153567&width=800"
      },
      {
        name: "Kids",
        image: "https://cdn-images.farfetch-contents.com/21/68/74/12/21687412_51590030_1000.jpg"
      }
    ].map(cat => (
      <div 
        key={cat.name}
        className="relative aspect-4/5 cursor-pointer group overflow-hidden"
        onClick={() => navigate('products', { category: cat.name })}
      >
        <img 
          src={cat.image}
          alt={cat.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent"></div>

        {/* Button */}
        <div className="absolute bottom-8 left-8">
          <span className="bg-white text-black px-6 py-2.5 rounded-full font-medium hover:bg-gray-200 transition">
            {cat.name}'s
                  </span>
                </div>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
};

// --- /src/pages/ProductList.jsx ---
const ProductList = () => {
  const { currentRoute, navigate } = useContext(AppContext);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const categoryFilter = currentRoute.params.category;
  const searchFilter = currentRoute.params.search;

  useEffect(() => {
    setLoading(true);
    mockApi.getProducts().then(res => {
      let filtered = res;
      if (categoryFilter) {
        filtered = res.filter(p => p.category.includes(categoryFilter));
      }
      if (searchFilter) {
        filtered = res.filter(p => p.name.toLowerCase().includes(searchFilter.toLowerCase()));
      }
      setProducts(filtered);
      setLoading(false);
    });
  }, [categoryFilter, searchFilter]);

  return (
    <div className="pt-35 px-6 md:px-10 max-w-350 mx-auto min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-baseline mb-8">
        <h1 className="text-3xl font-medium mb-4 md:mb-0">
          {searchFilter ? `Search Results for "${searchFilter}"` : categoryFilter ? `${categoryFilter}'s Shoes` : 'All Shoes'}
          <span className="text-gray-500 text-lg ml-3">({products.length})</span>
        </h1>
        <div className="flex space-x-4 overflow-x-auto pb-2 w-full md:w-auto hide-scrollbar">
           {['All', 'Men', 'Women', 'Kids'].map(cat => (
             <button 
                key={cat}
                onClick={() => navigate('products', cat === 'All' ? {} : { category: cat })}
                className={`whitespace-nowrap px-5 py-1.5 rounded-full border transition-colors ${
                  (categoryFilter === cat) || (!categoryFilter && cat === 'All') 
                    ? 'border-black bg-black text-white' 
                    : 'border-gray-300 hover:border-black'
                }`}
             >
               {cat}
             </button>
           ))}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1,2,3,4,5,6].map(n => (
            <div key={n} className="animate-pulse flex flex-col gap-2">
              <div className="bg-gray-200 aspect-square"></div>
              <div className="h-4 bg-gray-200 w-3/4"></div>
              <div className="h-4 bg-gray-200 w-1/2"></div>
            </div>
          ))}
        </div>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 gap-y-12">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <h2 className="text-2xl font-medium text-gray-500">No products found.</h2>
          <button 
            onClick={() => navigate('products')}
            className="mt-6 underline font-medium hover:text-gray-600"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

// --- /src/pages/ProductDetail.jsx ---
const ProductDetail = () => {
  const { currentRoute, addToCart, navigate } = useContext(AppContext);
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [loading, setLoading] = useState(true);
  const [addedMessage, setAddedMessage] = useState(false);

  useEffect(() => {
    mockApi.getProduct(currentRoute.params.id).then(res => {
      setProduct(res);
      setLoading(false);
    });
  }, [currentRoute.params.id]);

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size.");
      return;
    }
    addToCart(product, selectedSize);
    setAddedMessage(true);
    setTimeout(() => setAddedMessage(false), 3000);
  };

  if (loading) return <div className="pt-40 text-center text-xl min-h-screen">Loading...</div>;
  if (!product) return <div className="pt-40 text-center text-xl min-h-screen">Product not found.</div>;

  return (
    <div className="pt-30 px-6 md:px-10 max-w-300 mx-auto min-h-screen flex flex-col md:flex-row gap-12 lg:gap-20">
      {/* Images */}
      <div className="w-full md:w-3/5 grid grid-cols-2 gap-2">
         <img src={product.image} alt={product.name} className="col-span-2 w-full h-auto object-cover bg-gray-100 rounded-lg" />
         <img src={product.image} alt="Detail 1" className="w-full h-auto object-cover bg-gray-100 rounded-lg opacity-80" />
         <img src={product.image} alt="Detail 2" className="w-full h-auto object-cover bg-gray-100 rounded-lg opacity-80" />
      </div>

      {/* Details */}
      <div className="w-full md:w-2/5 flex flex-col mt-4 md:mt-0 sticky top-30 h-fit">
        <h1 className="text-3xl font-medium mb-1">{product.name}</h1>
        <p className="text-lg text-gray-600 mb-4">{product.category}</p>
        <p className="text-2xl font-medium mb-8">${product.price}</p>

        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <span className="font-medium text-[16px]">Select Size</span>
            <span className="text-gray-500 cursor-pointer hover:text-black">Size Guide</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {product.sizes.map(size => (
              <button 
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`py-3.5 border rounded-md transition-all ${
                  selectedSize === size 
                    ? 'border-black bg-black text-white' 
                    : 'border-gray-300 hover:border-black'
                }`}
              >
                US {size}
              </button>
            ))}
          </div>
        </div>

        <button 
          onClick={handleAddToCart}
          className="w-full bg-[#111] text-white py-4 rounded-full font-medium text-lg hover:bg-gray-800 transition mb-4 relative overflow-hidden"
        >
          {addedMessage ? (
            <span className="flex items-center justify-center animate-in zoom-in duration-300">
              <Check className="mr-2" /> Added to Bag
            </span>
          ) : 'Add to Bag'}
        </button>

        <button className="w-full bg-white text-[#111] border border-gray-300 py-4 rounded-full font-medium text-lg hover:border-black transition mb-8">
          Favorite
        </button>

        <p className="text-[15px] leading-relaxed text-gray-800">
          {product.description}
        </p>
      </div>
    </div>
  );
};

// --- /src/pages/Cart.jsx ---
const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, navigate } = useContext(AppContext);

  return (
    <div className="pt-35 px-6 md:px-10 max-w-300 mx-auto min-h-screen flex flex-col md:flex-row gap-12">
      <div className="w-full md:w-2/3">
        <h1 className="text-2xl font-medium mb-8">Bag</h1>
        
        {cart.length === 0 ? (
          <div className="py-10 border-t border-gray-200">
            <p className="text-gray-500 mb-6">There are no items in your bag.</p>
            <button onClick={() => navigate('products')} className="bg-black text-white px-6 py-3 rounded-full font-medium">Shop Now</button>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {cart.map((item, idx) => (
              <div key={`${item.product.id}-${item.size}-${idx}`} className="flex gap-4 border-b border-gray-100 pb-6">
                <img src={item.product.image} alt={item.product.name} className="w-24 h-24 object-cover rounded" />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between">
                      <h3 className="font-medium text-[16px]">{item.product.name}</h3>
                      <p className="font-medium">${item.product.price}</p>
                    </div>
                    <p className="text-gray-500 text-[15px]">{item.product.category}</p>
                    <p className="text-gray-500 text-[15px] mt-1">Size: {item.size}</p>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center space-x-2 text-gray-500">
                      <span>Quantity:</span>
                      <select 
                        value={item.quantity} 
                        onChange={(e) => updateQuantity(item.product.id, item.size, parseInt(e.target.value))}
                        className="bg-transparent border-none outline-none cursor-pointer"
                      >
                        {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n}</option>)}
                      </select>
                    </div>
                    <button onClick={() => removeFromCart(item.product.id, item.size)} className="p-1 hover:text-red-500 transition">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="w-full md:w-1/3 mt-8 md:mt-0">
        <div className="bg-[#f9f9f9] p-6 rounded-lg sticky top-35">
          <h2 className="text-xl font-medium mb-6">Summary</h2>
          <div className="flex justify-between mb-3 text-[15px]">
            <span className="text-gray-600">Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-6 text-[15px]">
            <span className="text-gray-600">Estimated Delivery & Handling</span>
            <span>Free</span>
          </div>
          <div className="flex justify-between py-4 border-t border-gray-200 text-[16px] font-medium mb-6">
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <button 
            disabled={cart.length === 0}
            onClick={() => navigate('checkout')}
            className="w-full bg-[#111] text-white py-4 rounded-full font-medium text-[15px] hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

// --- /src/pages/Checkout.jsx ---
const Checkout = () => {
  const { cartTotal, cart, navigate } = useContext(AppContext);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    // Usually this is where you call the backend API
  };

  if (cart.length === 0 && !success) {
     navigate('cart');
     return null;
  }

  if (success) {
    return (
      <div className="pt-40 text-center min-h-screen px-6">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check className="w-10 h-10 text-green-600" />
        </div>
        <h1 className="text-4xl font-medium mb-4">Order Confirmed</h1>
        <p className="text-gray-500 mb-8">Thank you for shopping with Nike. Your order is being processed.</p>
        <button onClick={() => { window.location.reload() }} className="bg-black text-white px-8 py-3 rounded-full font-medium">Continue Shopping</button>
      </div>
    );
  }

  return (
    <div className="pt-35 px-6 md:px-10 max-w-250 mx-auto min-h-screen">
      <h1 className="text-2xl font-medium mb-8 text-center md:text-left">Checkout</h1>
      <div className="flex flex-col-reverse md:flex-row gap-12">
        <form onSubmit={handleSubmit} className="w-full md:w-2/3 space-y-8">
          {/* Shipping */}
          <div>
            <h2 className="text-xl font-medium mb-4">Shipping Options</h2>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <input type="text" placeholder="First Name" required className="border p-3 rounded-md w-full focus:outline-black" />
              <input type="text" placeholder="Last Name" required className="border p-3 rounded-md w-full focus:outline-black" />
            </div>
            <input type="text" placeholder="Address Line 1" required className="border p-3 rounded-md w-full mb-4 focus:outline-black" />
            <div className="grid grid-cols-2 gap-4 mb-4">
              <input type="text" placeholder="City" required className="border p-3 rounded-md w-full focus:outline-black" />
              <input type="text" placeholder="Postal Code" required className="border p-3 rounded-md w-full focus:outline-black" />
            </div>
            <input type="email" placeholder="Email" required className="border p-3 rounded-md w-full focus:outline-black" />
          </div>

          {/* Payment (Mock) */}
          <div>
            <h2 className="text-xl font-medium mb-4">Payment</h2>
            <div className="border p-4 rounded-md space-y-4">
               <input type="text" placeholder="Card Number" className="border-b pb-2 w-full outline-none focus:border-black transition" />
               <div className="grid grid-cols-2 gap-4">
                 <input type="text" placeholder="MM/YY" className="border-b pb-2 outline-none focus:border-black transition" />
                 <input type="text" placeholder="CVV" className="border-b pb-2 outline-none focus:border-black transition" />
               </div>
            </div>
          </div>

          <button type="submit" className="w-full bg-black text-white py-4 rounded-full font-medium text-lg hover:bg-gray-800 transition">
            Place Order
          </button>
        </form>

        {/* Order Summary Mini */}
        <div className="w-full md:w-1/3 bg-[#f9f9f9] p-6 rounded-lg h-fit">
          <h2 className="text-lg font-medium mb-4">In Your Bag</h2>
          <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
            {cart.map((item, idx) => (
              <div key={idx} className="flex gap-3">
                <img src={item.product.image} className="w-16 h-16 object-cover rounded" />
                <div className="text-sm">
                  <p className="font-medium">{item.product.name}</p>
                  <p className="text-gray-500">Qty {item.quantity} | Size {item.size}</p>
                  <p className="font-medium">${item.product.price}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t pt-4 font-medium flex justify-between">
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- /src/pages/Auth.jsx ---
const Auth = () => {
  const { setUser, navigate } = useContext(AppContext);
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('test@nike.com');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if(isLogin) {
        const user = await mockApi.login(email, password);
        setUser(user);
        navigate('home');
      } else {
        // Mock register
        setTimeout(() => {
          setUser({ name: 'New User', email });
          navigate('home');
        }, 1000);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 px-6 flex justify-center min-h-screen">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="font-black italic text-4xl tracking-tighter mb-6">NIKE</div>
          <h1 className="text-2xl font-bold uppercase tracking-tight mb-2">
            {isLogin ? 'Your Account For Everything Nike' : 'Become a Nike Member'}
          </h1>
        </div>

        {error && <div className="bg-red-50 text-red-500 p-3 mb-4 rounded text-sm text-center">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="email" 
            placeholder="Email address" 
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            className="w-full border border-gray-300 p-3 rounded focus:outline-black" 
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            className="w-full border border-gray-300 p-3 rounded focus:outline-black" 
          />
          
          <p className="text-[12px] text-gray-500 text-center py-2 leading-relaxed">
            By logging in, you agree to Nike's <a href="#" className="underline">Privacy Policy</a> and <a href="#" className="underline">Terms of Use</a>.
          </p>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded uppercase font-bold text-sm tracking-wider hover:bg-gray-800 transition disabled:opacity-70"
          >
            {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Join Us')}
          </button>
        </form>

        <div className="text-center mt-6 text-sm text-gray-500">
          {isLogin ? "Not a member? " : "Already a member? "}
          <button onClick={() => setIsLogin(!isLogin)} className="text-black underline font-medium">
            {isLogin ? 'Join Us' : 'Sign In'}
          </button>
        </div>
      </div>
    </div>
  );
};


// --- /src/App.jsx (Main Entry) ---
const MainApp = () => {
  const { currentRoute } = useContext(AppContext);

  // Render component based on current route (Mocking React Router)
  const renderRoute = () => {
    switch (currentRoute.path) {
      case 'home': return <Home />;
      case 'products': return <ProductList />;
      case 'product': return <ProductDetail />;
      case 'cart': return <Cart />;
      case 'checkout': return <Checkout />;
      case 'auth': return <Auth />;
      default: return <Home />;
    }
  };

  return (
    <div className="font-sans text-[#111] antialiased min-h-screen flex flex-col relative z-0">
      {/* Downloaded Video embedded as a fixed background */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#111]">
        <video 
          src={nikeVideo}
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover opacity-50"
        />
      </div>
      
      <Navbar />
      
      {/* Main content with translucent backdrop so the background shows through */}
      <main className="flex-1 bg-white/60 backdrop-blur-md">
        {renderRoute()}
      </main>
      
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}