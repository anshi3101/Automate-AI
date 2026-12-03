import React, { useState } from 'react'
import { Workflow, Bot, Plus, Settings2, UserRound, LogOut } from 'lucide-react'
import { Link,useNavigate } from 'react-router-dom'
import { Button } from "@/components/ui/button"
import { logout } from '../features/auth.js'
import { setUserData } from '../redux/userSlice.js'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useSelector,useDispatch } from 'react-redux'

const hideScrollbar = "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";
 
const darkPanel = "border border-white/10 bg-white/[0.04] shadow-[0_20px_60px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl";
const menuContent = "w-48 rounded-2xl border-white/10 bg-[#1d2026]/95 p-1.5 text-zinc-100 shadow-2xl shadow-black/50 backdrop-blur-xl";
const menuItem = "rounded-xl text-zinc-300 focus:bg-white/10 focus:text-white";
const menuSeparator = "bg-white/10";
const iconBtn = "size-9 rounded-xl border border-white/10 bg-white/[0.05] p-0 text-zinc-300 hover:bg-white/10 hover:text-white";
const whiteBtn = "size-9 rounded-xl border-0 bg-white p-0 text-zinc-900 hover:bg-zinc-200 hover:text-zinc-900";

function Home() {
    const [logoutLoading, setLogoutLoading] = useState(false)
    const { userData } = useSelector(state => state.user)
    const dispatch = useDispatch()

    const navigate = useNavigate()
    const handleLogout = async () => {
    setLogoutLoading(true)
    try {
        await logout()
        dispatch(setUserData(null))
        navigate("/login")
    } catch (error) {
        console.log(error)
    } finally {
        setLogoutLoading(false)
    }
}

    return (
        <div className="relative flex h-dvh flex-col overflow-hidden bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,#2b2f3a_0%,#191b21_55%,#121317_100%)] text-white">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.6)_100%)]"
            />
            <div className="relative z-10 flex min-h-0 flex-1 flex-col">
                <header className="z-30 flex h-16 shrink-0 items-center justify-between px-4 sm:px-6">
                    <Link to="/" className="flex items-center gap-2.5">
                        <span className="grid size-8 place-items-center rounded-lg bg-white text-zinc-900">
                            <Workflow size={17} />
                        </span>
                        <span className="text-sm font-medium tracking-tight">Automate AI</span>
                    </Link>

                    <div className="flex items-center gap-2.5">
                        {/* 1st Dropdown: Workflow / Agents Menu */}
                        <DropdownMenu>
                            <DropdownMenuTrigger render={<Button className={iconBtn} />}>
                                <Workflow size={17} />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className={`w-64 ${menuContent}`}>
                                <DropdownMenuItem
                                    className={menuItem}
                                    render={<Link to="/agents" className="flex items-center gap-2.5 py-2.5" />}
                                >
                                    <Bot size={16} />
                                    <span>My Agents</span>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator className={menuSeparator} />
                                <DropdownMenuItem
                                    className={menuItem}
                                    render={<Link to="/agents/new" className="flex items-center gap-2.5 py-2.5" />}
                                >
                                    <Plus size={16} />
                                    <span>Create New Agent</span>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator className={menuSeparator} />
                                <DropdownMenuItem
                                    className={menuItem}
                                    render={<Link to="/integrations" className="flex items-center gap-2.5 py-2.5" />}
                                >
                                    <Settings2 size={16} />
                                    <span>Integration</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>

                        {/* 2nd Dropdown: User Profile Menu */}
                        <DropdownMenu>
                            <DropdownMenuTrigger
                                render={
                                    <button
                                        type="button"
                                        aria-label="Open profile menu"
                                        className="flex size-9 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.05] text-zinc-300 hover:bg-white/10 hover:text-white"
                                    />
                                }
                            >
                                {userData?.profilePicture ? (
                                    <img
                                        src={userData.profilePicture}
                                        alt={userData?.name || "Profile"}
                                        referrerPolicy="no-referrer"
                                        className="size-full object-cover"
                                    />
                                ) : (
                                    <UserRound size={17} className="text-zinc-300" />
                                )}
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className={`w-64 ${menuContent}`}>
                                <div className="px-2.5 py-2 text-xs text-zinc-400">
                                    <p className="truncate text-sm font-medium text-zinc-100">{userData?.name}</p>
                                    <p className="truncate">{userData?.email}</p>
                                </div>
                                <DropdownMenuSeparator className={menuSeparator} />
                                <DropdownMenuItem
                                    onClick={handleLogout}
                                    className="mt-1 flex cursor-pointer items-center gap-2.5 rounded-xl bg-red-500/10 px-2.5 py-2.5 text-red-400 focus:bg-red-500/20 focus:text-red-400"
                                >
                                    {logoutLoading?"Logging out...":<><LogOut size={16} /> Logout </>}

                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </header>
            </div>
        </div>
    )
}

export default Home