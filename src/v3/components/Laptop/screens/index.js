import { NativeModules, TotalGharApp, WanderobeUpgrade } from './MobileScreens';
import { LoveyaEditor, TotalGharAdmin, ZuummFlights } from './WebScreens';
import { GameRules, TotalGharOrders, ZuummPayments } from './BackendScreens';
import { NotoSummary, ToolLoop, TravelAssistant } from './AiScreens';
import Finder from './Finder';

// One screen per project, in the order of data/topics.js, then the own projects.
export const screens = [
  TotalGharApp,
  WanderobeUpgrade,
  NativeModules,
  TotalGharAdmin,
  ZuummFlights,
  LoveyaEditor,
  TotalGharOrders,
  ZuummPayments,
  GameRules,
  TravelAssistant,
  NotoSummary,
  ToolLoop,
  Finder,
];
