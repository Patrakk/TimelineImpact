import Event from './Event'
import { AiOutlineMoon } from 'react-icons/ai';
import { FaRegCheckCircle } from 'react-icons/fa';
import { AiOutlineSun } from 'react-icons/ai';

const EventTime = ({ title, events, time }) => {

    const designOptions = {
        past: {
            bannerColor: 'bg-green-banner',
            icon: <FaRegCheckCircle />,
            cardColor: 'bg-green-card',
            borderColor: 'border-green-border',
            textColor: 'text-green-text',
        },
        present: {
            bannerColor: 'bg-blue-banner',
            icon: <AiOutlineSun />,
            cardColor: 'bg-blue-card',
            borderColor: 'border-blue-border',
            textColor: 'text-blue-text',
        },
        future: {
            bannerColor: 'bg-pink-banner',
            icon: <AiOutlineMoon />,
            cardColor: 'bg-pink-card',
            borderColor: 'border-pink-border',
            textColor: 'text-pink-text',
        },
    };

    const currentDesign = designOptions[time];

    return (
        <div className="events-column w-full md:flex-1 bg-white border border-gray-border rounded-3xl pb-10">
            <h2 className={`flex gap-2 items-center ${currentDesign.textColor} text-xl font-medium rounded-t-2xl py-6 px-5 ${currentDesign.bannerColor}`}>{currentDesign.icon} {title}</h2>
            <div className="events-container flex flex-col gap-5 my-5">
                {events.length > 0 ? (
                    events.map((event) => (
                        <Event key={`${event.id}-${time}`} name={event.name} score={event.score} cycle={event.cycle} cardColor={currentDesign.cardColor} borderColor={currentDesign.borderColor} textColor={currentDesign.textColor}/>
                    ))
                ) : (
                    <p className={`mt-10 text-center text-2xl ${currentDesign.textColor} opacity-30`}>Aucun événement</p>
                )}
            </div>
        </div>
    )
}

export default EventTime
