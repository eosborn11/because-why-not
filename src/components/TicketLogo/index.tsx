import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';

type TicketLogoProps = { size?: number };

// The logo: a gold boarding-pass ticket with a pink stamp checkmark.
// Drawn from fixed shapes exported from the Figma design, never from outside text.
export default function TicketLogo({ size = 32 }: TicketLogoProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
    >
      <Path d="M2.26263 4.2912H29.7374C31.2458 4.2912 32 5.04541 32 6.55382V13.8266C29.4141 13.8266 29.4141 17.7053 32 17.7053V25.3013C32 26.8097 31.2458 27.5639 29.7374 27.5639H2.26263C0.754209 27.5639 0 26.8097 0 25.3013V17.7053C2.58586 17.7053 2.58586 13.8266 0 13.8266V6.55382C0 5.04541 0.754209 4.2912 2.26263 4.2912Z" fill="url(#ticket_paint0_linear_2_112)" />
      <Path
        d="M25.4545 6.06897V6.38444M25.4545 25.7861V25.4707M25.4545 7.72521V8.35616M25.4545 9.69693V10.3279M25.4545 11.6686V12.2996M25.4545 13.6404V14.2713M25.4545 15.6121V16.243M25.4545 17.5838V18.2147M25.4545 19.5555V20.1865M25.4545 21.5272V22.1582M25.4545 23.499V24.1299"
        strokeWidth="0.646465"
        strokeLinecap="round"
        stroke="#B85E00"
      />
      <Path
        d="M3.55554 7.36188H9.61615M27.7172 7.84673H29.7374M27.7172 9.78612H29.0909M27.7172 21.9073V24.4124M29.5757 21.9073V24.4124"
        strokeWidth="0.969697"
        strokeLinecap="round"
        stroke="#B85E00"
      />
      <Path d="M22.2102 14.7442C23.3547 19.3344 20.5614 23.9832 15.9712 25.1277C11.3811 26.2721 6.73224 23.4788 5.58778 18.8887C4.44333 14.2985 7.23662 9.64969 11.8268 8.50523C16.4169 7.36078 21.0658 10.1541 22.2102 14.7442Z" strokeWidth="1.37374" stroke="#FF087C" />
      <Path d="M20.4852 15.1743C21.3922 18.8118 19.1786 22.4958 15.5411 23.4027C11.9036 24.3096 8.21966 22.096 7.31273 18.4586C6.4058 14.8211 8.61936 11.1371 12.2568 10.2302C15.8943 9.32325 19.5783 11.5368 20.4852 15.1743Z" strokeWidth="0.40404" stroke="#FF087C" />
      <Path
        d="M10.6874 12.6202L14.7646 11.6037M13.0333 22.0292L17.1106 21.0126"
        strokeWidth="0.888889"
        strokeLinecap="round"
        stroke="#FF087C"
      />
      <Path
        d="M9.95926 17.3823L13.2898 19.3835L17.2131 13.7415"
        strokeWidth="1.85859"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#FF087C"
      />
      <Defs>
        <LinearGradient
          id="ticket_paint0_linear_2_112"
          x1="1.93939"
          y1="4.2912"
          x2="29.7374"
          y2="27.5639"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#FFE85B" />
          <Stop offset="0.48" stopColor="#FFD020" />
          <Stop offset="1" stopColor="#FF861A" />
        </LinearGradient>
      </Defs>
    </Svg>
  );
}
