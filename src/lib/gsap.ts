"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/** Animations only run when the user has not asked for reduced motion. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/** One motion language for the whole site: change it here, not per component. */
export const ENTER = { duration: 0.9, ease: "power3.out", y: 24, stagger: 0.08, start: "top 90%" };

export { gsap, ScrollTrigger, SplitText, useGSAP };
