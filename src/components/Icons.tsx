import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

const baseProps = (size: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className,
  'aria-hidden': true,
});

export const GridIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
  </svg>
);

export const ActiveCellIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M3 8h18M3 14h18M8 3v18M15 3v18" opacity="0.35" />
    <rect x="8" y="8" width="7" height="6" strokeWidth="2.2" />
    <rect x="13.8" y="12.8" width="2.5" height="2.5" fill="currentColor" stroke="none" />
  </svg>
);

export const FormulaFxIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M7 19c1.2 0 1.8-.9 2.2-2.6l1.6-7.8C11.2 6.5 12 5 13.7 5c.6 0 1.1.2 1.4.4" />
    <path d="M7.5 10.5h4.5" />
    <path d="M14.5 11.5l4 5.5M18.5 11.5l-4 5.5" />
  </svg>
);

export const SheetTabsIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <rect x="3" y="4" width="18" height="12" rx="1.5" />
    <path d="M3 16l2 4h5l1.5-4M11.5 16l1.5 4h5l1.5-4" />
  </svg>
);

export const CheckCellIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
    <path d="M8 12.3l2.7 2.7 5.5-5.8" />
  </svg>
);

export const LockAnchorIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
    <circle cx="12" cy="15.5" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

export const ProjectBoardIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <rect x="4" y="4" width="16" height="17" rx="2" />
    <path d="M8 2.5v3M16 2.5v3M8 10h8M8 14h5" />
  </svg>
);

export const WorkbookFileIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M6 3h8l5 5v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
    <path d="M14 3v5h5" />
    <path d="M8.5 12h7M8.5 15.5h7M11.5 12v6.5" />
  </svg>
);

export const TeacherPenIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M4 20h4l10.5-10.5a2 2 0 0 0-2.8-2.8L5.2 17.2 4 20z" />
    <path d="M13.5 8.5l2.8 2.8" />
    <path d="M12 20h8" />
  </svg>
);

export const ProgressChartIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M4 20h16" />
    <rect x="6" y="12" width="3" height="6" rx="0.5" />
    <rect x="10.8" y="8.5" width="3" height="9.5" rx="0.5" />
    <rect x="15.5" y="5" width="3" height="13" rx="0.5" />
  </svg>
);

export const SourceDocIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H19v18H7.5A2.5 2.5 0 0 0 5 22V4.5z" />
    <path d="M5 19.5A2.5 2.5 0 0 1 7.5 17H19" />
    <path d="M9 7h6M9 10.5h4" />
  </svg>
);

export const ArrowRightIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M5 12h14M13.5 6.5L19 12l-5.5 5.5" />
  </svg>
);

export const DownloadSheetIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M12 4v11M7.5 10.5L12 15l4.5-4.5" />
    <path d="M4.5 18.5h15" />
  </svg>
);

export const LogoMark: React.FC<{ size?: number; className?: string }> = ({
  size = 34,
  className,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 34 34"
    fill="none"
    className={className}
    aria-hidden
  >
    <rect x="1" y="1" width="32" height="32" rx="5" stroke="currentColor" strokeWidth="1.4" />
    <path d="M1 10.5h32M1 20h32M10.5 1v32M20 1v32" stroke="currentColor" strokeWidth="1.1" opacity="0.5" />
    <rect x="10.5" y="10.5" width="9.5" height="9.5" fill="currentColor" />
    <path d="M20 20h4.5v4.5H20z" stroke="currentColor" strokeWidth="1.1" opacity="0.7" />
  </svg>
);

export const HomeIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M4 10.5L12 4l8 6.5V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9.5z" />
    <path d="M9.5 21v-6h5v6" />
  </svg>
);

export const TrailIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <rect x="3" y="15" width="5" height="5" rx="1" />
    <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
    <rect x="16" y="4" width="5" height="5" rx="1" />
    <path d="M5.5 15v-2.5h6M12 9.5V7h6" />
  </svg>
);

export const ExerciseIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
    <path d="M7.5 12l2.8 2.8 6.2-6.4" />
  </svg>
);

export const MaterialsIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16z" />
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M9 7h7M9 10.5h4" />
  </svg>
);

export const MenuIcon: React.FC<IconProps> = ({ size = 20, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M4 6.5h16M4 12h16M4 17.5h16" />
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const ChevronRightIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M9 5l7 7-7 7" />
  </svg>
);

export const ArrowLeftIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M19 12H5M10.5 6.5L5 12l5.5 5.5" />
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M4.5 12.5l5 5L20 6.5" />
  </svg>
);

export const LockOpenIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V7.5a4 4 0 0 1 7.5-2" />
    <circle cx="12" cy="15.5" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

export const EyeIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export const PlayIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M7 4.5l12 7.5-12 7.5v-15z" />
  </svg>
);

export const ResetIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M4.5 10.5A8 8 0 1 1 6 17" />
    <path d="M4.5 4.5v6h6" />
  </svg>
);

export const InfoIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 10.5v5M12 7.5h.01" />
  </svg>
);

export const AlertIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M12 3.5L21 20H3l9-16.5z" />
    <path d="M12 9v4.5M12 16.5h.01" />
  </svg>
);

export const ClockIcon: React.FC<IconProps> = ({ size = 16, className }) => (
  <svg {...baseProps(size, className)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);

export const TargetIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="4.5" />
    <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const LinkIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M10 14a3.5 3.5 0 0 0 5 0l3-3a3.5 3.5 0 0 0-5-5l-1.5 1.5" />
    <path d="M14 10a3.5 3.5 0 0 0-5 0l-3 3a3.5 3.5 0 0 0 5 5l1.5-1.5" />
  </svg>
);

export const PrintIcon: React.FC<IconProps> = ({ size = 18, className }) => (
  <svg {...baseProps(size, className)}>
    <path d="M7 8V3.5h10V8" />
    <rect x="4" y="8" width="16" height="8" rx="1.5" />
    <path d="M7 13h10v7.5H7V13z" />
    <path d="M17 11h.01" />
  </svg>
);