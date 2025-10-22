import { TriangleSymbol, CircleSymbol, CrossSymbol, SquareSymbol, PlayStationLogo } from '../PlayStationSymbols';

export default function PlayStationSymbolsExample() {
  return (
    <div className="flex gap-8 items-center p-8 bg-background">
      <TriangleSymbol className="text-primary" size={48} />
      <CircleSymbol className="text-gold" size={48} />
      <CrossSymbol className="text-purple" size={48} />
      <SquareSymbol className="text-primary" size={48} />
      <PlayStationLogo className="text-foreground" size={200} />
    </div>
  );
}
