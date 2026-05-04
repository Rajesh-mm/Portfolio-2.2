'use client';

function DashSVG() {
  return (
    <svg viewBox="0 0 560 300" style={{ width: '100%', height: '100%' }} xmlns="http://www.w3.org/2000/svg">
      <rect width="560" height="300" fill="#0D1929"/>
      <rect width="68" height="300" fill="#091420"/>
      {[0,1,2,3,4].map(i => (
        <rect key={i} x="13" y={22+i*30} width={i===0?42:i%2===0?30:36} height="3.5" rx="1.75"
          fill={i===0?'#3B82F6':'#1E3A6E'} opacity={i===0?0.9:0.35}/>
      ))}
      {[0,1,2].map(i => (
        <g key={i}>
          <rect x={80+i*160} y="14" width="144" height="72" rx="6" fill="#122040" stroke="#1E3D6B" strokeWidth="0.75"/>
          <rect x={94+i*160} y="24" width="50" height="3.5" rx="1.75" fill="#60A5FA" opacity="0.5"/>
          <rect x={94+i*160} y="34" width={[66,52,74][i]} height="10" rx="4" fill="#3B82F6" opacity={[0.85,0.55,0.7][i]}/>
          <rect x={94+i*160} y="52" width="28" height="3" rx="1.5" fill={['#22C55E','#F59E0B','#22C55E'][i]} opacity="0.7"/>
        </g>
      ))}
      <rect x="80" y="100" width="280" height="184" rx="6" fill="#122040" stroke="#1E3D6B" strokeWidth="0.75"/>
      <rect x="94" y="114" width="56" height="3.5" rx="1.75" fill="#60A5FA" opacity="0.45"/>
      {[0,1,2,3,4,5,6,7].map(i => {
        const h = [42,68,30,84,52,74,46,60][i];
        return <rect key={i} x={96+i*28} y={258-h} width="18" height={h} rx="2.5" fill="#3B82F6" opacity={0.25+i*0.07}/>;
      })}
      <rect x="88" y="258" width="264" height="1" rx="0.5" fill="#1E3D6B" opacity="0.4"/>
      <rect x="374" y="100" width="166" height="184" rx="6" fill="#122040" stroke="#1E3D6B" strokeWidth="0.75"/>
      <rect x="388" y="114" width="52" height="3.5" rx="1.75" fill="#60A5FA" opacity="0.4"/>
      {[0,1,2,3,4].map(i => (
        <g key={i}>
          <rect x="386" y={132+i*26} width="136" height="17" rx="3" fill="#1A3055" opacity="0.45"/>
          <circle cx="396" cy={140+i*26} r="3.5" fill={['#22C55E','#3B82F6','#22C55E','#EF4444','#F59E0B'][i]} opacity="0.85"/>
          <rect x="406" y={138+i*26} width={[68,52,76,46,62][i]} height="3" rx="1.5" fill="#4A90D9" opacity="0.5"/>
        </g>
      ))}
    </svg>
  );
}

function EngageSVG() {
  return (
    <svg viewBox="0 0 560 300" style={{ width: '100%', height: '100%' }} xmlns="http://www.w3.org/2000/svg">
      <rect width="560" height="300" fill="#160D28"/>
      <rect width="560" height="42" fill="#0F0720"/>
      <rect x="16" y="16" width="56" height="3.5" rx="1.75" fill="#7C3AED" opacity="0.75"/>
      <rect width="168" height="258" y="42" fill="#110826"/>
      {[0,1,2,3,4,5].map(i => (
        <g key={i}>
          <rect x="0" y={50+i*28} width="168" height="26" fill={i===1?'#2D1260':'transparent'} opacity="0.4"/>
          <circle cx="22" cy={63+i*28} r="9" fill={['#5B21B6','#4C1D95','#6D28D9','#4C1D95','#5B21B6','#3B0D6B'][i]} opacity="0.8"/>
          <rect x="37" y={59+i*28} width={[66,78,58,72,64,70][i]} height="3" rx="1.5" fill="#A78BFA" opacity={i===1?0.95:0.42}/>
        </g>
      ))}
      <rect x="168" y="42" width="392" height="258" fill="#19093A"/>
      <rect x="192" y="96" width="156" height="38" rx="9" fill="#2D1260" opacity="0.88"/>
      <rect x="204" y="107" width="132" height="3" rx="1.5" fill="#C4B5FD" opacity="0.6"/>
      <rect x="204" y="115" width="92" height="3" rx="1.5" fill="#A78BFA" opacity="0.38"/>
      <rect x="294" y="144" width="148" height="26" rx="13" fill="#7C3AED" opacity="0.9"/>
      <rect x="308" y="154" width="120" height="3" rx="1.5" fill="#EDE9FE" opacity="0.85"/>
      <rect x="192" y="182" width="172" height="50" rx="9" fill="#2D1260" opacity="0.85"/>
      <rect x="204" y="193" width="148" height="3" rx="1.5" fill="#C4B5FD" opacity="0.58"/>
      <rect x="204" y="201" width="116" height="3" rx="1.5" fill="#A78BFA" opacity="0.38"/>
      <rect x="192" y="248" width="368" height="22" rx="11" fill="#110826" stroke="#4C1D95" strokeWidth="0.6"/>
    </svg>
  );
}

function AISvg() {
  return (
    <svg viewBox="0 0 560 300" style={{ width: '100%', height: '100%' }} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="aig" cx="50%" cy="44%" r="44%">
          <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.12"/>
          <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <rect width="560" height="300" fill="#061818"/>
      <ellipse cx="280" cy="150" rx="240" ry="170" fill="url(#aig)"/>
      <rect x="68" y="36" width="424" height="232" rx="14" fill="#051212" stroke="#1A5050" strokeWidth="1"/>
      <rect x="68" y="36" width="424" height="50" rx="14" fill="#082222"/>
      <rect x="68" y="72" width="424" height="14" fill="#082222"/>
      <rect x="86" y="52" width="26" height="26" rx="7" fill="#0F3535" stroke="#2DD4BF" strokeWidth="0.6"/>
      <rect x="92" y="60" width="14" height="2" rx="1" fill="#2DD4BF" opacity="0.85"/>
      <rect x="92" y="65" width="10" height="2" rx="1" fill="#2DD4BF" opacity="0.5"/>
      <rect x="120" y="55" width="76" height="4" rx="2" fill="#5EEAD4" opacity="0.88"/>
      <rect x="328" y="102" width="140" height="34" rx="12" fill="#0F3535" stroke="#1A4545" strokeWidth="0.5"/>
      <rect x="340" y="112" width="116" height="3" rx="1.5" fill="#A7F3D0" opacity="0.72"/>
      <rect x="84" y="148" width="210" height="58" rx="12" fill="#0A3535" stroke="#1A4545" strokeWidth="0.5"/>
      <rect x="96" y="159" width="186" height="3" rx="1.5" fill="#5EEAD4" opacity="0.72"/>
      <rect x="96" y="167" width="162" height="3" rx="1.5" fill="#2DD4BF" opacity="0.48"/>
      <rect x="96" y="175" width="130" height="3" rx="1.5" fill="#2DD4BF" opacity="0.28"/>
      <rect x="84" y="220" width="114" height="22" rx="11" fill="#0A3535" stroke="#2DD4BF" strokeWidth="0.55"/>
      <rect x="208" y="220" width="90" height="22" rx="11" fill="#0A3535" stroke="#2DD4BF" strokeWidth="0.55"/>
      <rect x="308" y="220" width="76" height="22" rx="6" fill="#0F4040" stroke="#2DD4BF" strokeWidth="0.7"/>
      <rect x="68" y="260" width="424" height="1" fill="#1A5050" opacity="0.45"/>
      <rect x="86" y="275" width="296" height="3" rx="1.5" fill="#1A5555" opacity="0.35"/>
      <circle cx="462" cy="276" r="10" fill="#0F3535" stroke="#2DD4BF" strokeWidth="0.55"/>
    </svg>
  );
}

const MAP = {
  'enterprise-operations-dashboard': DashSVG,
  'customer-engagement-platform':    EngageSVG,
  'ai-powered-support-assistant':    AISvg,
};

export default function ProjectThumbnail({ projectId }) {
  const Comp = MAP[projectId];
  return Comp
    ? <div style={{ width: '100%', height: '100%' }}><Comp /></div>
    : <div style={{ width: '100%', height: '100%', background: 'var(--sheet)' }} />;
}
