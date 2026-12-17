// A CSS 3D die: six faces with pips; it tumbles (a few extra spins) and lands showing `value`.

const PIP_SPOTS: Record<number, number[]> = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
// rotation that brings each face to the front
const SHOW: Record<number, [number, number]> = { 1: [0, 0], 2: [0, -90], 3: [-90, 0], 4: [90, 0], 5: [0, 90], 6: [0, 180] };
const FACES = [1, 6, 2, 5, 3, 4]; // order of the .f1….f6 face classes below

export function Die3D({ value, spins, rolling }: { value: number; spins: number; rolling: boolean }) {
  const [x, y] = SHOW[value];
  // every roll adds whole turns so the cube visibly tumbles before landing
  const style = { transform: `rotateX(${x - 20 + spins * 720}deg) rotateY(${y + 25 + spins * 360}deg)` };
  return (
    <div className={`die3d ${rolling ? "rolling" : ""}`} role="img" aria-label={`Die shows ${value}`}>
      <div className="die3d-cube" style={style}>
        {FACES.map((n) => (
          <div key={n} className={`die3d-face f${n}`}>
            {Array.from({ length: 9 }, (_, i) => <i key={i} className={PIP_SPOTS[n].includes(i) ? "on" : ""} />)}
          </div>
        ))}
      </div>
      <span className="die3d-shadow" aria-hidden="true" />
    </div>
  );
}
