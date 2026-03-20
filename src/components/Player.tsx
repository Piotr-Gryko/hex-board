import "./Player.css";

function Player ({position = {x: 0, y: 0}}) {
    return ( 
        <div className="player" style={{ marginLeft: `${position.x * 55 + (position.y % 2 === 0 ? 4 : 31)}px`, marginTop: `${position.y * 48 + 8}px` }}>

        </div>
     );
}

export default Player ;