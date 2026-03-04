export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  hoverImage: string;
  imageGallery: string[];
  shortDescription: string;
  fullDescription: string;
  rating: number;
  isNew?: boolean;
  price: number;
  onSale?: boolean;
  salePrice?: number;
  subcategory: string;
  // Legacy field for backward compatibility
  description?: string;
}

export const computerProducts: Product[] = [
  {
    id: "computer-001",
    name: "Wireless Mechanical Keyboard",
    category: "Computer",
    image: "https://s.alicdn.com/@sc04/kf/H53f7412f0f0145ca8de6b2fc85aeb7ada.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/H005a48030a9a444eb4361722d4d26d81L.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/H6904cd7c4122443fab4c98c0b3274174K.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hba554ac800b349a8a011985c3e87482eo.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H6e7d4aacf7a44b4ea8e5d10e087c78b9r.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H1d74266b80484d08b20ffd3c5dacb5333.jpg?avif=close&webp=close"
    ],
    shortDescription: "Premium wireless mechanical keyboard with RGB backlighting for professional gaming and typing.",
    fullDescription: "Experience the perfect blend of performance and aesthetics with our Wireless Mechanical Keyboard. Featuring premium mechanical switches that deliver tactile feedback and satisfying keystrokes, this keyboard is designed for both gaming enthusiasts and professional typists. The RGB backlighting system offers 16.8 million color options with customizable lighting effects. Built with durable aluminum frame and PBT keycaps, it ensures longevity and premium feel. Wireless connectivity with 2.4GHz technology provides lag-free performance, while the rechargeable battery offers up to 200 hours of use.",
    rating: 4.8,
    isNew: true,
    price: 89.99,
    onSale: false,
    subcategory: "Keyboards",
  },
  {
    id: "computer-002",
    name: "ErgoLite Vertical Wireless Mouse",
    category: "Computer",
    image: "https://s.alicdn.com/@sc04/kf/H4ee8c7801103421eb0618948aef0b0a5a.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/Hd76f8c5d4b454fbea98be4aea32cb04bU.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/H7823ee5e7a98429bb7b28452c077ccf3C.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H2274d4e28faf403cbaee992d6aa9addbT.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H78c9817b5dc6471098bed01f8aa36239Z.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H00c1e179b1ba4254b87960b7b110aa45i.jpg?avif=close&webp=close"
    ],
    shortDescription: "Ergonomic vertical mouse designed to reduce wrist strain.",
    fullDescription:
      "ErgoLite mouse enhances comfort with a natural handshake design, adjustable DPI settings, and smooth wireless tracking ideal for long work sessions.",
    rating: 4.7,
    isNew: true,
    price: 29.99,
    onSale: false,
    subcategory: "Mice"
  },
  {
    id: "computer-003",
    name: "ProGlide XL Gaming Mouse Pad",
    category: "Computer",
    image: "https://s.alicdn.com/@sc04/kf/H2129ea77fe654b5c830ef2175413cbbbE.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/H7022fad7f71549a8b72d0997abd1595eq.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/H87ed6d7f01ee4b53b0bc837ecb189fcca.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hd35f00382488416488e115af856436774.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/He03223d080e9496c80365b782639c7c8X.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H83fdd2c8bc5848429acfca9288c272bbP.jpg?avif=close&webp=close"
    ],
    shortDescription: "Oversized mouse pad with anti-slip rubber base.",
    fullDescription:
      "The ProGlide XL offers a smooth microfiber surface for precise tracking, stitched edges for durability, and large coverage for keyboards and mice.",
    rating: 4.8,
    isNew: true,
    price: 18.99,
    onSale: true,
    salePrice: 15.99,
    subcategory: "Mouse Pads"
  },
  {
    id: "computer-004",
    name: "NeoCharge 7-Port USB Hub",
    category: "Computer",
    image: "https://s.alicdn.com/@sc04/kf/Hc119f8f3fc564d6db4bbeb10639012edr.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/Hc1bf69ff3d1b4343b762b21989a6b069z.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/Hfff3a4cbbbb14ab2bc86e981ddda1fb9j.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hbe62389ad78e404194bfbd58d6462295O.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H5e96285de46842f39e328ae1af7a5b0ea.jpg?avif=close&webp=close"
    ],
    shortDescription: "High-speed USB hub for multi-device connectivity.",
    fullDescription:
      "NeoCharge expands your workspace with 7 USB 3.0 ports supporting fast data transfer, plug-and-play compatibility, and overload protection.",
    rating: 4.6,
    isNew: true,
    price: 24.99,
    onSale: false,
    subcategory: "USB Hubs"
  },
  {
    id: "computer-005",
    name: "SilentFlow Laptop Cooling Pad",
    category: "Computer",
    image: "https://s.alicdn.com/@sc04/kf/H53d4636b265f4fd48b648b9803cbe4831.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/Hed53899760c14699acf727180640e01bI.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/H79676da7eb404676bd69508d4c057436v.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hb8165e60bcdf452599c2407d8801ee45M.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H07b28299fa884b5cbf77f24a1a69e376t.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H11617338a3804e47b0f1b74e6d79e0bbm.jpg?avif=close&webp=close"
    ],
    shortDescription: "Cooling pad with dual silent fans for laptops up to 17 inches.",
    fullDescription:
      "SilentFlow enhances airflow with whisper-quiet fans, adjustable tilt angles, and metal mesh for better heat dissipation.",
    rating: 4.7,
    isNew: true,
    price: 27.99,
    onSale: false,
    subcategory: "Cooling Pads"
  },
  {
    id: "computer-006",
    name: "FlexStand Adjustable Laptop Stand",
    category: "Computer",
    image: "https://s.alicdn.com/@sc04/kf/Hc1825180860344ba865473f13e200c49u.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/Hd7cf7d5ee63946db96b46f9626c8c709M.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/Hb4c916b87c78495d82716c3b61081979t.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H50117a2daa964f6ca5d848d4c0bcab1bg.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hd39f180347584b728afc1a2c51ccf143c.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Ha9580494a611423299f459750aadbba4Z.jpg?avif=close&webp=close"
    ],
    shortDescription: "Aluminum laptop stand with ergonomic height adjustment.",
    fullDescription:
      "FlexStand lifts your laptop for better posture, improved cooling, and a cleaner workspace. Compatible with 11–17 inch laptops.",
    rating: 4.8,
    isNew: true,
    price: 34.99,
    onSale: false,
    subcategory: "Stands"
  },
  {
    id: "computer-007",
    name: "QuantumType PBT Keycap Set",
    category: "Computer",
    image: "https://s.alicdn.com/@sc04/kf/H4b84194e480d495e814f152669c8cf37y.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/H24a50a3ac436488082b014bf0873e321t.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/H2faf1f6ebef44b538b72dad34f944aad3.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H567928439b094442a891ec51a866a4670.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hfe10dcfdfc2b4e3782335086d712a41bM.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H9206fc21f08b4b229c1987796a6f09da7.jpg?avif=close&webp=close"
    ],
    shortDescription: "Durable PBT keycap set with dye-sub legends.",
    fullDescription:
      "QuantumType offers long-lasting, fade-resistant keycaps compatible with most mechanical keyboards, providing a premium typing feel.",
    rating: 4.7,
    isNew: true,
    price: 22.99,
    onSale: false,
    subcategory: "Keycaps"
  },
  {
    id: "computer-008",
    name: "EchoWave Desktop Speakers",
    category: "Computer",
    image: "https://s.alicdn.com/@sc04/kf/Hdb173ce519f044a19c05f9deceda5e4fJ.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/H49651e8ace3a4872b63f92ce17565c270.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/H7ef4d1a70c334b44aca06bbfc4210e19c.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H2a1c1456312b4e2b9691b9faf4d655c5d.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hd2a64cce235c4dcb9b8b023b4654e76es.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H4ecc0d22ed7741c2b4a2a1758dd64d4dX.jpg?avif=close&webp=close"
    ],
    shortDescription: "Compact speakers for clear and immersive audio.",
    fullDescription:
      "EchoWave delivers stereo clarity with enhanced bass response in a compact design ideal for desktops.",
    rating: 4.5,
    isNew: true,
    price: 19.99,
    onSale: true,
    salePrice: 16.99,
    subcategory: "Speakers"
  },
  {
    id: "computer-009",
    name: "NanoLink USB-C Docking Station",
    category: "Computer",
    image: "https://s.alicdn.com/@sc04/kf/Hd53bb55b1c754cd7a1c085b8ade3a943o.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/Hb99aafe48ee142cc8e7e03b339af3fb9w.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/Hbab63d4ac0414761bdd016e3c03d117a9.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hfcb4a851c5ec4fca88751475897121f9W.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H32490798d56d4d9a9adcc20be42a4eb3Q.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hd88220b4d718490baabc7fe95495f841p.jpg?avif=close&webp=close"
    ],
    shortDescription: "USB-C docking station with HDMI, USB, and card reader ports.",
    fullDescription:
      "NanoLink expands your laptop's connectivity with 4K HDMI output, dual USB 3.0 ports, and SD/microSD support—all in a portable form.",
    rating: 4.7,
    isNew: true,
    price: 39.99,
    onSale: false,
    subcategory: "Docking Stations"
  },
  {
    id: "computer-010",
    name: "SilentKeys Membrane Keyboard",
    category: "Computer",
    image: "https://s.alicdn.com/@sc04/kf/H9498b20132624b59bf693e1a7adb33b6r.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/H1f66291cefff4069864ceb6ff736e83ca.jpeg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/H9cb8556202bc474daebd63da12222773j.jpeg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hc67e5e2df1a147428056fbb89a5f3874r.jpeg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/He982a932cae04bfaa827d067ac216c10V.jpeg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H5ca3898786f84e68976fcafee675cb037.jpg?avif=close&webp=close"
    ],
    shortDescription: "Quiet membrane keyboard designed for office productivity.",
    fullDescription:
      "SilentKeys offers low-travel keys, quiet operation, spill resistance, and a comfortable full-size layout for daily use.",
    rating: 4.6,
    isNew: true,
    price: 17.99,
    onSale: false,
    subcategory: "Keyboards"
  },
  {
    id: "computer-011",
    name: "GlidePro Wireless Trackpad",
    category: "Computer",
    image: "https://s.alicdn.com/@sc04/kf/Hdf4bc50e5da2478ca8065fd238bc856bM.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/H9afc150497fe47c58b22459185565d37v.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/H4cc473c810854741ad9d0fb27981dc5cx.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hc02bfd3602684d5c94da8698e572fa8ew.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H0121d5e3418f4fd2a9c7fecc12769e70h.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H7b177e37f83a4f7f9e2096a5c95c1caci.jpg?avif=close&webp=close"
    ],
    shortDescription: "Wireless multi-gesture trackpad for smooth navigation.",
    fullDescription:
      "GlidePro features a large glass surface, multi-gesture support, and responsive wireless performance for an efficient workflow.",
    rating: 4.6,
    isNew: true,
    price: 49.99,
    onSale: false,
    subcategory: "Trackpads"
  }
  
];

export const phoneProducts: Product[] = [
  {
    id: "phone-001",
    name: "Silicone Phone Case",
    category: "Phone",
    image: "https://s.alicdn.com/@sc04/kf/Hcfa75acc09074a97b39f4824bbb269eb6.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/Ha75d9e2b964b40219fd940905fb35323O.png?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/H0e776c0bd2c34046a2a63ad51c0ea542W.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H09ddce6e6ab649cbbe2f49326de02b1dj.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Ha3dca8289ac74294a6858629395a8bbfK.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H9b34e717acd6409e9c5d4281a848d1682.jpg?avif=close&webp=close"
    ],
    shortDescription: "Premium silicone case with microfiber lining for superior protection and grip.",
    fullDescription: "Protect your device with this premium silicone phone case that combines style with functionality. The soft-touch silicone material provides excellent grip, preventing accidental drops while maintaining a sleek appearance. The microfiber interior lining adds an extra layer of protection against scratches and scuffs. Precision-cut openings ensure full access to all ports, buttons, and cameras. The case features raised edges around the screen and camera to protect against surface scratches. Available in multiple colors to match your personal style, this case offers reliable protection without adding bulk to your device.",
    rating: 4.6,
    isNew: true,
    price: 24.99,
    onSale: false,
    subcategory: "Cases",
  },
  {
    id: "phone-002",
    name: "SoftTouch Matte Silicone Case",
    category: "Phone",
    image: "https://s.alicdn.com/@sc04/kf/Heaa9eb1b74a74d72bd69491c856009c3H.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/Ha64dfe1359594241bfeb8edf706ece9dM.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/H0c21b8594fe849aaaecee8abc9af674bf.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H1bd1ced73f394a2eb7805a36c16488ca2.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H1d1ed8c2ecba4adca48ce2c36072568b5.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hfe93d85be4f34a7fb8e49f877356901bC.jpg?avif=close&webp=close"
    ],
    shortDescription: "Matte silicone case with smooth anti-slip texture.",
    fullDescription:
      "SoftTouch Case offers premium matte silicone with fingerprint resistance, reinforced corners, and microfiber lining for scratch protection. Provides excellent grip and daily durability for all phone models.",
    rating: 4.7,
    isNew: true,
    price: 19.99,
    onSale: false,
    subcategory: "Cases"
  },
  {
    id: "phone-003",
    name: "UltraFlex Slim Silicone Case",
    category: "Phone",
    image: "https://s.alicdn.com/@sc04/kf/Hcae4b7baf230497095da19f7d1d0627c1.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/H12bc65956d9340b3b23c20e7b15708f4t.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/H6abfce56135e4cdcbd607cc2eab74538h.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hbe033c8782194a7c94b261b8a8db4a54a.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H5a0cee6d9e164031a063ccd102d24c28M.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hce37d87fd1c54ea9a36b1bac53942434P.jpg?avif=close&webp=close"
    ],
    shortDescription: "Lightweight silicone case with flexible shock absorption.",
    fullDescription:
      "UltraFlex features thin yet durable silicone that wraps securely around the device. Raised bezels protect the camera and screen while maintaining a slim profile.",
    rating: 4.6,
    isNew: true,
    price: 17.99,
    onSale: false,
    subcategory: "Cases"
  },
  {
    id: "phone-004",
    name: "ColorGrip Anti-Slip Silicone Case",
    category: "Phone",
    image: "https://s.alicdn.com/@sc04/kf/H26414202571d4ffaa9b8c8fca06f3867w.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/Hfd91a5e3c00d41abbbc56f1cea784059J.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/Habcced96932f492dbc4d181e81238e433.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H631c8c96e1aa41bd9778c4495b4f2eccF.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H6e13d08cc88b4268b4d2777aaae6e494l.jpg?avif=close&webp=close"
    ],
    shortDescription: "Vibrant silicone case with enhanced side-grip texture.",
    fullDescription:
      "ColorGrip Case combines durable silicone with textured side panels for anti-slip handling. Microfiber lining protects the phone from internal scratches.",
    rating: 4.5,
    isNew: true,
    price: 16.99,
    onSale: true,
    salePrice: 13.99,
    subcategory: "Cases"
  },
  {
    id: "phone-005",
    name: "PureShield Transparent Silicone Case",
    category: "Phone",
    image: "https://s.alicdn.com/@sc04/kf/H4b87958bac164f0fad8183f5d40e0803w.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/Hc8d43f46865e40ae9a95e60d47d06cf08.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/H008a37c308b34d97b97d6fc49de5e236q.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hff1b18b6350f478ea6041b67a1b186baU.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hd589c45ede014c4d921a7da5f57ac937F.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H64e77a058eba47de9ee0827a4f1990a1d.jpg?avif=close&webp=close"
    ],
    shortDescription: "Clear silicone case that preserves phone aesthetics.",
    fullDescription:
      "PureShield is crafted from anti-yellowing silicone hybrid material, offering strong shock absorption while keeping the phone's original look visible.",
    rating: 4.6,
    isNew: true,
    price: 15.99,
    onSale: false,
    subcategory: "Cases"
  },
  {
    id: "phone-006",
    name: "SoftGuard Thick Impact Silicone Case",
    category: "Phone",
    image: "https://s.alicdn.com/@sc04/kf/H9f24a037db0d4c00b15a8919b340069d8.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/Hbf0b6b70dc844f0eb9d3a33504af7e1db.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/H5c56c187e208496d98a2f43d347a7abdq.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hcea0930a21394880aa3c23a10533ffcbW.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H244f62f9849c4978b3e514036a8710acI.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hf7226d4069f34b1ca6d10effef940be6L.jpg?avif=close&webp=close"
    ],
    shortDescription: "Thick silicone case designed for extra drop protection.",
    fullDescription:
      "SoftGuard uses reinforced silicone layers and air-cushion corners to reduce impact damage. Perfect for users who need extra protection.",
    rating: 4.7,
    isNew: true,
    price: 21.99,
    onSale: false,
    subcategory: "Cases"
  },
  {
    id: "phone-007",
    name: "VelvetSkin Smooth Silicone Case",
    category: "Phone",
    image: "https://s.alicdn.com/@sc04/kf/H8c02abc0bd8246b489cbbd1c4cc3e8a8E.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/Had56b6bb020a4246b180102935cb3cc9Q.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/H77b00caa4b1a4a35945c637bf34509a4e.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H1ada3353b7d54b5e9bdb2d6750274ebaX.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hffd666787901442eb8f4b3164b2e14bem.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H7d1f64e28edd4f81b7aff9896f1bf5ebW.jpg?avif=close&webp=close"
    ],
    shortDescription: "Ultra-smooth silicone case with velvet-like texture.",
    fullDescription:
      "VelvetSkin features dense soft-touch silicone that feels smooth while resisting dust and lint. Shock-absorbent yet stylish for daily use.",
    rating: 4.8,
    isNew: true,
    price: 22.99,
    onSale: true,
    salePrice: 18.99,
    subcategory: "Cases"
  },
  {
    id: "phone-008",
    name: "GripMax Rugged Silicone Case",
    category: "Phone",
    image: "https://s.alicdn.com/@sc04/kf/Hf37efda445d64995b143b120b56ae0e7f.png?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/H45302cde16044e1c8736cf90759289ee5.png?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/H9af49bee01f343f4aeac96834a37b6beo.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/He8085d070a2f42f9a0cfbd7e17eb135es.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H9daaeb1b848e4819b32430aa5fc51410O.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H3286d0762ddb41d09c61b54596bd532fr.png?avif=close&webp=close"
    ],
    shortDescription: "Rugged silicone case designed for outdoor protection.",
    fullDescription:
      "GripMax provides reinforced impact zones, textured grip lines, and raised protective lips around the camera and screen.",
    rating: 4.6,
    isNew: true,
    price: 23.99,
    onSale: false,
    subcategory: "Cases"
  },
  {
    id: "phone-009",
    name: "ColorBlend Dual-Tone Silicone Case",
    category: "Phone",
    image: "https://s.alicdn.com/@sc04/kf/Hf7426d841e1a4bb38017ffd2fded1968D.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/H498956f7b685424c92f3cf43d26fa8c4E.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/H78ff2b2c8e2b4ee08e381f86ccbe8fdf8.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hf6ff0b4a24214b89a15170c5a63066f6y.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H4c6a3ecaa7324ddebf45c13fc81ebd7cB.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H8984ae4baf1446aebcd86d00b531ac3cb.jpg?avif=close&webp=close"
    ],
    shortDescription: "Dual-tone silicone case with a modern, stylish look.",
    fullDescription:
      "ColorBlend combines two soft silicone layers for a unique color transition effect and improved hand grip.",
    rating: 4.7,
    isNew: true,
    price: 20.99,
    onSale: false,
    subcategory: "Cases"
  },
  {
    id: "phone-010",
    name: "EcoFlex Biodegradable Silicone Case",
    category: "Phone",
    image: "https://s.alicdn.com/@sc04/kf/Hc77b8273d6474805837bb4874752ecf9n.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/H4279447f05814e2c907dc3c88a143268z.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/H9da4fda1aee041baad806022cad09c3fp.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H62375915f74245048966b898c3110f6cD.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H92ceff2bc52b4ba6892bd11da2a109a7k.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H7467d8661e6d4d908f485a8e6d1cd1824.jpg?avif=close&webp=close"
    ],
    shortDescription: "Eco-friendly silicone case made from biodegradable materials.",
    fullDescription:
      "EcoFlex reduces plastic waste with its plant-based silicone blend. Soft to the touch, shock-resistant, and environmentally responsible.",
    rating: 4.8,
    isNew: true,
    price: 24.99,
    onSale: true,
    salePrice: 20.99,
    subcategory: "Cases"
  },
  {
    id: "phone-011",
    name: "FrostShield Matte Silicone Case",
    category: "Phone",
    image: "https://s.alicdn.com/@sc04/kf/H4cc389f9993947539d3893222fef83e7Y.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/H53d9d0d0250942498d1e9e81de9dc441N.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/H3f31acf28b4f4ca1a811e4f03eb1da4e1.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hd4f549b6a453432dae59214aaaeacf0bk.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hce25a68fa98e4ef082416f0b8bc5289cg.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H3a0509fbd93a4cce9cd0d90b3f51e194r.jpg?avif=close&webp=close"
    ],
    shortDescription: "Matte silicone case with frosted anti-fingerprint finish.",
    fullDescription:
      "FrostShield offers soft silicone protection with a frosted matte layer that reduces fingerprints while maintaining premium aesthetics.",
    rating: 4.7,
    isNew: true,
    price: 19.99,
    onSale: false,
    subcategory: "Cases"
  }
  
];

export const homeProducts: Product[] = [
  {
    id: "home-001",
    name: "Premium Bamboo Utensil Set",
    category: "Home",
    image: "https://s.alicdn.com/@sc04/kf/Hd7df4778eed7489dba0b3418ce751e04h.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/Hb4a308b43bbf40bab20f6472a2f1b15dg.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/Hb9c3f28fa24642eda6068808f01a2325m.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H3adcdb31997241b08834157458737b7ci.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/He301ce3dcb4940c39c181c8ee511f29dZ.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H253cda4f0aa6400aaee825d230d2e0e0G.jpg?avif=close&webp=close"
    ],
    shortDescription: "Eco-friendly bamboo utensil set for everyday cooking.",
    fullDescription:
      "Crafted from 100% natural bamboo, this utensil set includes a spatula, slotted spoon, mixing spoon, and serving paddle. Heat-resistant, non-scratch, and perfect for all cookware surfaces. The smooth finish and lightweight design make everyday cooking easier while adding a warm, natural touch to your kitchen décor. Durable, sustainable, and easy to clean, this set is ideal for families seeking safe, non-metal utensils.",
    rating: 4.7,
    isNew: true,
    price: 24.99,
    onSale: false,
    subcategory: "Kitchen Tools"
  },
  
  {
    id: "home-002",
    name: "Bamboo Cutting Board Set",
    category: "Home",
    image: "https://s.alicdn.com/@sc04/kf/Hd61e626b2ab642fba58d8f951a05a03f6.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/H29841a940dbb4ccd8c040c3ce3be7e18o.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/Heda7375847924fb3855cadcea0fd04cdn.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hd30a9180db284bc9bf74f460e6e99cea0.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hba0518c32a824a738e0c8c526c3f6d6dD.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H7bed0a1fff7140edaa3e2a9e3c91173dD.jpg?avif=close&webp=close"
    ],
    shortDescription: "Eco-friendly bamboo cutting boards in multiple sizes.",
    fullDescription:
      "This bamboo cutting board set includes three durable boards designed for everyday food preparation. Naturally antibacterial bamboo resists scratches and absorbs less moisture, ensuring long-lasting quality.",
    rating: 4.6,
    isNew: true,
    price: 29.99,
    onSale: false,
    subcategory: "Kitchen Tools"
  },
  {
    id: "home-003",
    name: "Glass Food Storage Containers",
    category: "Home",
    image: "https://s.alicdn.com/@sc04/kf/Hb73e4b41a17848feb11add305cdab2ac1.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/H9eae51d44cff4d52a8ba8042667e9738v.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/H36e05e9dce024ee8807226f8ec430c5bk.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hb7d5e5da843c437b8d3ceda3329edc27n.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H6f572c6f381f4761ab9959755589b4f7K.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hc686982616604a4193745a7f4abbc8f6F.jpg?avif=close&webp=close"
    ],
    shortDescription: "Airtight borosilicate glass containers for food storage.",
    fullDescription:
      "These food-grade glass containers feature snap-lock lids that preserve freshness and prevent leaks. Perfect for meal prep, leftovers, and organized pantry storage.",
    rating: 4.8,
    isNew: true,
    price: 34.99,
    onSale: true,
    salePrice: 29.99,
    subcategory: "Food Storage"
  },
  {
    id: "home-004",
    name: "Cotton Woven Table Runner",
    category: "Home",
    image: "https://s.alicdn.com/@sc04/kf/Hed005ab8b9954fcea8ef8ba2cb3ce484F.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/Ha61aae83b67241729fd4a877a4b32e21b.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/Hc30863a079ee44aba02c53ee3fb32b16s.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hf58335751d204792aeed9e2502b35642F.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H948bef84a4e74097bc55940613df52dar.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H41fc80ea05194ef081127b39243d11437.jpg?avif=close&webp=close"
    ],
    shortDescription: "Handwoven cotton table runner for modern dining décor.",
    fullDescription:
      "Crafted from 100% cotton, this woven table runner adds texture and warmth to any dining table. Machine washable and suitable for daily use or special occasions.",
    rating: 4.6,
    isNew: true,
    price: 17.99,
    onSale: false,
    subcategory: "Home Decor"
  },
  {
    id: "home-005",
    name: "Ceramic Dinner Plate Set",
    category: "Home",
    image: "https://s.alicdn.com/@sc04/kf/H0b545cb0c94349f0a2396b516f559f500.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/Hef30108652794791851dd4c97b286a0fb.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/Hcfe033664d024c40adda378956ab71f34.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hc0cb4a169d7d4589b59f4f7c7447762dN.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hc5914301e84d43f5a31fa4e6d7d59faaQ.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H28f3cc7d721f4b0bb10caa08bb180137y.jpg?avif=close&webp=close"
    ],
    shortDescription: "Set of 4 ceramic dinner plates with minimalist design.",
    fullDescription:
      "These durable ceramic plates feature a smooth glazed finish and modern aesthetic, perfect for everyday meals or elegant dining setups.",
    rating: 4.7,
    isNew: true,
    price: 39.99,
    onSale: false,
    subcategory: "Kitchenware"
  },
  {
    id: "home-006",
    name: "Natural Cotton Throw Blanket",
    category: "Home",
    image: "https://s.alicdn.com/@sc04/kf/H28747c2b76bb4c58bddac241e0088db8P.png?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/He9e639708100478c9b846b602bd2ca0cr.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/H487f3d81cc9e4b5185fcbf2bf875cc68F.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hb22bc6a5c1f34ecf86e094842245a1d2U.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H601a819e94f74b938637e7ce4e8d1ec2L.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H30eb672f3ae74629aa5667227c8f16b2V.jpg?avif=close&webp=close"
    ],
    shortDescription: "Soft cotton throw blanket for sofa or bedroom décor.",
    fullDescription:
      "This breathable and lightweight throw blanket is made from 100% natural cotton, offering comfort and warmth for relaxation or interior styling.",
    rating: 4.8,
    isNew: true,
    price: 24.99,
    onSale: false,
    subcategory: "Home Decor"
  },
  {
    id: "home-007",
    name: "Aromatherapy Essential Oil Diffuser",
    category: "Home",
    image: "https://s.alicdn.com/@sc04/kf/H59ed65e1b714456c807d392ca1d7f088Z.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/H2477488bc9f044f4b6e949a7921b04e0E.png?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/H5ea7cbe600604ae08005f91daf395a8e7.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H96a9ca5c89c34a5a8651fab67b3084d9a.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H5c601fbaedf345039bcc180f7aad8adeZ.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H23bbda2109c244b09b68fb711d5a84c42.jpg?avif=close&webp=close"
    ],
    shortDescription: "Ultrasonic diffuser with warm ambient lighting.",
    fullDescription:
      "Create a relaxing atmosphere with this ultrasonic diffuser that disperses essential oils quietly. Features adjustable mist settings and a soft ambient glow.",
    rating: 4.7,
    isNew: true,
    price: 32.99,
    onSale: true,
    salePrice: 27.99,
    subcategory: "Home Wellness"
  },
  {
    id: "home-008",
    name: "Stainless Steel Dish Rack",
    category: "Home",
    image: "https://s.alicdn.com/@sc04/kf/H03add7139b184856b94f44429ef2cbebI.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/H89a770f0b4b74f4f85b9a793da0ba48bF.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/Hb55924934dcd43c1bb9026ba0bd288ccN.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/He1832b67ae9044cc8cbe2827ede6bb27N.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/He7b1c377952348bfafc991d7309784ee7.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H0a1429f300b741caa1edc0ab96487782G.jpg?avif=close&webp=close"
    ],
    shortDescription: "Durable stainless steel dish drying rack.",
    fullDescription:
      "Designed with a removable drip tray, anti-rust frame, and utensil holder, this rack helps keep kitchen counters organized and dry.",
    rating: 4.6,
    isNew: true,
    price: 27.99,
    onSale: false,
    subcategory: "Kitchen Tools"
  },
  {
    id: "home-009",
    name: "UltraSoft Memory Foam Bath Mat",
    category: "Home",
    image: "https://s.alicdn.com/@sc04/kf/H19eb0bc56f6047618b7fbc50e7d2d884c.jpg?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/H0fdf2317ee4342908dd6c315926ca766t.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/H4c5ee31deec84825a713724ff5e7cd0fZ.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hceb080aefe6449dbb3909eac234755031.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hb2cc1a566504404f87907d2c05073092G.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H8e38c6a73a2d449d8c34abeaaaae580bf.jpg?avif=close&webp=close"
    ],
    shortDescription: "Memory foam bath mat with non-slip backing.",
    fullDescription:
      "Experience plush comfort with this quick-drying bath mat. The soft memory foam provides superior cushioning, while the non-slip bottom ensures stability.",
    rating: 4.7,
    isNew: true,
    price: 19.99,
    onSale: false,
    subcategory: "Bathroom"
  },
  {
    id: "home-010",
    name: "Glass Water Pitcher with Lid",
    category: "Home",
    image: "https://s.alicdn.com/@sc04/kf/H064e97219c444feb9ce7303e7f588feeq.png?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/H984fab7e03f54dc3886a0a07e8efbeb2q.png?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/H95e0093984b34ba68e66aa40c09710f30.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H4d87c96e2ceb4349982b3c615b3065b4N.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H4d87c96e2ceb4349982b3c615b3065b4N.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H0b8d2e475ff44e4591634556475468984.png?avif=close&webp=close"
    ],
    shortDescription: "Elegant glass pitcher for water, tea, or juice.",
    fullDescription:
      "Crafted from borosilicate glass, this pitcher withstands temperature changes and includes a stainless-steel lid with built-in filter.",
    rating: 4.8,
    isNew: true,
    price: 25.99,
    onSale: true,
    salePrice: 21.99,
    subcategory: "Kitchenware"
  },
  {
    id: "home-011",
    name: "Fabric Foldable Storage Bins",
    category: "Home",
    image: "https://s.alicdn.com/@sc04/kf/H4bb18f2bbfe44efe9dd5d859b2cbe37aQ.png?avif=close&webp=close",
    hoverImage: "https://s.alicdn.com/@sc04/kf/H2b906a4eef774c7081c0bf6fe4e285c34.jpg?avif=close&webp=close",
    imageGallery: [
      "https://s.alicdn.com/@sc04/kf/H5f2f5763c4cd43f78f5fbdd8d59caf430.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H0e1c99301a844876b0be482673dd0d98S.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hef29abd7d461437eacf744cc593a3a45M.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H7ff84c5c53d14b32bc045aa45436e6aaL.jpg?avif=close&webp=close"
    ],
    shortDescription: "Collapsible fabric bins for home organization.",
    fullDescription:
      "These sturdy storage bins feature reinforced handles and a foldable design, making them perfect for closets, shelves, and toy organization.",
    rating: 4.5,
    isNew: true,
    price: 22.99,
    onSale: false,
    subcategory: "Home Organization"
  }
  
];

export const allProducts = [...computerProducts, ...phoneProducts, ...homeProducts];
