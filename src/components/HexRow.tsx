import Hex from "./Hex";
import "./HexRow.css";

interface HexRowProps {
    isSecondRow?: boolean;
    length?: number;
    offset?: number;
}

function HexRow({ isSecondRow = false, length = 6, offset = 0 }: HexRowProps) {
    return (
        <div className={`hexagon-row ${isSecondRow ? "second-row" : ""}`} style={{ marginLeft: `${isSecondRow ? 27 + offset * 55 : 0 + offset * 55}px` }}>
            {Array.from({ length }, (_, i) => (
                <Hex key={i + offset} />
            ))}
        </div>
     );
}

export default HexRow ;