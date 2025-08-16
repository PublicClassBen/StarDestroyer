import { useEffect, useState } from 'react';
import './SpacePage.css';
import Star from './Star';
const SpacePage = () => {
    const STAR_SIZE = 3
    const [stars, setStars] = useState([]);
    useEffect(() => {
        const id = setInterval(() => {
            const starLocation = getStarLocation();
            setStars((prev) => [...prev, starLocation]);
        }, 2500);
        return () => clearInterval(id);
    }, []);
    const getStarLocation = () => {
        const top =  Math.floor(Math.random() * window.innerHeight - STAR_SIZE);
        const left = Math.floor(Math.random() * window.innerWidth - STAR_SIZE);
        return {
            top: top,
            left: left
        };
    };
    const destroyStarById = (id) => {
            setStars((prev) => {
                return prev.filter((card, index) => index !== id);
            });
    }

    return (
        <div className='SpacePage'>
            {stars.map((starInfo, index) => {
                return (
                    <Star key={index} id={index} top={starInfo.top} left={starInfo.left} size={STAR_SIZE} remove={destroyStarById}/>
                )
            })}
        </div>
    );
};

export default SpacePage;
