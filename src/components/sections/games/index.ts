import type { ComponentType } from "react";
import "./games.css";
import { CrashScreen } from "./CrashScreen";
import { DiceScreen } from "./DiceScreen";
import { HiLoScreen } from "./HiLoScreen";
import { MinesScreen } from "./MinesScreen";
import { PlinkoScreen } from "./PlinkoScreen";
import { TowerScreen } from "./TowerScreen";

// The 2D stage of Section 03: each Original as a playing game screen, keyed by its id in lib/originals.
export const GAME_SCREENS: Record<string, ComponentType> = { plinko: PlinkoScreen, mines: MinesScreen, dice: DiceScreen, crash: CrashScreen, tower: TowerScreen, hilo: HiLoScreen };
