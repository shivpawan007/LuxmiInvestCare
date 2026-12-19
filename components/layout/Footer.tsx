"use client";

import Link from "next/link";
import Image from "next/image";

import {
    MapPin,
    Phone,
    Mail,
} from "lucide-react";

import {
    FaFacebook,
    FaInstagram,
    FaLinkedin,
    FaYoutube,
} from "react-icons/fa";

const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    { label: "Services", href: "/services" },
    { label: "Investment Calculators", href: "/calculators" },
  { label: "Investor Education", href: "/investor-education" },
  { label: "Book a consultation", href: "https://wa.me/919650060044?text=Hello%20Luxmi%20InvestCare%2C%20I%20would%20like%20to%20book%20a%20consultation." },
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Disclosures", href: "/disclosures" },
];

const services = [
    "Mutual Funds",
    "SIP Investments",
    "Investor Education",
    "Investor Support",
];

export default function Footer() {
    return (
        <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-white">

            <div className="container-custom py-20">

                <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

                    {/* Company */}
                    <div>

                        <Image
                            src="/images/luxmi-logo.png"
                            alt="Luxmi InvestCare"
                            width={70}
                            height={70}
                            className="h-[70px] w-[70px] object-contain"
                        />

                        <p className="leading-8 text-slate-300">
                            Helping investors understand investment products
                            through investor education, transparent information
                            and disciplined investing.
                        </p>

                    </div>

                    {/* Quick Links */}
                    <div>

                        <h3 className="mb-6 text-xl font-bold">
                            Quick Links
                        </h3>

                        <ul className="space-y-4">

                            {quickLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="transition duration-300 hover:text-green-400"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}

                        </ul>

                    </div>

                    {/* Services */}
                    <div>

                        <h3 className="mb-6 text-xl font-bold">
                            Services
                        </h3>

                        <ul className="space-y-4 text-slate-300">

                            {services.map((service) => (
                                <li key={service}>
                                    {service}
                                </li>
                            ))}

                        </ul>

                    </div>

                    {/* Contact */}
                    <div>

                        <h3 className="mb-6 text-xl font-bold">
                            Contact Us
                        </h3>

                        <div className="space-y-5">

                            <a
                                href="tel:+919650060044"
                                className="flex items-start gap-3 transition hover:text-green-400"
                            >
                                <Phone className="mt-1 h-5 w-5 text-green-400" />
                                <span>+91 9650060044</span>
                            </a>

                            <a
                                href="mailto:info@luxmiinvestcare.com"
                                className="flex items-start gap-3 transition hover:text-green-400"
                            >
                                <Mail className="mt-1 h-5 w-5 text-green-400" />

                                <span className="break-all">
                                    info@luxmiinvestcare.com
                                </span>

                            </a>

                            <div className="flex items-start gap-3">

                                <MapPin className="mt-1 h-5 w-5 text-green-400" />

                                <span>
                                    1063, D-Block,
                                    <br />
                                    Street-6,
                                    <br />
                                    Sanjay Enclave,
                                    <br />
                                    Faridabad – 121005
                                </span>

                            </div>

                        </div>

                        {/* Social Icons */}
                        <div className="mt-8 flex gap-5" aria-label="Official Luxmi InvestCare social profiles">

                            <a
                                href="https://www.facebook.com/luxmiinvestcare"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Luxmi InvestCare Official Facebook Page"
                                title="Luxmi InvestCare Official Facebook Page"
                            >
                                <FaFacebook className="text-2xl transition duration-300 hover:scale-110 hover:text-green-400" />
                            </a>

                            <a
                                href="https://www.instagram.com/luxmiinvestcare"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Luxmi InvestCare Official Instagram Profile"
                                title="Luxmi InvestCare Official Instagram Profile"
                            >
                                <FaInstagram className="text-2xl transition duration-300 hover:scale-110 hover:text-green-400" />
                            </a>

                            <a
                                href="https://www.linkedin.com/in/luxmiinvestcare"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Luxmi InvestCare Official LinkedIn Profile"
                                title="Luxmi InvestCare Official LinkedIn Profile"
                            >
                                <FaLinkedin className="text-2xl transition duration-300 hover:scale-110 hover:text-green-400" />
                            </a>

                            <a
                                href="https://www.youtube.com/@luxmiinvestcare"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Luxmi InvestCare Official YouTube Channel"
                                title="Luxmi InvestCare Official YouTube Channel"
                            >
                                <FaYoutube className="text-2xl transition duration-300 hover:scale-110 hover:text-green-400" />
                            </a>

                        </div>

                    </div>

                </div>

                {/* Divider */}
                <div className="mt-16 border-t border-slate-800 pt-10">

                    <p className="text-center text-sm leading-7 text-slate-400">
                        Mutual Fund investments are subject to market risks, read all scheme related documents carefully. This communication is for investor education and awareness only and not intended to influence any investment decision. Office hours: Open all days, 8 AM - 8 PM.
                        The information provided on this website is intended for investor education and general information purposes.
                    </p>

                    <p className="mt-5 text-center text-sm font-medium text-green-400">
                        AMFI-registered Mutual Fund Distributor | ARN: 365140
                    </p>

                    <p className="mt-3 text-center text-sm text-slate-500">
                        © {new Date().getFullYear()} Luxmi InvestCare.
                        All Rights Reserved.
                    </p>

                    <p className="mt-2 text-center text-xs text-slate-600">
                        Investor Education & Investment Awareness.
                    </p>

                </div>

            </div>

        </footer>
    );
}