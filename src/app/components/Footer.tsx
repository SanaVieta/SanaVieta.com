import logoTextLight from "@/imports/SanaV_Logo_-_BG_removed-1.png";
import Link from "next/link";
export default function Footer(){
    return (
        <footer className="bg-[#1B5E20] text-white py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <div className="mb-4">
                            <img src={logoTextLight.src} alt="SanaVieta" className="h-8 w-auto brightness-0 invert" />
                        </div>
                        <p className="text-sm text-[#E8F5E9]">
                            Natural wellness solutions for your vibrant life
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Shop</h4>
                        <ul className="space-y-2 text-sm text-[#E8F5E9]">
                            <li><Link href="/product#product_details" className="hover:text-white transition-colors">All Products</Link></li>
                            {/* <li><Link href="/product#product_ingredients" className="hover:text-white transition-colors">Product Ingredients</Link></li> */}
                            {/* <li><Link href="/product" className="hover:text-white transition-colors">Bundles</Link></li> */}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Support</h4>
                        <ul className="space-y-2 text-sm text-[#E8F5E9]">
                            <li><Link href="/contact#get_in_touch" className="hover:text-white transition-colors">Contact Us</Link></li>
                            <li><Link href="/product#faq" className="hover:text-white transition-colors">FAQ</Link></li>
                            {/* <li><a href="#" className="hover:text-white transition-colors">Shipping</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Returns</a></li> */}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Company</h4>
                        <ul className="space-y-2 text-sm text-[#E8F5E9]">
                            <li><Link href="/about#about_us" className="hover:text-white transition-colors">About Us</Link></li>
                            <li><Link href="/about#our_story" className="hover:text-white transition-colors">Our Story</Link></li>
                            <li><Link href="/about#our_commitment" className="hover:text-white transition-colors">Our Commitment</Link></li>
                            <li><Link href="/about#our_values" className="hover:text-white transition-colors">Our Values</Link></li>
                            <li><Link href="/about#quality" className="hover:text-white transition-colors">Quality</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-[#4CAF50] pt-8 text-center">
                    <p className="text-sm text-[#E8F5E9]">
                        © 2026 SanaVieta. All rights reserved. These statements have not been evaluated by the FDA.
                        This product is not intended to diagnose, treat, cure, or prevent any disease.
                    </p>
                    <p className="text-sm text-[#E8F5E9] mt-2">
                        Some content on this website was generated using AI.
                    </p>
                </div>
            </div>
        </footer>
    )
}