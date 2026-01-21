import { KnightIcon } from './chess-icons';

export function LoadingScreen() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      {/* Animated Knight */}
      <div className="relative">
        <div className="w-24 h-24 bg-primary rounded-3xl flex items-center justify-center shadow-xl shadow-primary/30 animate-bounce">
          <KnightIcon className="w-14 h-14 text-primary-foreground" />
        </div>
        
        {/* Pulsing rings */}
        <div className="absolute inset-0 w-24 h-24 bg-primary/30 rounded-3xl animate-ping" />
      </div>

      {/* Loading text */}
      <div className="mt-8 text-center">
        <h2 className="text-xl font-bold text-foreground mb-2">Загружаем данные</h2>
        <p className="text-muted-foreground">Подключаемся к Lichess...</p>
      </div>

      {/* Progress dots */}
      <div className="flex gap-2 mt-6">
        <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
        <div className="w-3 h-3 bg-accent rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
        <div className="w-3 h-3 bg-secondary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
      </div>
    </div>
  );
}
