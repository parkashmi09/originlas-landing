import type { ComponentType } from "react";
import "./games.css";
import { CrashScreen } from "./CrashScreen";
import { DiceScreen } from "./DiceScreen";
import { KenoScreen } from "./KenoScreen";
import { LimboScreen } from "./LimboScreen";
import { BlackjackScreen } from "./BlackjackScreen";
import { ArrowBowScreen } from "./ArrowBowScreen";
import { TowerScreen } from "./TowerScreen";
import { MinesScreen } from "./MinesScreen";
import { PlinkoScreen } from "./PlinkoScreen";
import { WheelScreen } from "./WheelScreen";

// The 2D stage of Section 03: each Original as a playing game screen, keyed by its id in lib/originals.
export const GAME_SCREENS: Record<string, ComponentType> = { crash: CrashScreen, wheel: WheelScreen, keno: KenoScreen, mines: MinesScreen, dice: DiceScreen, plinko: PlinkoScreen, limbo: LimboScreen, tower: TowerScreen, blackjack: BlackjackScreen, arrowbow: ArrowBowScreen };
