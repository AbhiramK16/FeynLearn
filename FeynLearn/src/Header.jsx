import { useState } from "react";

export default function Header(){

    return (
        <nav className="sticky top-0 z-50 bg-primary/75 flex justify-between items-center backdrop-blur-md border-8 border-white/50 shadow-[0_0_60px_rgba(0,0,0,0.5)]">
                <h1 className="text-accent font-fraunces p-general text-6xl"> FeynLearn </h1>
                <section className= "text-white p-general flex gap-30 text-2xl font-jakarta font-bold">
                    <button className="border border-accent p-3 pl-5 pr-5 rounded-4xl hover:bg-blue-600 tracking-tight" > Home </button>
                    <button className="border border-accent pl-5 pr-5 rounded-4xl hover:bg-blue-600"> Log In </button>
                    <button className="text-white bg-blue-300 shadow-[0_0_20px_rgba(220,230,255,0.9)] hover:translate-x-3 hover:translate-y-2.5 border border-accent p-3 rounded-4xl hover:bg-blue-600"> Sign Up</button>
                </section>
        </nav>
    )}
            