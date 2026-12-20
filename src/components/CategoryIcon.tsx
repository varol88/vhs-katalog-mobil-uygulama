import {
  AppWindow,
  Crown,
  Columns2,
  Layers,
  SlidersHorizontal,
  ShieldCheck,
  KeyRound,
  MoveHorizontal,
  Target,
  GripHorizontal,
  Wrench,
  LayoutGrid,
  Package,
  BookOpen,
} from 'lucide-react';

interface CategoryIconProps {
  name: string;
  className?: string;
  style?: React.CSSProperties;
}

export function CategoryIcon({ name, className = 'w-5 h-5', style }: CategoryIconProps) {
  switch (name) {
    case 'window':
      return <AppWindow className={className} style={style} />;
    case 'crown':
      return <Crown className={className} style={style} />;
    case 'columns':
      return <Columns2 className={className} style={style} />;
    case 'layers':
      return <Layers className={className} style={style} />;
    case 'sliders':
      return <SlidersHorizontal className={className} style={style} />;
    case 'shield':
      return <ShieldCheck className={className} style={style} />;
    case 'key':
      return <KeyRound className={className} style={style} />;
    case 'move-horizontal':
      return <MoveHorizontal className={className} style={style} />;
    case 'target':
      return <Target className={className} style={style} />;
    case 'grip':
      return <GripHorizontal className={className} style={style} />;
    case 'wrench':
      return <Wrench className={className} style={style} />;
    case 'grid':
      return <LayoutGrid className={className} style={style} />;
    case 'package':
      return <Package className={className} style={style} />;
    default:
      return <BookOpen className={className} style={style} />;
  }
}
