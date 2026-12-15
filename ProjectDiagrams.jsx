// These schematics illustrate the method without implying measured results.
const repeat = (count, draw) =>
  Array.from({ length: count }, (_, i) => draw(i));

function Satellite() {
  return (
    <>
      <g transform="translate(230 72) rotate(-14)">
        {[-1, 1].map((side) => (
          <g key={side} transform={`scale(${side},1)`}>
            <path d="M18 0h16M34-16h92v32H34zM34 0h92" />
            {repeat(7, (i) => (
              <path key={i} opacity=".6" d={`M${45.5 + i * 11.5} -16v32`} />
            ))}
          </g>
        ))}
        <path d="M-18-20h36v40h-36zM-11 20v8h22v-8M-7 28v5H7v-5M-18-13h36M-18 10h36M-9-20v-8H9v8" />
        <circle r="7" />
        <circle r="3" />
      </g>
      <path
        strokeDasharray="4 6"
        opacity=".6"
        d="M235 104 147 209M245 104 332 181"
      />
      <g transform="translate(242 203) matrix(1 .24 -1 .34 0 0)">
        {repeat(9, (i) => (
          <path
            opacity=".42"
            key={i}
            d={`M${i * 22 - 88} -88v176 M-88 ${i * 22 - 88}h176`}
          />
        ))}
        <path
          data-trace=""
          className="wash"
          d="M-88-56Q-51-60-31-24T5-3Q22-10 27-37T58-64Q73-65 70-38T63-12Q50 42 3 45T-54 14L-88-16Z"
        />
      </g>
      <path d="M141 88 98 59H38M301 196l58-60h71" opacity=".7" />
      <text x="32" y="49">
        Sentinel-2
      </text>
      <text x="332" y="125">
        Water mask
      </text>
    </>
  );
}

function Sensor() {
  const samples = repeat(186, (i) => {
    const surge = Math.exp(-((i - 130) ** 2) / 20);
    return [
      54 + 2 * i,
      148 +
        Math.sin(i * 1.5) * 6 +
        Math.sin(i * 0.71) * 14 +
        Math.cos(i * 0.28) * 5 -
        78 * surge,
    ];
  });
  const [x, y] = samples.reduce((low, p) => (p[1] < low[1] ? p : low));
  return (
    <>
      <path d="M54 57v158h370" opacity=".6" />
      <path className="wash" d="M54 116h370v64H54z" />
      <path strokeDasharray="3 5" d="M54 148h370 M314 88v127" opacity=".55" />
      <polyline data-trace="" points={samples.join(" ")} strokeWidth="1.7" />
      <circle data-detail="" cx={x} cy={y} r="9" />
      <path d={`M${x + 6} ${y - 6}l20 -20h14`} />
      <text x="366" y={y - 22}>
        Outlier
      </text>
      <text x="66" y="106">
        Usual range
      </text>
      <text x="384" y="237">
        Time
      </text>
    </>
  );
}

function Manual() {
  return (
    <>
      <g transform="translate(48 91)">
        <path d="M18 13H111L125 25V70L111 82H18L5 69V26ZM18 13v69M110 13v69M5 36H-4v23h9M125 39h12v17h-12M25 13V0h20v13M30 0v-10h10V0M26 82V94h17V82M86 82V94h17V82M9 94h108" />
        {repeat(7, (i) => (
          <path key={i} opacity=".73" d={`M28 ${26 + i * 7}h72`} />
        ))}
        <circle cx="89" cy="-9" r="16" />
        <path d="M89 7v6M89-9l7-8" />
      </g>
      <path
        data-trace=""
        d="M192 138h22l6 -12 7 24 8 -42 9 37 6 -7h29m-7 -7 7 7 -7 7"
      />
      <g transform="translate(302 67)">
        <path d="M0 0h94l22 22v115H0ZM94 0v22h22M-8 8v137h116M15 21h38" />
        <rect
          data-detail=""
          className="wash"
          x="10"
          y="60"
          width="96"
          height="30"
        />
        {repeat(8, (i) => (
          <path
            key={i}
            opacity={i === 3 || i === 4 ? 1 : 0.56}
            d={`M17 ${39 + i * 10}h${i % 3 === 2 ? 54 : 78}`}
          />
        ))}
      </g>
      <text x="110" y="235" textAnchor="middle">
        Compressor
      </text>
      <text x="356" y="235" textAnchor="middle">
        Manual match
      </text>
    </>
  );
}

function Landmarks() {
  const points = [
    [175, 105],
    [181, 150],
    [202, 189],
    [240, 209],
    [278, 189],
    [299, 150],
    [305, 105],
    [196, 112],
    [215, 112],
    [265, 112],
    [284, 112],
    [240, 149],
    [213, 170],
    [267, 170],
    [240, 178],
    [240, 97],
    [198, 85],
    [282, 85],
  ];
  return (
    <>
      <path
        d="M145 78V42h36 M299 42h36v36 M145 192v36h36 M299 228h36v-36"
        strokeWidth="2"
      />
      <path d="M175 105Q179 47 240 47T305 105 M175 105Q171 188 240 209Q309 188 305 105 M188 99q14-11 33-3 M259 96q19-8 33 3 M196 112q9-8 19 0-9 7-19 0 M265 112q9-8 19 0-9 7-19 0 M233 116l-5 30 12 3 12-3 M213 170q27 14 54 0" />
      <path
        data-trace=""
        opacity=".45"
        d="M175 105 198 85 240 97 282 85 305 105 284 112 299 150 265 112 267 170 278 189 240 178 202 189 213 170 215 112 181 150 196 112ZM198 85 196 112 215 112 240 97 265 112H284L282 85M215 112 240 149 265 112M181 150 213 170 240 149 267 170 299 150M240 97V149M213 170 240 178 267 170M240 178V209"
      />
      {points.map(([x, y]) => (
        <circle
          data-detail=""
          key={x + "-" + y}
          cx={x}
          cy={y}
          r="2.5"
          fill="currentColor"
        />
      ))}
      <path d="M284 112l53-14h75" strokeDasharray="3 4" />
      <text x="344" y="88">
        Landmark
      </text>
    </>
  );
}

const diagrams = {
  "Remote sensing": Satellite,
  "Predictive maintenance": Sensor,
  "Industrial AI": Manual,
  "Computer vision": Landmarks,
};

export default function Illustration({ category }) {
  const Diagram = diagrams[category];
  return (
    <svg
      className="diagram"
      viewBox="0 0 480 270"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      strokeLinejoin="round"
    >
      <Diagram />
    </svg>
  );
}
