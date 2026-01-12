import { Moon, Sun, User } from "lucide-react"
import type React from "react"

type HeaderProps = {
    mode: boolean;
    setMode: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Header = ({mode, setMode}:HeaderProps) => {
    
    function setEnvironmentMode(){
        setMode(prev=>!prev);
    }

    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                
                {/* Logo / Title Section */}
                <h1 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-50">
                Basic Blog Website <span className="hidden sm:inline text-slate-500 font-normal">By</span> 
                <span className="ml-1 bg-linear-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent font-bold">
                    CONCHAS, Robert
                </span>
                </h1>

                {/* Actions Section */}
                <div className="flex items-center gap-3">
                
                {/* Dark Mode Toggle */}
                <button 
                    type="button" 
                    onClick={setEnvironmentMode}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-50 transition-colors dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"
                    aria-label="Toggle theme"
                >
                    {mode ? <Moon size={20} color="white" /> : <Sun size={20} color="black" />}
                </button>

                {/* GitHub Link */}
                <a 
                    href="https://github.com/chasz0" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-slate-800 dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-200"
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 0.5C5.37 0.5 0 5.84 0 12.43C0 17.27 2.9 21.43 7.06 23.29C7.83 23.64 8.62 23.49 9.21 23.06C9.78 22.63 10.16 21.91 10.16 21.11V20.09C10.16 19.82 9.96 19.6 9.7 19.57L7.91 19.32C7.33 19.21 7.03 19.03 6.85 18.84C6.66 18.64 6.54 18.41 6.37 18.06C6.35 18.03 6.33 17.99 6.32 17.96L6.31 17.94C6.19 17.71 6.09 17.5 5.98 17.31C6.1 17.41 6.21 17.52 6.31 17.64C6.65 18 7.13 18.6 7.92 18.71C8.32 18.77 8.71 18.77 8.99 18.75C9.13 18.75 9.25 18.74 9.33 18.73C9.38 18.72 9.41 18.72 9.44 18.72L9.46 18.71L9.47 18.71C9.74 18.67 9.93 18.45 9.92 18.19L9.92 18.17C9.93 18.15 9.93 18.12 9.93 18.08C9.94 18 9.95 17.9 9.98 17.78C10.04 17.54 10.15 17.33 10.32 17.21C10.49 17.08 10.57 16.86 10.52 16.65C10.46 16.44 10.29 16.29 10.07 16.26C9.73 16.23 9.15 16.11 8.57 15.91C7.97 15.7 7.44 15.41 7.12 15.05C6.65 14.53 6.42 14.13 6.29 13.69C6.15 13.24 6.12 12.71 6.12 11.89C6.12 10.75 6.72 9.79 7 9.49C7.12 9.34 7.16 9.14 7.1 8.96C6.96 8.57 6.79 7.96 6.73 7.41C6.69 7.13 6.69 6.9 6.72 6.74C6.74 6.63 6.76 6.58 6.77 6.57C6.79 6.56 6.85 6.55 6.98 6.57C7.15 6.61 7.37 6.69 7.61 6.81C8.1 7.05 8.61 7.41 8.93 7.66C9.07 7.78 9.26 7.81 9.43 7.75C9.83 7.61 10.99 7.32 12 7.3C13 7.32 14.1 7.6 14.5 7.75C14.67 7.81 14.87 7.78 15.01 7.66C15.32 7.41 15.83 7.05 16.32 6.81C16.57 6.69 16.79 6.61 16.96 6.57C17.09 6.55 17.15 6.56 17.16 6.57C17.17 6.58 17.2 6.63 17.22 6.74C17.25 6.9 17.24 7.13 17.21 7.41C17.15 7.96 16.98 8.57 16.84 8.96C16.77 9.14 16.81 9.34 16.94 9.49C17.22 9.79 17.82 10.75 17.82 11.89C17.82 12.71 17.78 13.24 17.65 13.69C17.52 14.13 17.29 14.53 16.81 15.05C16.5 15.41 15.96 15.7 15.37 15.91C14.79 16.11 14.21 16.23 13.87 16.26C13.7 16.28 13.55 16.38 13.46 16.53C13.38 16.68 13.38 16.86 13.46 17.02C13.73 17.56 13.78 17.97 13.78 18.04V21.13C13.78 21.92 14.15 22.63 14.73 23.07C15.31 23.5 16.09 23.65 16.86 23.31C21.06 21.46 24 17.3 24 12.43C24 5.84 18.62 0.5 12 0.5Z" fill="currentColor" />
                    </svg>
                    <span className="hidden md:inline">GitHub</span>
                </a>
                <a 
                    href="https://chasportfolio.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-lg bg-blue-900 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-blue-800 dark:bg-blue-50 dark:text-slate-900 dark:hover:bg-slate-200"
                >   
                    <User size={18} color={ mode? 'black': 'white' } />
                    <span className="hidden md:inline">Portfolio</span>
                </a>

                </div>
            </div>
        </header>
    )
}