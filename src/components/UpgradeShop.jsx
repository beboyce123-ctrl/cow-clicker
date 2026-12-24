export default function UpgradeShop({ upgrades, score, onBuy, getCost }) {
    return (
        <div>
            {upgrades.map(u => {
                const price = getCost(u);
                return (
                    <div key={u.id}>
                        <button
                            className="upgrade-button"
                            onClick={() => onBuy(u)}
                            disabled={score < price}
                        >
                            {u.name}: Costs {price}, +{u.perClick} click
                        </button>
                    </div>
                );
            })}
        </div>
    );
}