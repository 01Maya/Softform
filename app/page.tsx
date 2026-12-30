"use client";

import { MotionConfig } from "framer-motion";
import About from "@/components/About";
import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Membership from "@/components/Membership";
import Missions from "@/components/Missions";
import Nav from "@/components/Nav";
import Programs from "@/components/Programs";
import Schedule from "@/components/Schedule";
import Studio from "@/components/Studio";

export default function Page() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <Enquiry />
      <main className="mx-auto max-w-6xl px-4 sm:px-8">
        <Hero />
        <Missions />
        <About />
        <Studio />
        <Programs />
        <Schedule />
        <Membership />
      </main>
      <Footer />
    </MotionConfig>
  );
}
