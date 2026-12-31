import { pros } from "./pros.js";

// No sign-in in this prototype: every /pro screen shows this sample pro. See
// lib/erpSeed.js for the leads and orders that go with it.
export const currentPro = pros.find((pro) => pro.slug === "sofia-reyes");
