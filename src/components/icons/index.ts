import { createElement } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Download,
  Edit3,
  MapPin,
  MicOff,
  Plus,
  Printer,
  RotateCcw,
  Scissors,
  ShieldAlert,
  Square,
  Volume2,
  VolumeX,
  type LucideIcon,
} from 'lucide-react';
import { LucideIconFrame } from './IconFrame.tsx';
import type { IconProps } from './types.ts';

// Core tokens & primitives
export { ICON_TOKENS, ICON_EASE_DRAW, ICON_EASE_TACTILE } from './types.ts';
export type { IconProps, IconAnimationMode } from './types.ts';
export { IconFrame, LucideIconFrame } from './IconFrame.tsx';

// Category 1: Financial Icons
export {
  LoanCalculatorIcon,
  InvestmentIcon,
  SavingsIcon,
  RepaymentIcon,
  FinancialGrowthIcon,
  RiskAnalysisIcon,
  BalanceSheetIcon,
} from './FinancialIcons.tsx';

// Category 2: Business Icons
export {
  BusinessPlanningIcon,
  EntrepreneurshipIcon,
  AgricultureIcon,
  DairyBusinessIcon,
  LocalMarketplaceIcon,
  BusinessFeasibilityIcon,
} from './BusinessIcons.tsx';

// Category 3: Technology Icons
export {
  AiAssistantIcon,
  VoiceInteractionIcon,
  DataVerificationIcon,
  AnalyticsIcon,
  MultilingualSupportIcon,
} from './TechnologyIcons.tsx';

// Category 4: Interface & Brand Icons
export {
  GraminSaathiMark,
  DashboardIcon,
  DocumentsIcon,
  ReportsIcon,
  SettingsIcon,
  NotificationsIcon,
  NavigationIcon,
} from './InterfaceIcons.tsx';

function wrapLucide(icon: LucideIcon) {
  return function WrappedLucideIcon(props: IconProps) {
    return createElement(LucideIconFrame, { icon, inheritColor: true, ...props });
  };
}

// Consistent 1.75px stroke Lucide-backed UI primitives
export const ArrowLeftIcon = wrapLucide(ArrowLeft);
export const ArrowRightIcon = wrapLucide(ArrowRight);
export const ChevronDownIcon = wrapLucide(ChevronDown);
export const ChevronLeftIcon = wrapLucide(ChevronLeft);
export const ChevronRightIcon = wrapLucide(ChevronRight);
export const ChevronUpIcon = wrapLucide(ChevronUp);
export const PlusIcon = wrapLucide(Plus);
export const AlertTriangleIcon = wrapLucide(AlertTriangle);
export const CheckCircleIcon = wrapLucide(CheckCircle2);
export const ShieldAlertIcon = wrapLucide(ShieldAlert);
export const EditIcon = wrapLucide(Edit3);
export const DownloadIcon = wrapLucide(Download);
export const PrinterIcon = wrapLucide(Printer);
export const CheckSquareIcon = wrapLucide(CheckSquare);
export const SquareIcon = wrapLucide(Square);
export const RotateCcwIcon = wrapLucide(RotateCcw);
export const MapPinIcon = wrapLucide(MapPin);
export const ScissorsIcon = wrapLucide(Scissors);
export const MicOffIcon = wrapLucide(MicOff);
export const VolumeOnIcon = wrapLucide(Volume2);
export const VolumeOffIcon = wrapLucide(VolumeX);
