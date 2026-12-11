import { useEffect } from 'react';
import { Check, Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  useEffect(() => {
    const color = theme === 'dark' ? '#171717' : '#fff';
    document.querySelector("meta[name='theme-color']")?.setAttribute('content', color);
  }, [theme]);
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full" aria-label="Cambiar tema">
          <Sun className="size-5 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
          <Moon className="absolute size-5 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
          <span className="sr-only">Cambiar tema</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme('light')}>Claro<Check size={14} className={cn('ms-auto', theme !== 'light' && 'hidden')} /></DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme('dark')}>Oscuro<Check size={14} className={cn('ms-auto', theme !== 'dark' && 'hidden')} /></DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme('system')}>Sistema<Check size={14} className={cn('ms-auto', theme !== 'system' && 'hidden')} /></DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
