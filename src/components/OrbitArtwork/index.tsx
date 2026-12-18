import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';

type OrbitArtworkProps = { size?: number };

// The paper plane over three map pins. Replaces the old compass star.
// Drawn from fixed shapes exported from the Figma design, never from outside text.
export default function OrbitArtwork({ size = 164 }: OrbitArtworkProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 164 164"
      fill="none"
    >
      <Path d="M13.9673 93.6555C-1.99533 78.1918 4.48947 60.2338 22.9462 56.742C38.9088 53.2502 49.8831 61.7303 66.3445 58.2385L69.8363 64.7233C51.8784 71.707 39.9065 62.728 24.9415 64.2245C10.9743 65.721 9.47778 78.1918 20.9509 89.6649L13.9673 93.6555Z" fill="url(#orbit_paint0_linear_2_116)" />
      <Path
        d="M15.4637 89.6649C3.9906 76.6953 8.97891 63.2268 23.445 60.7327C37.4123 58.2385 49.3842 66.2198 63.3515 62.728"
        strokeWidth="0.997662"
        strokeLinecap="round"
        stroke="#A5FAFF"
        strokeOpacity="0.42"
      />
      <Path d="M70.834 121.59C89.2907 109.618 88.7919 97.6462 74.8246 89.166C62.3538 81.6836 61.855 71.2081 73.827 61.7303L80.8106 66.7187C71.3328 73.2035 72.8293 78.1918 81.3094 83.1801C100.764 94.1544 96.7732 112.611 77.8176 127.077L70.834 121.59Z" fill="url(#orbit_paint1_linear_2_116)" />
      <Path
        d="M75.3235 121.091C91.286 108.62 91.7849 96.6485 78.8153 88.6672"
        strokeWidth="0.997662"
        strokeLinecap="round"
        stroke="#FFACD1"
        strokeOpacity="0.4"
      />
      <Path d="M132.689 93.1567C145.659 76.1964 136.68 68.2151 118.722 74.2011C105.253 79.1894 95.2767 77.1941 90.7872 67.2174L97.272 62.728C100.265 70.2104 107.747 69.7116 116.726 66.7186C140.171 57.7397 156.134 73.7022 140.171 97.1473L132.689 93.1567Z" fill="url(#orbit_paint2_linear_2_116)" />
      <Path
        d="M138.176 89.6649C147.654 74.2011 135.682 66.7186 120.717 72.2058"
        strokeWidth="0.997662"
        strokeLinecap="round"
        stroke="#E3FF98"
        strokeOpacity="0.45"
      />
      <Path d="M4.4895 99.6415C4.4895 91.1613 10.9743 85.6742 19.4544 85.6742C29.431 85.6742 36.9135 92.6578 36.9135 102.136C36.9135 112.611 25.4404 127.077 21.4498 132.065C15.9626 127.077 4.4895 110.616 4.4895 99.6415Z" fill="#080A20" fillOpacity="0.3" />
      <Path d="M0 99.6415C0 89.6649 7.48246 83.1801 16.9602 83.1801C26.438 83.1801 33.9205 90.1637 33.9205 99.6415C33.9205 110.117 22.9462 123.585 16.9602 129.571C10.9743 123.585 0 110.117 0 99.6415Z" fill="url(#orbit_paint3_linear_2_116)" />
      <Path
        d="M3.49182 97.1473C4.48948 90.1637 9.97662 86.173 15.9626 86.173"
        strokeWidth="1.24708"
        strokeLinecap="round"
        stroke="#CEFFFF"
        strokeOpacity="0.65"
      />
      <Path
        d="M16.9603 105.129C20.2662 105.129 22.9462 102.449 22.9462 99.1426C22.9462 95.8367 20.2662 93.1567 16.9603 93.1567C13.6543 93.1567 10.9743 95.8367 10.9743 99.1426C10.9743 102.449 13.6543 105.129 16.9603 105.129Z"
        fill="#14506C"
        strokeWidth="0.997662"
        stroke="#90F6FF"
      />
      <Path
        d="M12.4708 101.637C14.4661 104.131 18.4567 105.129 21.4497 102.136"
        strokeWidth="1.49649"
        strokeLinecap="round"
        stroke="#087895"
      />
      <Path d="M60.8574 130.07C60.8574 120.094 67.841 113.609 77.8176 113.609C87.7942 113.609 95.2767 120.592 95.2767 130.569C95.2767 141.044 84.3024 153.515 78.3164 160C71.8316 153.515 60.8574 140.546 60.8574 130.07Z" fill="#09091E" fillOpacity="0.35" />
      <Path d="M56.8667 127.077C56.8667 117.101 64.848 110.117 74.8246 110.117C84.8012 110.117 92.7825 117.101 92.7825 127.077C92.7825 138.55 81.3094 151.52 74.8246 158.005C68.3398 151.52 56.8667 138.55 56.8667 127.077Z" fill="url(#orbit_paint4_linear_2_116)" />
      <Path
        d="M60.3585 124.583C61.855 117.599 67.3422 113.609 73.827 113.609"
        strokeWidth="1.24708"
        strokeLinecap="round"
        stroke="#FFC2DC"
        strokeOpacity="0.65"
      />
      <Path
        d="M74.8246 133.562C78.4061 133.562 81.3094 130.659 81.3094 127.077C81.3094 123.496 78.4061 120.592 74.8246 120.592C71.2432 120.592 68.3398 123.496 68.3398 127.077C68.3398 130.659 71.2432 133.562 74.8246 133.562Z"
        fill="#7B285A"
        strokeWidth="0.997662"
        stroke="#FFA0B7"
      />
      <Path
        d="M69.8363 129.571C71.8317 132.564 76.82 133.063 79.813 130.07"
        strokeWidth="1.49649"
        strokeLinecap="round"
        stroke="#B3326B"
      />
      <Path d="M124.209 99.6415C124.209 90.1637 131.193 84.1777 140.67 84.1777C150.148 84.1777 157.132 90.6625 157.132 100.14C157.132 110.117 146.656 123.585 140.67 129.073C134.684 123.087 124.209 110.117 124.209 99.6415Z" fill="#080B1C" fillOpacity="0.3" />
      <Path d="M120.218 96.6485C120.218 87.1707 127.701 80.6859 137.178 80.6859C146.656 80.6859 154.139 87.1707 154.139 96.6485C154.139 107.124 143.164 120.094 137.178 126.08C131.193 120.094 120.218 107.124 120.218 96.6485Z" fill="url(#orbit_paint5_linear_2_116)" />
      <Path
        d="M123.71 94.1543C125.207 87.6695 130.195 84.1777 136.181 83.6789"
        strokeWidth="1.24708"
        strokeLinecap="round"
        stroke="#F5FFD7"
        strokeOpacity="0.75"
      />
      <Path
        d="M137.178 102.634C140.484 102.634 143.164 99.9545 143.164 96.6485C143.164 93.3425 140.484 90.6625 137.178 90.6625C133.873 90.6625 131.193 93.3425 131.193 96.6485C131.193 99.9545 133.873 102.634 137.178 102.634Z"
        fill="#405D30"
        strokeWidth="0.997662"
        stroke="#DDFF91"
      />
      <Path
        d="M132.689 99.1426C134.684 101.637 138.675 102.634 141.668 99.6415"
        strokeWidth="1.49649"
        strokeLinecap="round"
        stroke="#729C35"
      />
      <Path d="M25.4404 46.2665L154.638 5.86124C157.298 4.86358 157.963 5.86124 156.633 8.85423L107.747 101.138C107.082 102.468 106.085 102.468 104.754 101.138L85.3001 74.2011L64.3492 87.6695L64.848 62.728L25.4404 46.2665Z" fill="#08091E" fillOpacity="0.25" />
      <Path d="M22.9462 40.2806L154.139 0.374123C156.799 -0.623539 157.464 0.374123 156.134 3.36711L104.754 95.6508C104.089 97.3136 103.092 97.3136 101.761 95.6508L82.8059 69.2128L61.855 82.6812L62.8527 58.2385L22.4474 44.2712C20.1195 43.2736 20.2858 41.9434 22.9462 40.2806Z" fill="url(#orbit_paint6_linear_2_116)" />
      <Path d="M62.8527 58.2385L155.635 1.37177L82.8059 69.2128L61.855 82.6812L62.8527 58.2385Z" fill="url(#orbit_paint7_linear_2_116)" />
      <Path d="M61.855 82.6812L72.3305 62.728L82.8059 69.2128L61.855 82.6812Z" fill="#A7B8D5" />
      <Path d="M72.3305 62.728L156.134 0.872925L104.754 95.6508C104.089 97.3136 103.092 97.3136 101.761 95.6508L72.3305 62.728Z" fill="url(#orbit_paint8_linear_2_116)" />
      <Path
        d="M24.4427 42.2759L153.141 1.87061L73.3281 62.728"
        strokeWidth="0.997662"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="white"
        strokeOpacity="0.75"
      />
      <Path
        d="M74.8246 64.7233L102.759 93.6555"
        strokeWidth="0.997662"
        strokeLinecap="round"
        stroke="white"
        strokeOpacity="0.5"
      />
      <Defs>
        <LinearGradient
          id="orbit_paint0_linear_2_116"
          x1="10.9743"
          y1="90.1637"
          x2="68.3398"
          y2="59.735"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#20DAEF" />
          <Stop offset="1" stopColor="#2C729E" />
        </LinearGradient>
        <LinearGradient
          id="orbit_paint1_linear_2_116"
          x1="75.3235"
          y1="121.091"
          x2="78.8153"
          y2="65.721"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#FF645F" />
          <Stop offset="0.5" stopColor="#FF4DAB" />
          <Stop offset="1" stopColor="#923C93" />
        </LinearGradient>
        <LinearGradient
          id="orbit_paint2_linear_2_116"
          x1="136.68"
          y1="91.1613"
          x2="95.2767"
          y2="66.7186"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#BDF44E" />
          <Stop offset="1" stopColor="#518665" />
        </LinearGradient>
        <LinearGradient
          id="orbit_paint3_linear_2_116"
          x1="2.49415"
          y1="85.6742"
          x2="29.431"
          y2="128.574"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#9DFBFF" />
          <Stop offset="0.4" stopColor="#2BE3F5" />
          <Stop offset="1" stopColor="#008DBD" />
        </LinearGradient>
        <LinearGradient
          id="orbit_paint4_linear_2_116"
          x1="60.3585"
          y1="113.609"
          x2="88.7919"
          y2="156.009"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#FF72BE" />
          <Stop offset="0.46" stopColor="#FF4286" />
          <Stop offset="1" stopColor="#FF8B42" />
        </LinearGradient>
        <LinearGradient
          id="orbit_paint5_linear_2_116"
          x1="124.209"
          y1="84.6766"
          x2="149.649"
          y2="125.581"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#E9FF9B" />
          <Stop offset="0.45" stopColor="#B7F449" />
          <Stop offset="1" stopColor="#66BD39" />
        </LinearGradient>
        <LinearGradient
          id="orbit_paint6_linear_2_116"
          x1="71.8316"
          y1="20.8262"
          x2="85.7989"
          y2="62.728"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="white" />
          <Stop offset="1" stopColor="#D5DEED" />
        </LinearGradient>
        <LinearGradient
          id="orbit_paint7_linear_2_116"
          x1="69.3375"
          y1="58.7373"
          x2="92.7826"
          y2="75.1987"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#8498BD" />
          <Stop offset="1" stopColor="#D2DCED" />
        </LinearGradient>
        <LinearGradient
          id="orbit_paint8_linear_2_116"
          x1="123.211"
          y1="31.3016"
          x2="94.279"
          y2="91.6601"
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
