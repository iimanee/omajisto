import React, { useState } from 'react'
import mail from "../assets/img/mail-line.png"
import twitter from "../assets/img/twitter-x-line.png"
import youtube from "../assets/img/youtube-line.png"
import instagram from "../assets/img/instagram-line.png"
import tiktok from "../assets/img/tiktok-line.png"

const Footer = () => {

  const socials = [
  { label: "Twitter", icon: twitter },
  { label: "YouTube", icon: youtube },
  { label: "Instagram", icon: instagram },
  { label: "TikTok", icon: tiktok },
  { label: "Email", icon: mail },
];

const footerLinks = [
    {
      title: "About",
      links: ["Our Story", "Careers", "Press", "Sustainability"]
    },
    {
      title: "Customer Care",
      links: ["Contact Us", "Shipping", "Returns", "Size Guide"]
    },
    {
      title: "Account",
      links: ["Sign In", "Register", "Order Status", "Wishlist"]
    },
    {
      title: "Legal",
      links: ["Privacy Policy", "Terms of Service", "Cookie Policy"]
    }
 ];

  return (
    <footer className="bg-[#2a2a2a] w-full max-w-[1400px] rounded-[20px] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)] mx-auto">
      <div className="px-12 pt-14 pb-8 text-[#e8e8e8] font-dm">
        
        {/* Top */}
        <div className="flex flex-col lg:flex-row justify-between gap-6 mb-12">
          
          {/* Social media icons */}
          <div className="flex gap-4">
            {socials.map(({ icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="w-[42px] h-[42px] rounded-full border border-[#404040]
                  bg-white/5 flex items-center justify-center text-[#a0a0a0]
                  transition-all duration-300 hover:text-[#7c3aed]
                  hover:border-[#7c3aed] hover:bg-[#7c3aed]/10 hover:-translate-y-0.5"
              >
              <img src={icon} alt={label} className="w-5 h-5" />
              </a>
            ))}
          </div>

        {/* Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-x-10 gap-y-12 pb-12 border-b border-[#404040]">
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="font-outfit font-semibold text-sm mb-5">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-[#a0a0a0] transition hover:text-[#7c3aed] hover:translate-x-1 inline-block"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Brand */}
        <div className="py-12 text-center">
          <p
            className="font-outfit font-extrabold leading-none
            text-[clamp(4rem,12vw,9rem)]
            bg-gradient-to-br from-white to-[#a0a0a0]
            bg-clip-text text-transparent animate-fadeUp">
            OMAJISTO
          </p>
        </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
