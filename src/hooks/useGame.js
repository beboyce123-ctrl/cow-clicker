import {useState, useEffect, useRef} from "react";

export function useGame() {
    const [score, setScore] = useState(0);
    const [perClick, setPerClick] = useState(1);
    const nextMilestone = useRef(16500);
    const [totalScore, setTotalScore] = useState(0);

    const click = () => {
        setScore(s => s + perClick);
        setTotalScore(t => t + perClick);
        /*const sound = new Audio("/sussy-moo-long.mp3");
        sound.volume = 0.5;
        sound.play().catch(err => console.log("Couldn't play sound:", err));*/
    }

    const buy = (upgrade) => {
        if (score < upgrade.cost) return;
        setScore(s => s - upgrade.cost);
        setPerClick(c => c + (upgrade.perClick ?? 0));
    };

    useEffect(() => {
        if (totalScore >= nextMilestone.current) {
            const sound = new Audio(`${import.meta.env.BASE_URL}cow-moo.mp3`);
            sound.volume = 0.5;
            sound.play().catch(err => console.log("Couldn't play sound:", err));

            nextMilestone.current = Math.floor(totalScore * 4);
        }
    }, [score]);


    return { score, perClick, click, buy, totalScore };
}