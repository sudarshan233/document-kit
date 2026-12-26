import { z } from "zod";

export const ModeSchema = z.enum(["fcl", "lcl", "air", "rail"]);
