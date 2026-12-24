import { buckets } from "../data/buckets";

export default function Bucket({ totalScore }) {
    const current = buckets
        .filter(b => totalScore >= b.points)
        .at(-1);

    return (
        <div className="side-bucket">
            <h1>Fill The Glass</h1>
            {current && (<div className="bucket"><img key={current.points} src={current.image} alt={"Milk Bucket"} /></div>)}
        </div>
    );
}