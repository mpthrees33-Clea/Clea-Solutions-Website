import { Geist, Nunito, Overpass } from "next/font/google";

/** Sales Hub runs in Geist. Two reps picked their own; Overpass descends from US highway signs. */
const geist = Geist({ subsets: ["latin"], variable: "--f-hub", display: "swap" });
const overpass = Overpass({ subsets: ["latin"], variable: "--f-road", weight: ["600", "800"], display: "swap" });
const nunito = Nunito({ subsets: ["latin"], variable: "--f-sky", weight: ["500", "800"], display: "swap" });

export const hubFonts = `${geist.variable} ${overpass.variable} ${nunito.variable}`;
