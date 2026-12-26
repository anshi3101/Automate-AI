import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Workflow, Bot } from 'lucide-react'
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useState } from 'react'
import { Check } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { createAgent } from '@/features/agent'
import { useNavigate } from 'react-router-dom'

const availableTools = [
    {
        id: "Calculator",
        name: "Calculator",
        description: "Perform mathematical calculations",
    },
    {
        id: "web.search",
         name: "Web Search",
        description: "Search the web for information"
    },
    {
        id: "gmail.read",
        name: "Gmail Read",
        description: "Read emails from Gmail",
    },
    {
        id: "gmail.send",
        name: "Gmail Send",
        description: "Send emails via Gmail",
    },
];

const darkPanel = "border border-white/10 bg-white/[0.04] shadow-[0_20px_60px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl";
const fieldCls = "rounded-xl border-white/10 bg-white/[0.04] text-sm text-white backdrop-blur-xl placeholder:text-zinc-500 focus-visible:border-white/25 focus-visible:ring-0";

function CreateAgent() {

    const [name, setName] = useState("")
    const [instructions, setInstructions] = useState("")
    const [knowledgeBase, setKnowledgeBase] = useState("")
    const [tools, setTools] = useState([]) //because tools array hai
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()
    const toggleTool = (tool) => {
        setTools((prevTools) => {
            if (prevTools?.includes(tool)) {
                return prevTools.filter((t) => t !== tool)
            } else {
                return [...prevTools, tool]
            }
        })
    }

    const handleSubmit = async(e)=>{
        e.preventDefault()
        setLoading(true)
        try{
            const result = await createAgent({
            name,knowledgeBase,instructions,tools
        })
        console.log(result)
        setLoading(false)
        navigate("/agents")
        }catch(error){
            console.log(error)
            setError(error.response.data.message || "Unable to create agent")
            setLoading(false)

        }
       
    }
    return (
        <div className="relative flex min-h-dvh flex-col bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,#2b2f3a_0%,#191b21_55%,#121317_100%)] text-white">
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

                    <Link to="/" className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2 text-xs text-zinc-300 transition hover:bg-white/10 hover:text:white">
                        <ArrowLeft size={14} />
                        <span>Back to chat</span>
                    </Link>
                </header>

                <main className="mx-auto w-full max-w-2xl flex-1 overflow-y-auto px-5 pb-12 pt-10 sm:px-8 sm:pt-14">
                    <div className='mb-9'>
                        <div className='mb-5 grid size-12 place-items-center rounded-2xl bg-white text-zinc-900 shadow-[0_10px_40px_rgba(255,255,255,0.12)]'>
                            <Bot size={24} />
                        </div>

                        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                            Create an agent

                        </h1>

                        <p className="mt-2 text-sm text-zinc-500">
                            Configure your AI agent and define what it can do.
                        </p>
                    </div>
                    <form className={`space-y-6 rounded-3xl p-6 sm:p-8 ${darkPanel}`}>
                        <div className="space-y-2.5">
                            <label className="block text-sm font-medium text-zinc-200">
                                Agent Name
                            </label>
                            <Input
                                onChange={(e) => setName(e.target.value)}
                                value={name}
                                placeholder="e.g. Research Assistant"
                                maxLength={100}
                                required
                                className={`h-11 w-full px-3.5 ${fieldCls}`}
                            />
                        </div>

                        <div className="space-y-2.5">
                            <label className="block text-sm font-medium text-zinc-200">
                                Instructions
                            </label>
                            <Input
                                onChange={(e) => setInstructions(e.target.value)}
                                value={instructions}
                                placeholder="Instructions"
                                maxLength={100}
                                required
                                className={`h-11 w-full px-3.5 ${fieldCls}`}
                            />
                        </div>

                        <div className="space-y-2.5">
                            <label className="block text-sm font-medium text-zinc-200">
                                Knowledge Base
                            </label>
                            <Textarea
                                onChange={(e) => setKnowledgeBase(e.target.value)}
                                value={knowledgeBase}
                                placeholder="You are a helpful AI assistant. Your job is to...."
                                rows={5}
                                required
                                className={`min-h-32 w-full p-3.5 ${fieldCls}`}
                            />
                        </div>

                        <section className="pt-2">
                            <div className="mb-3">
                                <h2 className="text-xs font-medium text-zinc-300">
                                    Tools
                                </h2>
                                <p className="mt-1 text-xs text-zinc-500">
                                    Select the capabilities available for your agent.
                                </p>
                            </div>
                            <div className="overflow-hidden rounded-2xl border border-white/10">
                                {availableTools.map((t, index) => {
                                    const selected = tools.includes(t.id)

                                    return (
                                        <button
                                            key={t.id}
                                            type="button"
                                            onClick={() => toggleTool(t.id)}
                                            className={`flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left transition ${index !== 0 ? "border-t border-white/[0.08]" : ""} ${selected ? "bg-white/[0.09]" : "bg-white/[0.02] hover:bg-white/[0.05]"}`}
                                        >
                                            <div>
                                                <p className="text-sm font-medium text-zinc-200">
                                                    {t.name}
                                                </p>
                                                <p className="mt-0.5 text-xs text-zinc-500">
                                                    {t.description}
                                                </p>
                                            </div>

                                            <span
                                                className={`flex size-[18px] shrink-0 items-center justify-center rounded-full border transition ${selected ? "border-white bg-white text-zinc-900" : "border-white/20 text-transparent"}`}
                                            >
                                                {selected && <Check size={12} strokeWidth={3} />}
                                            </span>
                                        </button>
                                    )
                                })}
                            </div>
                        </section>

                        {error && (
                            <p
                                role="alert"
                                className="rounded-xl border border-red-500/20 bg-red-500/[0.08] px-4 py-3 text-xs text-red-300"
                            >
                                {error}
                            </p>
                        )}

                        <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
                            <Button
                                type="button"
                                onClick={() => navigate("/")}
                                className="rounded-xl border border-white/10 bg-white/[0.05] px-5 text-zinc-300 hover:bg-white/10 hover:text-white"
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                onClick={handleSubmit}
                                className="rounded-xl bg-white px-6 text-zinc-900 hover:bg-zinc-200"
                            >
                                {loading ? "Creating..." : "Create Agent"}
                            </Button>
                        </div>
                    </form>
                </main>
            </div>
        </div>
    )
}

export default CreateAgent