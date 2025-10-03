// components/AboutUsFooter.jsx

import { Separator } from "@radix-ui/react-separator";

export default function AboutUsFooter() {
  return (
    <footer className="bg-accentBorderInverseSecondary h-screen w-full mb-28 section ">
      <div className="flex mt-26 mb-40 flex-row align-items-center justify-evenly gap-20 px-6 py-6 md:px-10 lg:px-16 xl:px-20 2xl:px-40">

        <div className="h-15vw font-[BetterSans]  w-20vw min-h-[40px] min-w-[120px] max-h-[80px] max-w-[240px]">
          {/* Logo */}
          <a href="/" className="flex items-center">
            <img
              src="https://media.better.com/brand-update-2021/partner-logos/better-logo.svg"
              alt="Company Logo"
              className="h-10 w-auto"
            />
          </a>

          <p className="text-sm mt-5 p-0.5">Better Mortgage Corporation is a direct lender dedicated to providing a fast, transparent digital mortgage experience backed by superior customer support.</p>
        </div>

        {/* Column 1 – Contact Us */}
        <div className="flex-shrink flex-grow basis-0 hover:h-15vw  w-10vw min-h-[40px] min-w-[120px] max-h-[80px] max-w-[240px]">
          <h4 className="font-bold text-textPrimary leading-heading hover:underline m-0 p-0 tracking-normal w-auto text-base md:text-lg">Contact Us</h4>
          <ul className="space-y-2 md:mt-6">
            <li><a href="/schedule" className="hover-gradient-effect hover:underline block py-1 text-link styles_hover-gradient-effect__AIX_8">Schedule a conversation</a></li>
            <li><a href="mailto:hello@better.com" className="hover-gradient-effect hover:underline block py-1 text-link styles_hover-gradient-effect__AIX_8">hello@better.com</a></li>
            <li><a href="tel:415-523-8837" className="hover-gradient-effect hover:underline block py-1 text-link styles_hover-gradient-effect__AIX_8">415-523-8837</a></li>
            <li><a href="/faq" className="hover-gradient-effect hover:underline block py-1 text-link styles_hover-gradient-effect__AIX_8">FAQ</a></li>
            <li><a href="/resources" className="hover-gradient-effect hover:underline block py-1 text-link styles_hover-gradient-effect__AIX_8">Resources</a></li>
          </ul>
        </div>

        {/* Column 3 – Legal */}
        <div className="flex-shrink flex-grow basis-0 h-15vw w-10vw min-h-[40px] min-w-[120px] max-h-[80px] max-w-[240px]">
          <h3 className="font-bold text-textPrimary hover:underline leading-heading m-0 p-0 tracking-normal w-auto text-base md:text-lg">Legal</h3>
          <ul className="mt-2 space-y-2 md:mt-6">
            <li><a href="/legal" className="hover-gradient-effect hover:underline block py-1 text-link styles_hover-gradient-effect__AIX_8">NMLS Consumer Access</a></li>
            <li><a href="/privacy-policy" className="hover-gradient-effect hover:underline block py-1 text-link styles_hover-gradient-effect__AIX_8">Privacy Policy</a></li>
            <li><a href="/terms-of-use" className="hover-gradient-effect hover:underline block py-1 text-link styles_hover-gradient-effect__AIX_8">Terms of Use</a></li>
            <li><a href="/licensing-disclosure" className="hover-gradient-effect hover:underline block py-1 text-link styles_hover-gradient-effect__AIX_8">Licensing Disclosure</a></li>
            <li><a href="/disclosures" className="hover-gradient-effect hover:underline block py-1 text-link styles_hover-gradient-effect__AIX_8">Affiliated Business</a></li>
          </ul>
        </div>
      </div>

      <Separator className="mx-12" />
      <div className="mt-12 border-t border-gray-800 text-xs text-left pt-6 px-5 text-gray-500">
        © {new Date().getFullYear()} Better Home & Finance Holding Company and/or its affiliates. Better is a family of companies.
        Better Mortgage Corporation provides home loans; Better Real Estate, LLC and Better Real Estate California Inc License # 02164055
        provides real estate services; Better Cover, LLC sells insurance products; and Better Settlement Services provides title insurance
        services; Better Connect, LLC dba Better Attorney Match provides real estate attorney connection services; and Better Inspect, LLC
        provides home inspection services. All rights reserved.
        <br />

        Home lending products offered by Better Mortgage Corporation. Better Mortgage Corporation is a direct lender. NMLS #330511.
        1 World Trade Center, 80th Floor, New York, NY 10007. Loans made or arranged pursuant to a California Finance Lenders Law License.
        Not available in all states. Equal Housing Lender. NMLS Consumer Access
      </div>
    </footer>
  );
}
