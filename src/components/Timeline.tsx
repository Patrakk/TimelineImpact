import React from 'react'
import { events as initialEvents } from '../data/events'
import EventTime from './EventTime'
import { MdOutlineAccessTime } from 'react-icons/md';
import { BsTrophy } from 'react-icons/bs';
import { FiSun, FiMoon } from 'react-icons/fi';

const Timeline = ({ theme, toggleTheme }) => {
    const [cycle, setCycle] = React.useState(0);
    const [score, setScore] = React.useState(0);
    const [events, setEvents] = React.useState(initialEvents);
    const [displayedScore, setDisplayedScore] = React.useState(0);

    const pastEvents = events.filter((event) => event.cycle < cycle).sort((a, b) => b.cycle - a.cycle);;
    const ongoingEvents = events.filter((event) => event.cycle === cycle);
    const upcomingEvents = events.filter((event) => event.cycle > cycle);

    React.useEffect(() => {
        const interval = setInterval(() => {
            setCycle((prev) => {
                if (prev >= 11) {
                    clearInterval(interval);
                    return prev;
                }
                return prev + 1;
            });
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    React.useEffect(() => {
        const newPassedEvents = events.filter((event) => event.cycle < cycle);
        const addedScore = newPassedEvents.reduce((acc, e) => acc + e.score, 0);
        setScore(addedScore);
    }, [cycle]);

    React.useEffect(() => {
        if (displayedScore === score) return;

        const stepTime = 30;
        const stepAmount = Math.ceil(Math.abs(score - displayedScore) / 10);
        const interval = setInterval(() => {
            setDisplayedScore((prev) => {
            if (prev === score) {
                clearInterval(interval);
                return prev;
            }

            if (score > prev) {
                return Math.min(prev + stepAmount, score);
            } else {
                return Math.max(prev - stepAmount, score);
            }
            });
        }, stepTime);

        return () => clearInterval(interval);
    }, [score, displayedScore]);

    return (
        <>
            <div className="timeline-container">
                <div className="timeline-header bg-white border-b border-gray-border">
                    <div className="timeline-header-info flex flex-wrap md:flex-nowrap justify-between items-center p-6 max-w-450 mx-auto">
                        <div className="score-container flex gap-5 items-center order-2 w-1/2 justify-start md:order-1 md:w-auto md:justify-start">
                            <div className="score-icon bg-background-theme p-3 rounded-2xl">
                                <BsTrophy className="text-text-theme text-2xl"/>
                            </div>
                            <div className="score-info">
                                <h2 className="font-medium text-text-theme text-xs uppercase text-gray-text tracking-wide">Score global</h2>
                                <p className="text-4xl text-text-theme font-medium">{displayedScore}</p>
                            </div>
                        </div>
                        <div className="flex gap-5 items-center order-1 w-full justify-center md:order-2 md:w-auto md:justify-center mb-5 md:mb-0">
                            <h1 className="text-4xl text-text-theme"><span className="font-bold ">IMPACT</span> <span className="font-light italic">timeline</span></h1>
                            <button onClick={toggleTheme} className="hover:cursor-pointer rounded-full border-1 border-gray-border bg-background-theme text-text-theme p-2">{theme === 'light' ? <FiSun className="text-xl"/> : <FiMoon className="text-xl"/>}</button>
                        </div>
                        <div className="cycle-container flex gap-5 items-center order-3 w-1/2 justify-end md:order-3 md:w-auto md:justify-end">
                            <div className="cycle-info text-right">
                                <h2 className="font-medium text-text-theme text-xs uppercase tracking-wide">Cycle actuel</h2>
                                <p className="text-4xl text-text-theme font-medium">#{cycle}</p>
                            </div>
                            <div className="cycle-icon bg-background-theme p-3 rounded-2xl">
                                <MdOutlineAccessTime className="text-text-theme text-3xl"/>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="timeline-body mt-10 flex flex-col md:flex-row gap-10 items-start justify-between p-4 max-w-450 mx-auto">
                    <EventTime title="À venir" events={upcomingEvents} time={'future'}/>
                    <EventTime title="En cours" events={ongoingEvents} time={'present'}/>
                    <EventTime title="Passé" events={pastEvents} time={'past'}/>
                </div>
            </div>
        </>
    )
}

export default Timeline
