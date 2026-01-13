import { useState } from "react";
import { Header } from "../components/Header.tsx";

type LoginPageProps = {
    mode: boolean;
    setMode: React.Dispatch<React.SetStateAction<boolean>>;
}

export const LoginPage = ({mode, setMode}:LoginPageProps) => {
    const [login, setLogin] = useState<boolean>(false);
    const [username, setUsername] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [confirmPassword, setConfirmPassword] = useState<string>('');

    const onSubmitLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        
        const { data, error } = await supabase.auth.signInWithPassword({
            email: username, // Assuming username is an email
            password: password,
        });

        if (error) {
            alert(error.message);
        } else {
            dispatch(setCredentials(data.user));
            // Redirect to Dashboard here
        }
    };
    function onSubmitRegister(){

    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
            <Header mode={mode} setMode={setMode} />
            {/* Main container to hold both the login and the registration */}
            {/* I was debating whether to make a 2 individual pages or not, but I decided against it and just make it work with 1 page and used states */}
            <main className="flex flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
                <div className="flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900 md:flex-row">
            
                    {/* Left is for the information, catchphrase, this is the main landing page after, I suck at making it catchy tho T_T */}
                    <div className="relative flex w-full flex-col justify-center bg-linear-to-br from-blue-600 to-indigo-700 p-8 text-white md:w-1/2 lg:p-12">
                        <div className="relative z-10">
                        <h2 className="text-3xl font-bold tracking-tight">
                            {login ? "Welcome Back!" : "Join the Community"}
                        </h2>
                        <p className="mt-4 text-blue-100">
                            {login 
                            ? "Log in to share your latest stories and engage with readers worldwide." 
                            : "Create an account to start your blogging journey and connect with other creators."}
                        </p>
                        </div>
                        {/* Subtle background decoration */}
                        <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-white/10 blur-3xl"></div>
                    </div>

                    {/* Right is for the forms */}
                    <div className="w-full p-8 md:w-1/2 lg:p-12">
                        <div className="w-full max-w-sm mx-auto">
                        <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                            {login ? "Sign In" : "Register"}
                        </h3>
                        
                        <form 
                            onSubmit={login ? onSubmitLogin : onSubmitRegister} 
                            className="mt-6 flex flex-col gap-4"
                        >
                            <div className="space-y-1">
                            <label className="text-sm font-medium text-slate-700 dark:text-slate-300" htmlFor="username">Username</label>
                            <input 
                                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-slate-900 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-blue-400"
                                type="text" 
                                value={username} 
                                onChange={(e) => setUsername(e.target.value)} 
                                placeholder="Enter your username"
                                id="username" 
                            />
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300" htmlFor="password">Password</label>
                                <input 
                                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-slate-900 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-blue-400"
                                    type="password" 
                                    value={password} 
                                    onChange={(e) => setPassword(e.target.value)} 
                                    placeholder="••••••••"
                                    id="password" 
                                />
                            </div>

                            {!login && (
                                <div className="space-y-1 transition-all">
                                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300" htmlFor="confirmPass">Confirm Password</label>
                                    <input 
                                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-slate-900 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-blue-400"
                                    type="password" 
                                    value={confirmPassword} 
                                    onChange={(e) => setConfirmPassword(e.target.value)} 
                                    placeholder="Repeat your password"
                                    id="confirmPass" 
                                    />
                                </div>
                            )}

                            <button className="mt-2 w-full cursor-pointer rounded-lg bg-blue-600 py-2.5 font-semibold text-white shadow-md transition-all hover:bg-blue-700 active:scale-[0.98] dark:bg-blue-500 dark:hover:bg-blue-400">
                            {login ? "Sign In" : "Create Account"}
                            </button>
                        </form>

                        <p className="mt-8 text-center text-sm text-slate-600 dark:text-slate-400">
                            {login ? "Don't have an account?" : "Already have an account?"}{' '}
                            <button 
                            onClick={() => setLogin(prev => !prev)}
                            className="cursor-pointer font-semibold text-blue-600 hover:underline dark:text-blue-400"
                            >
                            {login ? "Sign up" : "Log in"}
                            </button>
                        </p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}