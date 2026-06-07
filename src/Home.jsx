import {useState} from 'react';
import studyImg from "./assets/study.jpg"
export default function Home(){
    return (
        <main>
        <section className="bg-gradient-to-b from-slate-50 to-blue-400 flex" >
            <img src={studyImg} className="p-2 min-w-lg rounded-full m-10 ml-5 w-180 h-150 "/>
            <div className="flex-col  items-center text-center"> 
            <h1 className=" text-left ml-12 p-general justify-center flex text-7xl font-bold font-montserrat"> Faster Studying, <br/>
                Ace Exams </h1>
            <button className="bg-blue-500 whitespace-nowrap hover:bg-blue-300 text-white rounded-2xl w-60 h-20 text-3xl font-montserrat font-semibold"> START NOW</button>
                <h1 className="text-left ml-19 mt-6 p-5 max-w-lg font-jakarta  text-3xl text-slate-800/80"> Teaching improves <b> retention </b> and exam performance far more than flashcards, rereading notes and highlighting. </h1>

            </div>
        </section>
        </main>
    )
}