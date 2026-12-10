
/* MAISON product catalogue — 38 products */
const products = [
  {id:1,name:"Classic Linen Shirt",category:"Women's Clothing",price:1299,image:"https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=85"},
    {id:2,name:"Wide-Leg Trousers",category:"Women's Clothing",price:1599,image:"https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=85"},
      {id:3,name:"Everyday Cotton Top",category:"Women's Clothing",price:899,image:"https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=800&q=85"},
        {id:4,name:"Elegant Satin Blouse",category:"Women's Clothing",price:1499,image:"https://images.unsplash.com/photo-1566206091558-7f218b696731?auto=format&fit=crop&w=800&q=85"},
          {id:5,name:"Relaxed Fit Jeans",category:"Women's Clothing",price:1799,image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=85"},
            {id:6,name:"Minimal Midi Dress",category:"Women's Clothing",price:1999,image:"https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=800&q=85"},
              {id:7,name:"Oversized Blazer",category:"Women's Clothing",price:2499,image:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=85"},
                {id:8,name:"Ribbed Knit Top",category:"Women's Clothing",price:999,image:"https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=85"},
                  {id:9,name:"Pleated Midi Skirt",category:"Women's Clothing",price:1399,image:"https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=85"},
                    {id:10,name:"Classic Co-ord Set",category:"Women's Clothing",price:2299,image:"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=85"},

                      {id:11,name:"Classic Oxford Shirt",category:"Men's Clothing",price:1499,image:"https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?auto=format&fit=crop&w=800&q=85"},
                        {id:12,name:"Casual Linen Shirt",category:"Men's Clothing",price:1299,image:"https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=85"},
                          {id:13,name:"Essential Cotton T-shirt",category:"Men's Clothing",price:799,image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=85"},
                            {id:14,name:"Slim Fit Trousers",category:"Men's Clothing",price:1699,image:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=85"},
                              {id:15,name:"Relaxed Fit Jeans",category:"Men's Clothing",price:1799,image:"https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=85"},
                                {id:16,name:"Minimal Polo T-shirt",category:"Men's Clothing",price:999,image:"https://images.unsplash.com/photo-1627225924765-552d49cf47ad?auto=format&fit=crop&w=800&q=85"},
                                  {id:17,name:"Classic Denim Jacket",category:"Men's Clothing",price:2199,image:"https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=800&q=85"},
                                    {id:18,name:"Everyday Hoodie",category:"Men's Clothing",price:1599,image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=85"},
                                      {id:19,name:"Smart Casual Blazer",category:"Men's Clothing",price:2799,image:"https://images.unsplash.com/photo-1598808503746-f34c53b9323e?auto=format&fit=crop&w=800&q=85"},
                                        {id:20,name:"Classic Casual Jacket",category:"Men's Clothing",price:2399,image:"https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=85"},

                                          {id:21,name:"Structured Shoulder Bag",category:"Bags",price:1899,image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=85"},
                                            {id:22,name:"Everyday Tote Bag",category:"Bags",price:1299,image:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=85"},
                                              {id:23,name:"Classic Crossbody Bag",category:"Bags",price:1599,image:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=85"},
                                                {id:24,name:"Mini Evening Clutch",category:"Bags",price:999,image:"https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=85"},
                                                  {id:25,name:"Quilted Chain Bag",category:"Bags",price:2199,image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=85"},
                                                    {id:26,name:"Minimal Hobo Bag",category:"Bags",price:1799,image:"https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=800&q=85"},

                                                      {id:27,name:"Minimal Gold Earrings",category:"Jewellery",price:699,image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=85"},
                                                        {id:28,name:"Classic Pearl Necklace",category:"Jewellery",price:999,image:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=85"},
                                                          {id:29,name:"Everyday Gold Bracelet",category:"Jewellery",price:549,image:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=85"},
                                                            {id:30,name:"Statement Hoop Earrings",category:"Jewellery",price:499,image:"https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=85"},
                                                              {id:31,name:"Layered Chain Necklace",category:"Jewellery",price:799,image:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=85"},
                                                                {id:32,name:"Minimal Gold Ring",category:"Jewellery",price:399,image:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=85"},

                                                                  {id:33,name:"Classic Leather Belt",category:"Accessories",price:799,image:"https://images.unsplash.com/photo-1624222247344-550fb8a6a2c5?auto=format&fit=crop&w=800&q=85"},
                                                                    {id:34,name:"Everyday Sunglasses",category:"Accessories",price:999,image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=85"},
                                                                      {id:35,name:"Minimal Analog Watch",category:"Accessories",price:1899,image:"https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=85"},
                                                                        {id:36,name:"Silk Printed Scarf",category:"Accessories",price:699,image:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=85"},
                                                                          {id:37,name:"Classic Baseball Cap",category:"Accessories",price:599,image:"https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=85"},
                                                                            {id:38,name:"Everyday Wallet",category:"Accessories",price:899,image:"https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=85"}
                                                                            ];
                                                                            