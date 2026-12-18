import Svg, { Defs, LinearGradient, Mask, Path, Stop } from 'react-native-svg';

type HeroArtworkOutlineProps = { size?: number };

// Outline-only version of the plane and pins. Used only in the Home hero card.
// Drawn from fixed shapes exported from the Figma design, never from outside text.
export default function HeroArtworkOutline({ size = 96 }: HeroArtworkOutlineProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 164 164"
      fill="none"
    >
      <Mask id="outline_stroke0_118_661">
        <Path d="M17.3183 95.6555C1.35569 80.1918 7.84049 62.2338 26.2972 58.742C42.2598 55.2502 53.2341 63.7303 69.6955 60.2385L73.1873 66.7233C55.2294 73.707 43.2575 64.728 28.2926 66.2245C14.3253 67.721 12.8288 80.1918 24.3019 91.6649L17.3183 95.6555Z" fill="white" />
      </Mask>
      <Path
        d="M17.3183 95.6555C1.35569 80.1918 7.84049 62.2338 26.2972 58.742C42.2598 55.2502 53.2341 63.7303 69.6955 60.2385L73.1873 66.7233C55.2294 73.707 43.2575 64.728 28.2926 66.2245C14.3253 67.721 12.8288 80.1918 24.3019 91.6649L17.3183 95.6555Z"
        strokeWidth="7.98129"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="url(#outline_paint0_linear_118_661)"
        mask="url(#outline_stroke0_118_661)"
      />
      <Path
        d="M18.8147 91.6649C7.34162 78.6953 12.3299 65.2268 26.796 62.7327C40.7633 60.2385 52.7352 68.2198 66.7025 64.728"
        strokeWidth="0.997662"
        strokeLinecap="round"
        stroke="#A5FAFF"
        strokeOpacity="0.42"
      />
      <Mask id="outline_stroke1_118_661">
        <Path d="M74.185 123.59C92.6417 111.618 92.1429 99.6462 78.1756 91.166C65.7049 83.6836 65.206 73.2081 77.178 63.7303L84.1616 68.7187C74.6838 75.2035 76.1803 80.1918 84.6604 85.1801C104.115 96.1544 100.124 114.611 81.1686 129.077L74.185 123.59Z" fill="white" />
      </Mask>
      <Path
        d="M74.185 123.59C92.6417 111.618 92.1429 99.6462 78.1756 91.166C65.7049 83.6836 65.206 73.2081 77.178 63.7303L84.1616 68.7187C74.6838 75.2035 76.1803 80.1918 84.6604 85.1801C104.115 96.1544 100.124 114.611 81.1686 129.077L74.185 123.59Z"
        strokeWidth="7.98129"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="url(#outline_paint1_linear_118_661)"
        mask="url(#outline_stroke1_118_661)"
      />
      <Path
        d="M78.6745 123.091C94.6371 110.62 95.1359 98.6485 82.1663 90.6672"
        strokeWidth="0.997662"
        strokeLinecap="round"
        stroke="#FFACD1"
        strokeOpacity="0.4"
      />
      <Mask id="outline_stroke2_118_661">
        <Path d="M136.04 95.1567C149.01 78.1964 140.031 70.2151 122.073 76.2011C108.604 81.1894 98.6277 79.1941 94.1382 69.2174L100.623 64.728C103.616 72.2104 111.098 71.7116 120.077 68.7186C143.522 59.7397 159.485 75.7022 143.522 99.1473L136.04 95.1567Z" fill="white" />
      </Mask>
      <Path
        d="M136.04 95.1567C149.01 78.1964 140.031 70.2151 122.073 76.2011C108.604 81.1894 98.6277 79.1941 94.1382 69.2174L100.623 64.728C103.616 72.2104 111.098 71.7116 120.077 68.7186C143.522 59.7397 159.485 75.7022 143.522 99.1473L136.04 95.1567Z"
        strokeWidth="7.98129"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="url(#outline_paint2_linear_118_661)"
        mask="url(#outline_stroke2_118_661)"
      />
      <Path
        d="M141.527 91.6649C151.005 76.2011 139.033 68.7186 124.068 74.2058"
        strokeWidth="0.997662"
        strokeLinecap="round"
        stroke="#E3FF98"
        strokeOpacity="0.45"
      />
      <Mask id="outline_stroke3_118_661">
        <Path d="M3.35101 101.641C3.35101 91.6649 10.8335 85.1801 20.3113 85.1801C29.789 85.1801 37.2715 92.1637 37.2715 101.641C37.2715 112.117 26.2972 125.585 20.3113 131.571C14.3253 125.585 3.35101 112.117 3.35101 101.641Z" fill="white" />
      </Mask>
      <Path
        d="M3.35101 101.641C3.35101 91.6649 10.8335 85.1801 20.3113 85.1801C29.789 85.1801 37.2715 92.1637 37.2715 101.641C37.2715 112.117 26.2972 125.585 20.3113 131.571C14.3253 125.585 3.35101 112.117 3.35101 101.641Z"
        strokeWidth="7.98129"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="url(#outline_paint3_linear_118_661)"
        mask="url(#outline_stroke3_118_661)"
      />
      <Path
        d="M6.84283 99.1473C7.8405 92.1637 13.3276 88.173 19.3136 88.173"
        strokeWidth="1.24708"
        strokeLinecap="round"
        stroke="#CEFFFF"
        strokeOpacity="0.65"
      />
      <Path
        d="M26.2973 101.143C26.2973 104.449 23.6172 107.129 20.3113 107.129C17.0053 107.129 14.3253 104.449 14.3253 101.143C14.3253 97.8367 17.0053 95.1567 20.3113 95.1567C23.6172 95.1567 26.2973 97.8367 26.2973 101.143Z"
        strokeWidth="3.99065"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#14506C"
      />
      <Path
        d="M15.8218 103.637C17.8171 106.131 21.8077 107.129 24.8007 104.136"
        strokeWidth="1.49649"
        strokeLinecap="round"
        stroke="#087895"
      />
      <Mask id="outline_stroke4_118_661">
        <Path d="M60.2177 129.077C60.2177 119.101 68.199 112.117 78.1757 112.117C88.1523 112.117 96.1336 119.101 96.1336 129.077C96.1336 140.55 84.6605 153.52 78.1757 160.005C71.6909 153.52 60.2177 140.55 60.2177 129.077Z" fill="white" />
      </Mask>
      <Path
        d="M60.2177 129.077C60.2177 119.101 68.199 112.117 78.1757 112.117C88.1523 112.117 96.1336 119.101 96.1336 129.077C96.1336 140.55 84.6605 153.52 78.1757 160.005C71.6909 153.52 60.2177 140.55 60.2177 129.077Z"
        strokeWidth="7.98129"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="url(#outline_paint4_linear_118_661)"
        mask="url(#outline_stroke4_118_661)"
      />
      <Path
        d="M63.7096 126.583C65.2061 119.599 70.6932 115.609 77.178 115.609"
        strokeWidth="1.24708"
        strokeLinecap="round"
        stroke="#FFC2DC"
        strokeOpacity="0.65"
      />
      <Path
        d="M84.6605 129.077C84.6605 132.659 81.7571 135.562 78.1757 135.562C74.5942 135.562 71.6909 132.659 71.6909 129.077C71.6909 125.496 74.5942 122.592 78.1757 122.592C81.7571 122.592 84.6605 125.496 84.6605 129.077Z"
        strokeWidth="3.99065"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#7B285A"
      />
      <Path
        d="M73.1874 131.571C75.1827 134.564 80.171 135.063 83.164 132.07"
        strokeWidth="1.49649"
        strokeLinecap="round"
        stroke="#B3326B"
      />
      <Mask id="outline_stroke5_118_661">
        <Path d="M123.569 98.6485C123.569 89.1707 131.052 82.6859 140.529 82.6859C150.007 82.6859 157.49 89.1707 157.49 98.6485C157.49 109.124 146.515 122.094 140.529 128.08C134.544 122.094 123.569 109.124 123.569 98.6485Z" fill="white" />
      </Mask>
      <Path
        d="M123.569 98.6485C123.569 89.1707 131.052 82.6859 140.529 82.6859C150.007 82.6859 157.49 89.1707 157.49 98.6485C157.49 109.124 146.515 122.094 140.529 128.08C134.544 122.094 123.569 109.124 123.569 98.6485Z"
        strokeWidth="7.98129"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="url(#outline_paint5_linear_118_661)"
        mask="url(#outline_stroke5_118_661)"
      />
      <Path
        d="M127.061 96.1543C128.558 89.6695 133.546 86.1777 139.532 85.6789"
        strokeWidth="1.24708"
        strokeLinecap="round"
        stroke="#F5FFD7"
        strokeOpacity="0.75"
      />
      <Path
        d="M146.515 98.6485C146.515 101.954 143.835 104.634 140.529 104.634C137.224 104.634 134.544 101.954 134.544 98.6485C134.544 95.3425 137.224 92.6625 140.529 92.6625C143.835 92.6625 146.515 95.3425 146.515 98.6485Z"
        strokeWidth="3.99065"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#405D30"
      />
      <Path
        d="M136.04 101.143C138.035 103.637 142.026 104.634 145.019 101.641"
        strokeWidth="1.49649"
        strokeLinecap="round"
        stroke="#729C35"
      />
      <Mask id="outline_stroke6_118_661">
        <Path d="M26.2972 42.2806L157.49 2.37412C160.15 1.37646 160.815 2.37412 159.485 5.36711L108.105 97.6508C107.44 99.3136 106.443 99.3136 105.113 97.6508L86.1569 71.2128L65.206 84.6812L66.2037 60.2385L25.7984 46.2712C23.4705 45.2736 23.6368 43.9434 26.2972 42.2806Z" fill="white" />
      </Mask>
      <Path
        d="M26.2972 42.2806L157.49 2.37412C160.15 1.37646 160.815 2.37412 159.485 5.36711L108.105 97.6508C107.44 99.3136 106.443 99.3136 105.113 97.6508L86.1569 71.2128L65.206 84.6812L66.2037 60.2385L25.7984 46.2712C23.4705 45.2736 23.6368 43.9434 26.2972 42.2806Z"
        strokeWidth="7.98129"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="url(#outline_paint6_linear_118_661)"
        mask="url(#outline_stroke6_118_661)"
      />
      <Mask id="outline_stroke7_118_661">
        <Path d="M66.2037 60.2385L158.986 3.37177L86.157 71.2128L65.2061 84.6812L66.2037 60.2385Z" fill="white" />
      </Mask>
      <Path
        d="M66.2037 60.2385L158.986 3.37177L86.157 71.2128L65.2061 84.6812L66.2037 60.2385Z"
        strokeWidth="7.98129"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="url(#outline_paint7_linear_118_661)"
        mask="url(#outline_stroke7_118_661)"
      />
      <Mask id="outline_stroke8_118_661">
        <Path d="M65.2061 84.6812L75.6815 64.728L86.157 71.2128L65.2061 84.6812Z" fill="white" />
      </Mask>
      <Path
        d="M65.2061 84.6812L75.6815 64.728L86.157 71.2128L65.2061 84.6812Z"
        strokeWidth="7.98129"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#A7B8D5"
        mask="url(#outline_stroke8_118_661)"
      />
      <Mask id="outline_stroke9_118_661">
        <Path d="M75.6815 64.728L159.485 2.87292L108.105 97.6508C107.44 99.3136 106.443 99.3136 105.113 97.6508L75.6815 64.728Z" fill="white" />
      </Mask>
      <Path
        d="M75.6815 64.728L159.485 2.87292L108.105 97.6508C107.44 99.3136 106.443 99.3136 105.113 97.6508L75.6815 64.728Z"
        strokeWidth="7.98129"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="url(#outline_paint8_linear_118_661)"
        mask="url(#outline_stroke9_118_661)"
      />
      <Path
        d="M27.7937 44.2759L156.492 3.87061L76.6791 64.728"
        strokeWidth="0.997662"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="white"
        strokeOpacity="0.75"
      />
      <Path
        d="M78.1757 66.7233L106.11 95.6555"
        strokeWidth="0.997662"
        strokeLinecap="round"
        stroke="white"
        strokeOpacity="0.5"
      />
      <Defs>
        <LinearGradient
          id="outline_paint0_linear_118_661"
          x1="14.3253"
          y1="92.1637"
          x2="71.6908"
          y2="61.735"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#20DAEF" />
          <Stop offset="1" stopColor="#2C729E" />
        </LinearGradient>
        <LinearGradient
          id="outline_paint1_linear_118_661"
          x1="78.6745"
          y1="123.091"
          x2="82.1663"
          y2="67.721"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#FF645F" />
          <Stop offset="0.5" stopColor="#FF4DAB" />
          <Stop offset="1" stopColor="#923C93" />
        </LinearGradient>
        <LinearGradient
          id="outline_paint2_linear_118_661"
          x1="140.031"
          y1="93.1613"
          x2="98.6277"
          y2="68.7186"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#BDF44E" />
          <Stop offset="1" stopColor="#518665" />
        </LinearGradient>
        <LinearGradient
          id="outline_paint3_linear_118_661"
          x1="5.84517"
          y1="87.6742"
          x2="32.782"
          y2="130.574"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#9DFBFF" />
          <Stop offset="0.4" stopColor="#2BE3F5" />
          <Stop offset="1" stopColor="#008DBD" />
        </LinearGradient>
        <LinearGradient
          id="outline_paint4_linear_118_661"
          x1="63.7096"
          y1="115.609"
          x2="92.1429"
          y2="158.009"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#FF72BE" />
          <Stop offset="0.46" stopColor="#FF4286" />
          <Stop offset="1" stopColor="#FF8B42" />
        </LinearGradient>
        <LinearGradient
          id="outline_paint5_linear_118_661"
          x1="127.56"
          y1="86.6766"
          x2="153"
          y2="127.581"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#E9FF9B" />
          <Stop offset="0.45" stopColor="#B7F449" />
          <Stop offset="1" stopColor="#66BD39" />
        </LinearGradient>
        <LinearGradient
          id="outline_paint6_linear_118_661"
          x1="75.1827"
          y1="22.8262"
          x2="89.1499"
          y2="64.728"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="white" />
          <Stop offset="1" stopColor="#D5DEED" />
        </LinearGradient>
        <LinearGradient
          id="outline_paint7_linear_118_661"
          x1="72.6885"
          y1="60.7373"
          x2="96.1336"
          y2="77.1987"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#8498BD" />
          <Stop offset="1" stopColor="#D2DCED" />
        </LinearGradient>
        <LinearGradient
          id="outline_paint8_linear_118_661"
          x1="126.562"
          y1="33.3016"
          x2="97.63"
          y2="93.6601"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="white" />
          <Stop offset="0.62" stopColor="#F1F4FB" />
          <Stop offset="1" stopColor="#BBC9E2" />
        </LinearGradient>
      </Defs>
    </Svg>
  );
}
