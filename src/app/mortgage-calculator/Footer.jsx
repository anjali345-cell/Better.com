import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
export default function Footer() {
    return (
        <footer className="bg-white text-gray-700 px-20 py-12 border-t">
            <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8">

                {/* Company Brand Section */}
                <div>
                    <h2 className="text-green-700 font-bold text-xl mb-4">Better</h2>
                    <p className="text-sm text-gray-600">
                        Better is a family of companies serving all your homeownership needs.
                    </p>
                    <div className="mt-4 space-y-2">
                        <p><span className="font-semibold font-sans text-green-700">Better Mortgage</span> <br />Apply 100% online, with expert support.</p>
                        <p><span className="font-semibold font-sans text-green-700">Better Real Estate</span> <br />Connect with local partner agents.</p>
                        <p><span className="font-semibold font-sans text-green-700">Better Cover</span> <br />Shop and save on insurance.</p>
                        <p><span className="font-semibold font-sans text-green-700">Better Inspect</span> <br />Free repair estimates, fast turnaround.</p>
                        <p><span className="font-semibold font-sans text-green-700">Better Settlement Services</span> <br />Transparent title insurance rates.</p>
                    </div>
                </div>

                {/* Resources */}
                <div>
                    <h3 className="font-semibold mb-4">Resources</h3>
                    <ul className="space-y-2 text-sm">
                        <li>Home affordability calculator</li>
                        <li>Mortgage calculator</li>
                        <li>Rent vs buy calculator</li>
                        <li>HELOC payment calculator</li>
                        <li>Buy a home</li>
                        <li>Sell a home</li>
                        <li>Get home inspection</li>
                    </ul>
                </div>

                {/* Company */}
                <div>
                    <h3 className="font-semibold mb-4">Company</h3>
                    <ul className="space-y-2 text-sm">
                        <li>About Us</li>
                        <li>Careers</li>
                        <li>Media</li>
                        <li>Partner With Us</li>
                        <li>Learning center</li>
                        <li>FAQs</li>
                        <li>Investor Relations</li>
                    </ul>
                </div>

                {/* Contact Us */}
                <div>
                    <h3 className="font-semibold mb-4">Contact Us</h3>
                    <ul className="space-y-2 text-sm">
                        <li>hello@better.com</li>
                        <li>415-523-8837</li>
                        <li>FAQ</li>
                        <li>Glossary</li>
                    </ul>
                </div>

                {/* Legal */}
                <div>
                    <h3 className="font-semibold mb-4">Legal</h3>
                    <ul className="space-y-2 text-sm">
                        <li>NMLS Consumer Access</li>
                        <li>Privacy Policy</li>
                        <li>Terms of Use</li>
                        <li>Disclosures & Licensing</li>
                        <li>Affiliated Business</li>
                        <li>Browser Disclaimer</li>
                        <li>Cookie Preferences</li>
                    </ul>
                </div>
            </div>

            {/* Bottom Icons (Optional) */}
            <div className="flex justify-center space-x-6 mt-10 text-gray-400 text-xs">
                <span>🏠 Equal Housing Lender</span>
                <span>🏠 Equal Opportunity</span>
            </div>
            <div className="bg-white text-gray-600 px-4 py-10 border-t">
                <div className="max-w-7xl mx-auto space-y-8">

                    {/* Social Icons */}
                    <div className="flex space-x-6 text-gray-700 text-xl">
                        <a href="#" className="hover:text-green-700"><FaFacebookF /></a>
                        <a href="#" className="hover:text-green-700"><FaInstagram /></a>
                        <a href="#" className="hover:text-green-700"><FaLinkedinIn /></a>
                    </div>

                    {/* Legal & Disclaimer */}
                    <div className="space-y-4 text-xs leading-relaxed">
                        <p>
                            © 2025 Better Home & Finance Holding Company and/or its affiliates.
                            Better is a family of companies. Better Mortgage Corporation provides
                            home loans; Better Real Estate, LLC and Better Real Estate California Inc
                            provides real estate services; Better Cover, LLC sells insurance products;
                            and Better Settlement Services provides title insurance services; and
                            Better Inspect, LLC provides home inspection services. All rights reserved.
                        </p>

                        <p>
                            Better BMC operates under the name Better Mortgage Corporation in New York.
                            Home lending products offered by Better Mortgage Corporation. Better Mortgage
                            Corporation is a direct lender. NMLS #330511. Loans made or arranged pursuant
                            to a California Finance Lenders Law License. Not available in all states.
                            Equal Housing Lender.{" "}
                            <a href="#" className="text-green-700 underline">NMLS Consumer Access</a>
                        </p>

                        <p>
                            Better Real Estate, LLC dba BRE ... Full listing of license numbers{" "}
                            <a href="#" className="text-green-700 underline">here</a>.
                        </p>

                        <p>
                            <a href="#" className="text-green-700 underline">New York State Housing and Anti-Discrimination Notice</a><br />
                            <a href="#" className="text-green-700 underline">New York Standard Operating Procedures</a>
                        </p>

                        <p>
                            Texas Real Estate Commission:{" "}
                            <a href="#" className="text-green-700 underline">Information About Brokerage Services</a> |{" "}
                            <a href="#" className="text-green-700 underline">Consumer Protection Notice</a>
                        </p>

                        <p>
                            Better Settlement Services, LLC. 325-41 Chestnut Street, Suite 803, Philadelphia, PA 19106.
                        </p>

                        <p>
                            Homeowners insurance policies ...{" "}
                            <a href="#" className="text-green-700 underline">license numbers</a>
                        </p>

                        <p>
                            Any unauthorized use of proprietary ... Better Cover is a registered trademark.
                            Better Mortgage Corporation, Better Real Estate, LLC, Better Settlement Services,
                            LLC, Better Cover, LLC, Better Connect, and Better Inspect, LLC are separate operating
                            subsidiaries of Better Home & Finance Holding Company. Each company is a separate legal
                            entity operated and managed through its own management and governance structure as required
                            by its state of incorporation, and applicable and legal and regulatory requirements.
                            Products not available in all states.
                        </p>

                        <p>
                            Any unauthorized use of any proprietary or
                            intellectual property is strictly prohibited. All trademarks, service marks, trade names,
                            logos, icons, and domain names are proprietary to Better Home & Finance Holding Company.
                            Better Home & Finance Holding Company trademarks are federally registered with the U. S.
                            Patent and Trademark Office. Better Cover is a registered trademark with the U.S. Patent
                            and Trademark Office and is owned by Better Cover, LLC.
                        </p>
                    </div>
                </div>
            </div>

        </footer>
    );
}
