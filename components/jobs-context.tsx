"use client";
import { createContext, useContext } from "react";
import type { Job } from "@/lib/data";
const Ctx = createContext<Job[]>([]);
export const useJobs = () => useContext(Ctx);
export const JobsProvider = ({ jobs, children }: { jobs: Job[]; children: React.ReactNode }) => <Ctx.Provider value={jobs}>{children}</Ctx.Provider>;
