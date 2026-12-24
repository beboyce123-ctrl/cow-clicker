export default function UpgradeShop({ upgrades, score, onBuy }) {
    return (
        <div>
            {upgrades.map(u => (
            <div key={u.id}>
                <button className="upgrade-button" onClick={() => onBuy(u)} disabled={score < u.cost}>
                    {u.name}: Costs {u.cost},{" "}{`+${u.perClick} click`}
                </button>
            </div>
        ))}
        </div>
    );
}