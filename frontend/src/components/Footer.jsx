import React from "react";

const Footer = () => {
  return (
    <footer className=" dark:bg-black  dark:text-white bg-slate-900 text-white p-10 grid gap-5 selection-bg-yellow
      grid-cols-[repeat(auto-fit,_minmax(200px,_1fr))]"
    >
      
      {/* LOGO */}
      <div>
        <h3 className="text-xl mb-2.5">🛒 MyShop</h3>
        <p className="text-slate-300 text-sm">Sifatli telefonlar, qulay narxlar</p>
      </div>

      {/* CONTACT */}
      <div>
        <p className="text-slate-300 text-sm">📞 +998 97 050 64 46</p>
        <p className="text-slate-300 text-sm">📧 muhammadrizosaidvaliyev605@gmail.com</p>
      </div>

      {/* COPYRIGHT */}
      <div className="col-span-full text-center mt-5 text-slate-400 text-xs">
        © 2026 MyShop. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
