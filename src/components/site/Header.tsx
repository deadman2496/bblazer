"use client";
import { Search, ShoppingBag, User } from "lucide-react";
import Link from "next/link";
import Navbar from "./navbar";


export default function Header() {
  return (
    <Navbar
      tabs={[
        { key: "Best-sellers",     label: "Best Sellers" },
        { key: "glasses",       label: "glasses" },
        { key: "pins",     label: "pins" },
        { key: "clothing", label: "clothing" },
      ]}
      logo={<span className="font-serif text-xl font-extrabold tracking-wide">Bougie Blazer</span>}
      cartCount={0}
      sticky
      headerHeight={64}
    />
  );
}