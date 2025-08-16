import './Star.css';
import { useRef, useEffect} from 'react';

const Star = ({top, left, size, remove, id}) => {
    const currStar = useRef(null);
    useEffect(() => {currStar.current.focus()}, [])
    return (
        <div ref={currStar} tabIndex={0} className='Star' onClick={() => remove(id)} style={{top: top, left: left, fontSize: `${size}rem`}}>⭐</div>
    )
}

export default Star;