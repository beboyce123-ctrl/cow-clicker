import { useState, useRef } from "react";

export default function ClickButton({ onClick }) {
    const [clicks, setClicks] = useState(0);
    const nextId = useRef(0);
    const [popups, setPopups] = useState([]);

    const clickMove = () => {
        setClicks(c => c + 1);
        onClick();

        const angle = Math.random() * Math.PI * 2;
        const distance = 300;

        const popup = {
            id: nextId.current++,
            x: Math.cos(angle) * distance,
            y: Math.sin(angle) * distance,
        };
        setPopups(p => [...p, popup]);
    };

    return (
        <button className="click-button" onClick={clickMove}>
            <img
                key={clicks}
                className={clicks > 0 ? "wiggle" : ""}
                src={`${import.meta.env.BASE_URL}cow.png`}
                alt="Click the cow"
                draggable="false"
            />
            {popups.map(popup => (
                <img
                    key={popup.id}
                    className="popup"
                    src={`${import.meta.env.BASE_URL}splat01.png`}
                    alt="Milk"
                    style={{ left: `calc(50% + ${popup.x}px)`, top: `calc(50% + ${popup.y}px)` }}
                    onAnimationEnd={() => setPopups(p => p.filter(item => item.id !== popup.id))}
                />
            ))}
        </button>
    );
}