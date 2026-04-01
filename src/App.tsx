/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Instagram, 
  Twitter, 
  Mail, 
  Globe, 
  MessageSquare, 
  Share2, 
  Sparkles
} from 'lucide-react';
import { motion } from 'motion/react';

interface LinkItem {
  title: string;
  url: string;
  icon: React.ReactNode;
  subtitle?: string;
  image?: string;
  centered?: boolean;
}

const links: LinkItem[] = [
  {
    title: "Portfolio",
    url: "https://www.karde.me/ankush",
    icon: <Globe className="w-5 h-5" />,
    centered: true
  },
  {
    title: "Instagram",
    url: "https://instagram.com/xd.ankush",
    icon: <Instagram className="w-5 h-5" />,
    centered: true
  },
  {
    title: "Discord",
    url: "https://discord.com/users/801511431790133250",
    icon: <MessageSquare className="w-5 h-5" />,
    centered: true
  },
  {
    title: "X.com",
    url: "https://x.com/xd_ankush_",
    icon: <Twitter className="w-5 h-5" />,
    centered: true
  },
  {
    title: "Gmail",
    url: "mailto:ankushextras04@gmail.com",
    icon: <Mail className="w-5 h-5" />,
    centered: true
  }
];

export default function App() {
  return (
    <div className="min-h-screen relative overflow-hidden font-sans text-white">
      {/* Background Gradient */}
      <div className="fixed inset-0 z-0 bg-[#020617]">
        {/* Main Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a192f] via-[#020617] to-black opacity-90" />
        
        {/* Atmospheric Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-900/20 blur-[120px]" />
        
        {/* Center Radial Highlight */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(15,23,42,0.3),transparent_80%)]" />
      </div>

      {/* Main Content */}
      <main className="relative z-10 max-w-xl mx-auto px-4 py-16 flex flex-col items-center min-h-screen">
        
        {/* Profile Section - Now a Symbol */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center mb-12"
        >
          <div className="relative mb-6">
            <div className="w-24 h-24 rounded-full border-4 border-white/30 bg-white/10 backdrop-blur-md overflow-hidden shadow-2xl">
              <img 
                src="https://i.ibb.co/Ps48tYtW/profile.jpg" 
                alt="Profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white drop-shadow-lg mb-2 tracking-tight">@ankushae</h1>
          <div className="flex items-center gap-2 opacity-80">
            <Instagram className="w-4 h-4" />
            <span className="text-sm font-medium">xd.ankush</span>
          </div>
        </motion.div>

        {/* Links Section */}
        <div className="w-full space-y-4 mb-12">
          {links.map((link, index) => (
            <motion.a
              key={link.title}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group block w-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300 rounded-2xl p-5 shadow-xl active:scale-[0.98]"
            >
              <div className="flex items-center justify-center">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 flex items-center justify-center text-white">
                    {link.icon}
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-white tracking-wider uppercase text-sm">{link.title}</p>
                    {link.subtitle && (
                      <p className="text-xs text-white/60 mt-0.5">{link.subtitle}</p>
                    )}
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Footer removed as requested */}
      </main>
    </div>
  );
}
