import {useState, useEffect, useRef} from "react";

export function useGame() {
    const [score, setScore] = useState(0);
    const [perClick, setPerClick] = useState(1);
    const nextMilestone = useRef(16500);
    const [totalScore, setTotalScore] = useState(0);
    const [owned, setOwned] = useState(0);

    const getCost = (upgrade) =>
        Math.floor(upgrade.cost * Math.pow(1.15, owned[upgrade.id] ?? 0));

    const click = () => {
        setScore(s => s + perClick);
        setTotalScore(t => t + perClick);
        /*const sound = new Audio(`${import.meta.env.BASE_URL}sussy-moo-long.mp3`);
        sound.volume = 0.5;
        sound.play().catch(err => console.log("Couldn't play sound:", err));*/
    }

    const buy = (upgrade) => {
        const price = getCost(upgrade);
        if (score < price) return;
        setScore(s => s - price);
        setPerClick(c => c + upgrade.perClick);
        setOwned(o => ({ ...o, [upgrade.id]: (o[upgrade.id] ?? 0) + 1 }));

    };

    useEffect(() => {
        if (totalScore >= nextMilestone.current) {
            const sound = new Audio(`${import.meta.env.BASE_URL}cow-moo.mp3`);
            sound.volume = 0.5;
            sound.play().catch(err => console.log("Couldn't play sound:", err));

            nextMilestone.current = Math.floor(totalScore * 4);
        }
    }, [score]);


    return { score, perClick, click, buy, totalScore, getCost };
}