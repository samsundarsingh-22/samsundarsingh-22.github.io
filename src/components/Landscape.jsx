// Three editorial landscapes in the palette of the CV masthead, not study maps.
const range = n => Array.from({ length: n }, (_, i) => i);

function Palms({ x, y, size = 1 }) {
  return <g fill="#124b46" transform={`translate(${x} ${y}) scale(${size})`}>
    <path d="M-4 0 Q-7 -35 6 -84 Q-1 -34 2 0Z" />
    {[-60,-28,0,35,75,119,168,204].map(a =>
      <path key={a} transform={`translate(6 -82) rotate(${a})`} d="M0 0 Q22 -24 41 3 Q32 -3 28 -1 L24 -7 L25 -2 L19 -5 L17 -3 L12 -6 L12 -2Z"/>)}
  </g>;
}

function Sky({ id, sunset = false, sunX = 344 }) {
  return <>
    <defs>
      <linearGradient id={id} x2="0" y2="1">
        <stop stopColor={sunset ? "#ea9481" : "#81c5ed"} />
        <stop offset=".54" stopColor={sunset ? "#ffe6a2" : "#e7f5fe"} />
      </linearGradient>
    </defs>
    <path fill={`url(#${id})`} d="M0 0H480V220H0Z"/>
    <circle cx={sunX} cy={sunset ? 82 : 60} r={sunset ? 35 : 24} fill={sunset ? "#fff7c2" : "#fff4bf"}/>
    <g fill="#fff" opacity=".68">
      <path d="M-5 46h160l-46-5q-11-13-33-7q-29-29-59-3L-5 32Z" />
      <path d="M353 35h150V21q-26-14-55 0q-15-22-39 0q-19-3-25 9Z"/>
      <path d="M170 63h112l-42-5q-16-11-29 0Z" />
    </g>
    <g fill="none" stroke="#234661" strokeWidth="1.6" strokeLinecap="round" transform={sunX < 245 ? "translate(112 7)" : ""}>
      <path d="M221 35q7-1 10 4q2-6 9-7M251 25q5 0 8 4q3-4 7-4M208 47q6 0 7 3q3-4 7-4"/>
    </g>
  </>;
}

function River() {
  return <>
    <Sky id="river-sky" />
    <path fill="#6ea7bf" d="M0 69 63 39 99 55 112 52 165 76 207 65 263 91 342 76 383 86 427 61 480 45V160H0Z"/>
    <path fill="#307e91" d="M0 53 49 64 94 87 125 82 194 100 299 93 315 97 389 73 436 85 480 60V154H0Z"/>
    <path fill="#20716a" d="M0 86Q104 83 215 112L317 98Q430 95 480 79V136H0Z" />
    <path fill="#8bb643" d="M0 113Q129 97 253 110T480 98V220H0Z"/>
    <path fill="#d2d954" d="M0 113 200 124 0 154ZM480 118 281 129 480 151Z"/>
    <path fill="#559736" d="M0 160 240 124 311 148 6 220H0ZM480 147 331 136 251 191 480 208Z"/>
    <path fill="#b4cd45" d="M20 220 271 146 373 220ZM480 166 324 161 275 208 480 220Z"/>
    <g stroke="#ece974" strokeWidth="1.6" opacity=".9">{range(12).map(i=>
      <path key={i} d={`M${i*35-160} 222L${i*6+247} 142M490 ${i*5+160}L321 139`}/>)}</g>
    <path fill="#21784b" d="M0 168 211 125 0 174ZM0 215 234 151 0 220ZM480 184 277 143 480 190Z" />
    <path fill="#217267" d="M92 220Q117 181 253 164C420 143 65 135 257 108C103 134 453 135 296 171Q239 183 228 220Z"/>
    <path fill="#53cddd" stroke="#d0fdff" strokeWidth="2" d="M113 220Q125 184 268 166C422 145 73 134 257 108C99 134 445 136 285 170Q205 188 202 220Z" />
    <path fill="#2c9dc9" d="M142 220Q145 193 224 180Q175 194 175 220ZM250 163Q345 150 247 135Q364 149 250 163Z"/>
    <g fill="#33733b">{range(31).map(i => <circle key={i} cx={i*17} cy={105+3*Math.sin(i)} r={4+(i%4)}/>)}</g>
    <Palms x={46} y={145} size={1.06}/><Palms x={78} y={146} size={.76}/>
    <Palms x={408} y={129} size={.56}/><Palms x={424} y={128} size={.72}/>
    <path fill="#135f46" d="M0 112Q25 107 28 125Q55 114 65 134Q93 118 112 146L0 158ZM480 109Q456 101 445 122Q430 108 418 125Q393 110 378 132L480 140Z"/>
  </>;
}

function Canal() {
  return <>
    <Sky id="canal-sky" sunX={158} />
    <path fill="#97b6a2" d="M0 65Q68 34 157 80T353 69Q395 62 480 37V132H0Z"/>
    <path fill="#488d74" d="M0 65Q150 115 327 85Q454 66 480 83V144H0Z" />
    <path fill="#ecb448" d="M0 105H480V220H0Z"/>
    <path fill="#83a744" d="M0 117H202L0 137ZM480 138 261 123H480ZM0 173 180 135 0 220ZM480 156 242 126 480 208Z" />
    {range(17).map(i => <path key={i} d={`M${-410+i*85} 225L235 100`} stroke="#fff591" strokeWidth="3" />)}
    <path fill="#356935" d="M0 160 238 114 0 166ZM480 149 245 111 480 155ZM0 120H480V123H0Z" />
    <path fill="#367d54" d="M0 96H480V108H0Z"/>
    {range(45).map(i => <ellipse key={i} fill={i%2 ? "#397949" : "#26634a"} cx={i*11} cy={98-i%4} rx="9" ry={6+i%7} />)}
    <path fill="#456238" d="M-23 220 224 106H264L497 220Z"/>
    <path fill="#e4d5a1" d="M8 220 231 106H256L466 220Z"/>
    <path fill="#6a7363" d="M38 220 233 106H255L435 220Z"/>
    <path fill="#54b4ce" d="M83 220 234 109H252L401 220Z"/>
    <path fill="#2480a8" d="M125 220 235 110 96 220ZM392 220 253 110 330 220Z"/>
    <path fill="#baeff1" d="M214 189h94l-58 3H155ZM207 153h73l-48 2ZM224 134h41l-21 2ZM283 201h63l-44 3Z" />
    <g fill="#eae7ce">
      <path d="M170 94h139v9H170ZM176 101h12v19h-12ZM289 101h12v19h-12Z"/>
      <path d="M180 77h19v18h-19ZM192 102h8v21h-8ZM236 102h8v21h-8ZM280 102h8v21h-8Z" />
    </g>
    <path d="M178 77 184 71H197L202 77Z" fill="#ca502e"/>
    <path d="M183 81H190V90H183Z" fill="#31637a"/>
    <path fill="none" stroke="#415d63" strokeWidth="2" d="M170 94H311M199 88H305V94M220 88V94M245 88V94M276 88V94" />
    <Palms x={346} y={105} size={.95}/><Palms x={377} y={106} size={.68}/>
    <Palms x={128} y={104} size={.52}/>
    <Palms x={30} y={154} size={1.35}/><Palms x={453} y={134} size={1.22}/>
  </>;
}

function Tank() {
  return <>
    <Sky id="tank-sky" sunset sunX={157} />
    <path fill="#ab7580" d="M0 66 53 91 88 85 164 106 216 91 250 96 324 66 353 73 388 62 480 93V162H0Z"/>
    <path fill="#665978" d="M0 86Q105 92 141 118Q233 112 324 89Q407 94 480 51V152H0Z"/>
    <path fill="#22556a" d="M0 98Q109 121 158 118T322 107L480 76V220H0Z" />
    <path fill="#67abbb" d="M0 119H399L355 224H0Z"/>
    <path fill="#f7c383" d="M112 119H198L169 127 199 129 158 134 213 138 162 146 222 149 107 159 184 150 87 147 139 139 98 134 146 130Z" />
    <g stroke="#f9dfae" strokeWidth="1.2">{range(21).map(i => <path key={i} d={`M${(i*127)%289} ${126+i*3}h${9+i*2}`}/>)}</g>
    <path fill="#235768" d="M0 113 114 129 0 128ZM480 134 208 168 480 173ZM0 168 180 200 0 220Z"/>
    <path fill="#a59b42" d="M480 130 290 150 239 165 316 174 116 216 480 220Z" />
    <path fill="#285646" d="M480 160Q378 153 269 198L106 220H480ZM0 152Q43 172 168 212L0 220Z"/>
    <g fill="#153f43">
      <path d="M328 181Q346 131 300 95L333 114 319 75 346 113 376 89 356 119 408 86Q345 134 352 181Z" />
      {range(23).map(i => <ellipse key={i} cx={346+Math.sin(i*2)*77} cy={82+Math.cos(i*2)*24} rx={17+i%5*5} ry={12+i%4*3} />)}
      <ellipse cx="340" cy="85" rx="83" ry="25"/>
      {range(23).map(i=><path key={i} d={`M${i*23} 220l-19 ${-23+(i%8)} 19 13 7 -23 2 23 13 -12 -16 24Z`}/>)}
    </g>
    <path fill="#0f3942" d="M0 181Q96 210 195 217Q346 160 480 164V220H0Z"/>
  </>;
}

export default function Landscape({ scene }) {
  return <svg viewBox="0 0 480 220" aria-hidden="true" className="landscape">
    {scene === "river" ? <River /> : scene === "canal" ? <Canal /> : <Tank />}
  </svg>;
}
