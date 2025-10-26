import { FaRegCalendar } from 'react-icons/fa';
import { FaArrowTrendUp, FaArrowTrendDown } from 'react-icons/fa6';

const Event = ({ name, score, cycle, cardColor, borderColor, textColor}) => {
  return (
    <div className={`event-card w-[90%] mx-auto p-5 rounded-2xl ${cardColor} border-2 ${borderColor} ${textColor} hover:scale-105 hover:cursor-pointer transition-all duration-400 ease-in-out opacity-0 translate-y-4 animate-fade-in`}>
        <h3 className="text-lg font-medium">{name}</h3>
        <p className="flex gap-2 items-center font-medium mt-3"><FaRegCalendar /> Cycle {cycle}</p>
        <hr className={`my-4 ${borderColor}`}/>
        <p className={`flex items-center gap-2 font-medium ${score < 0 ? 'text-red-500' : 'text-green-600'}`}>
            {score < 0 ? <FaArrowTrendDown /> : <FaArrowTrendUp />}
            {score >= 0 ? `+${score}` : score}
        </p>
    </div>
  )
}

export default Event
