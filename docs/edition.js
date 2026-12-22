"use strict";
(() => {
  // Original layouts and vector artwork. Keep the IDs for gradients local to each instance.
  const leadArt = {
    stripe: `<div class="art stripe">
<div class="flow"><svg viewBox="0 0 1000 560" preserveAspectRatio="none"><defs><linearGradient id="ed-NUM-silk" x1=".18" y1=".69" x2=".8" y2=".14"><stop offset="0%" stop-color="#fff" stop-opacity="0.15"/><stop offset="16%" stop-color="#bdceff" stop-opacity="0.86"/><stop offset="29%" stop-color="#b2abff" stop-opacity="1"/><stop offset="44%" stop-color="#fd85e2" stop-opacity="1"/><stop offset="57%" stop-color="#fe9131" stop-opacity="1"/><stop offset="75%" stop-color="#ff9a14" stop-opacity="1"/><stop offset="90%" stop-color="#fc7630" stop-opacity="1"/><stop offset="100%" stop-color="#f96bee" stop-opacity="0.65"/></linearGradient><linearGradient id="ed-NUM-sun" x1=".14" y1=".6" x2=".91" y2=".26"><stop offset="0%" stop-color="#bdceff" stop-opacity="0.12"/><stop offset="23%" stop-color="#fd85e2" stop-opacity="0.25"/><stop offset="39%" stop-color="#fff" stop-opacity="0.8"/><stop offset="45%" stop-color="#fe9131" stop-opacity="0.75"/><stop offset="75%" stop-color="#ff9a14" stop-opacity="1"/><stop offset="100%" stop-color="#ea2261" stop-opacity="0.74"/></linearGradient><linearGradient id="ed-NUM-sweep" x1=".2" y1="0" x2=".93" y2=".67"><stop offset="0%" stop-color="#fff" stop-opacity="0"/><stop offset="30%" stop-color="#f96bee" stop-opacity="0.85"/><stop offset="60%" stop-color="#fc7630" stop-opacity="1"/><stop offset="91%" stop-color="#533afd" stop-opacity="1"/></linearGradient><filter id="ed-NUM-haze" x="-15%" y="-15%" width="130%" height="130%"><feGaussianBlur stdDeviation="5"/></filter><filter id="ed-NUM-sheen"><feGaussianBlur stdDeviation="1.9"/></filter></defs><g filter="url(#ed-NUM-haze)"><path d="M370 -120 C610 136 1080 23 1190 296 L1160 685 C999 421 573 252 370 -120Z" fill="url(#ed-NUM-sweep)"/>
 <path d="M194 -90 C326 179 877 254 941 614 C1176 496 858 74 803 -120Z" fill="url(#ed-NUM-silk)"/>
 <path d="M305 -101 C437 148 993 158 963 622 C1102 360 859 13 853 -123Z" fill="url(#ed-NUM-sun)"/>
 <path d="M440 -60 C574 124 948 135 962 619 C1058 320 766 118 719 -96Z" fill="url(#ed-NUM-sun)"/></g><g fill="none" filter="url(#ed-NUM-sheen)"><path d="M472.1 -50 C572.6 150.2 981.2 200.7 972.5 600" stroke="#fe9215" stroke-width="3.66" opacity="0.03"/><path d="M458.2 -50 C563.9 149.5 977.9 201.7 970.9 600" stroke="#f96bee" stroke-width="0.63" opacity="0.03"/><path d="M280.2 -50 C452.6 140.2 936.0 214.7 950.5 600" stroke="#ffffff" stroke-width="3.99" opacity="0.10"/><path d="M421.4 -50 C540.9 147.6 969.2 204.4 966.7 600" stroke="#fe9215" stroke-width="2.20" opacity="0.07"/><path d="M607.8 -50 C657.4 157.3 1013.1 190.8 988.0 600" stroke="#f96bee" stroke-width="2.11" opacity="0.06"/><path d="M411.7 -50 C534.8 147.1 966.9 205.1 965.6 600" stroke="#ffffff" stroke-width="1.00" opacity="0.03"/><path d="M321.4 -50 C478.4 142.4 945.7 211.7 955.2 600" stroke="#f96bee" stroke-width="0.98" opacity="0.10"/><path d="M741.4 -50 C740.9 164.2 1044.6 181.1 1003.3 600" stroke="#ffffff" stroke-width="2.05" opacity="0.03"/><path d="M504.5 -50 C592.8 151.9 988.8 198.3 976.2 600" stroke="#ffffff" stroke-width="1.35" opacity="0.05"/><path d="M395.0 -50 C524.4 146.2 963.0 206.3 963.6 600" stroke="#ffffff" stroke-width="0.70" opacity="0.14"/><path d="M602.3 -50 C654.0 157.0 1011.8 191.2 987.4 600" stroke="#fe9215" stroke-width="0.67" opacity="0.11"/><path d="M629.8 -50 C671.1 158.4 1018.3 189.2 990.5 600" stroke="#fe9215" stroke-width="4.15" opacity="0.06"/><path d="M502.0 -50 C591.3 151.8 988.2 198.5 975.9 600" stroke="#f96bee" stroke-width="3.15" opacity="0.08"/><path d="M388.0 -50 C520.0 145.8 961.4 206.8 962.8 600" stroke="#f96bee" stroke-width="4.97" opacity="0.11"/><path d="M753.6 -50 C748.5 164.9 1047.4 180.2 1004.7 600" stroke="#fe9215" stroke-width="4.19" opacity="0.12"/><path d="M296.9 -50 C463.1 141.1 939.9 213.5 952.4 600" stroke="#ffffff" stroke-width="0.54" opacity="0.13"/><path d="M554.4 -50 C624.0 154.5 1000.5 194.7 981.9 600" stroke="#fe9215" stroke-width="3.41" opacity="0.09"/><path d="M753.4 -50 C748.4 164.9 1047.4 180.2 1004.7 600" stroke="#f96bee" stroke-width="3.04" opacity="0.07"/><path d="M449.3 -50 C558.3 149.0 975.8 202.4 969.9 600" stroke="#ffffff" stroke-width="4.27" opacity="0.09"/><path d="M304.5 -50 C467.8 141.5 941.7 212.9 953.3 600" stroke="#f96bee" stroke-width="3.92" opacity="0.10"/><path d="M503.5 -50 C592.2 151.8 988.6 198.4 976.1 600" stroke="#ffffff" stroke-width="1.31" opacity="0.10"/><path d="M677.1 -50 C700.7 160.9 1029.4 185.8 996.0 600" stroke="#fe9215" stroke-width="3.42" opacity="0.13"/><path d="M306.3 -50 C468.9 141.6 942.1 212.8 953.5 600" stroke="#ffffff" stroke-width="0.53" opacity="0.05"/><path d="M606.4 -50 C656.5 157.2 1012.8 190.9 987.9 600" stroke="#fe9215" stroke-width="3.55" opacity="0.12"/><path d="M745.9 -50 C743.7 164.5 1045.6 180.7 1003.8 600" stroke="#ffffff" stroke-width="1.76" opacity="0.14"/><path d="M402.0 -50 C528.8 146.6 964.7 205.8 964.4 600" stroke="#ffffff" stroke-width="4.98" opacity="0.11"/><path d="M654.4 -50 C686.5 159.7 1024.1 187.4 993.4 600" stroke="#f96bee" stroke-width="2.96" opacity="0.08"/><path d="M412.4 -50 C535.2 147.1 967.1 205.1 965.6 600" stroke="#f96bee" stroke-width="2.31" opacity="0.06"/><path d="M699.7 -50 C714.8 162.1 1034.7 184.1 998.5 600" stroke="#f96bee" stroke-width="0.83" opacity="0.05"/><path d="M728.9 -50 C733.0 163.6 1041.6 182.0 1001.9 600" stroke="#fe9215" stroke-width="1.10" opacity="0.13"/><path d="M466.1 -50 C568.8 149.9 979.7 201.1 971.8 600" stroke="#f96bee" stroke-width="4.60" opacity="0.03"/><path d="M709.1 -50 C720.7 162.6 1037.0 183.4 999.6 600" stroke="#ffffff" stroke-width="1.75" opacity="0.08"/><path d="M672.2 -50 C697.6 160.6 1028.3 186.1 995.4 600" stroke="#ffffff" stroke-width="0.66" opacity="0.05"/><path d="M510.1 -50 C596.3 152.2 990.1 197.9 976.8 600" stroke="#fe9215" stroke-width="1.72" opacity="0.07"/><path d="M343.0 -50 C491.9 143.5 950.8 210.1 957.7 600" stroke="#f96bee" stroke-width="1.63" opacity="0.05"/><path d="M562.6 -50 C629.2 154.9 1002.5 194.1 982.8 600" stroke="#fe9215" stroke-width="1.01" opacity="0.14"/><path d="M714.4 -50 C724.0 162.8 1038.2 183.0 1000.2 600" stroke="#ffffff" stroke-width="4.59" opacity="0.03"/><path d="M713.8 -50 C723.6 162.8 1038.1 183.1 1000.2 600" stroke="#fe9215" stroke-width="3.57" opacity="0.12"/><path d="M459.4 -50 C564.6 149.6 978.2 201.6 971.0 600" stroke="#fe9215" stroke-width="3.84" opacity="0.10"/><path d="M491.5 -50 C584.7 151.2 985.7 199.3 974.7 600" stroke="#ffffff" stroke-width="1.20" opacity="0.04"/><path d="M754.7 -50 C749.2 164.9 1047.7 180.1 1004.9 600" stroke="#f96bee" stroke-width="1.90" opacity="0.08"/><path d="M377.7 -50 C513.6 145.3 958.9 207.6 961.7 600" stroke="#ffffff" stroke-width="1.25" opacity="0.09"/><path d="M313.1 -50 C473.2 141.9 943.7 212.3 954.2 600" stroke="#ffffff" stroke-width="2.26" opacity="0.08"/><path d="M582.4 -50 C641.5 156.0 1007.1 192.7 985.1 600" stroke="#f96bee" stroke-width="2.31" opacity="0.05"/><path d="M666.1 -50 C693.8 160.3 1026.8 186.6 994.7 600" stroke="#ffffff" stroke-width="3.55" opacity="0.10"/><path d="M430.5 -50 C546.5 148.0 971.4 203.7 967.7 600" stroke="#fe9215" stroke-width="4.72" opacity="0.14"/><path d="M574.3 -50 C636.4 155.5 1005.2 193.3 984.2 600" stroke="#f96bee" stroke-width="0.57" opacity="0.12"/><path d="M332.2 -50 C485.1 142.9 948.2 210.9 956.4 600" stroke="#ffffff" stroke-width="1.25" opacity="0.04"/><path d="M331.5 -50 C484.7 142.9 948.1 211.0 956.4 600" stroke="#ffffff" stroke-width="4.53" opacity="0.10"/><path d="M407.1 -50 C531.9 146.8 965.9 205.4 965.0 600" stroke="#f96bee" stroke-width="4.22" opacity="0.05"/><path d="M407.8 -50 C532.4 146.9 966.0 205.4 965.1 600" stroke="#ffffff" stroke-width="1.85" opacity="0.11"/><path d="M644.8 -50 C680.5 159.2 1021.8 188.1 992.3 600" stroke="#ffffff" stroke-width="3.47" opacity="0.04"/><path d="M361.8 -50 C503.6 144.5 955.2 208.7 959.8 600" stroke="#f96bee" stroke-width="4.61" opacity="0.08"/><path d="M411.8 -50 C534.9 147.1 967.0 205.1 965.6 600" stroke="#f96bee" stroke-width="3.60" opacity="0.13"/><path d="M514.2 -50 C598.9 152.4 991.1 197.6 977.3 600" stroke="#f96bee" stroke-width="2.66" opacity="0.03"/><path d="M607.3 -50 C657.1 157.3 1013.0 190.8 988.0 600" stroke="#fe9215" stroke-width="1.37" opacity="0.12"/><path d="M506.6 -50 C594.1 152.0 989.3 198.2 976.4 600" stroke="#fe9215" stroke-width="3.99" opacity="0.06"/><path d="M450.6 -50 C559.1 149.1 976.1 202.3 970.0 600" stroke="#f96bee" stroke-width="2.43" opacity="0.02"/><path d="M407.0 -50 C531.9 146.8 965.8 205.4 965.0 600" stroke="#fe9215" stroke-width="2.47" opacity="0.02"/><path d="M661.2 -50 C690.8 160.1 1025.7 186.9 994.1 600" stroke="#f96bee" stroke-width="0.59" opacity="0.11"/><path d="M377.2 -50 C513.3 145.3 958.8 207.6 961.6 600" stroke="#fe9215" stroke-width="1.96" opacity="0.11"/><path d="M696.2 -50 C712.6 161.9 1033.9 184.4 998.2 600" stroke="#f96bee" stroke-width="2.50" opacity="0.13"/><path d="M551.0 -50 C621.8 154.3 999.7 195.0 981.5 600" stroke="#ffffff" stroke-width="1.82" opacity="0.10"/><path d="M639.9 -50 C677.4 159.0 1020.7 188.5 991.7 600" stroke="#f96bee" stroke-width="4.25" opacity="0.02"/><path d="M443.0 -50 C554.4 148.7 974.3 202.8 969.1 600" stroke="#ffffff" stroke-width="4.09" opacity="0.08"/><path d="M728.9 -50 C733.1 163.6 1041.6 182.0 1001.9 600" stroke="#ffffff" stroke-width="1.89" opacity="0.03"/><path d="M487.4 -50 C582.1 151.0 984.8 199.6 974.2 600" stroke="#ffffff" stroke-width="4.51" opacity="0.08"/><path d="M447.8 -50 C557.4 148.9 975.4 202.5 969.7 600" stroke="#ffffff" stroke-width="0.75" opacity="0.09"/><path d="M618.2 -50 C663.9 157.8 1015.6 190.0 989.2 600" stroke="#f96bee" stroke-width="4.25" opacity="0.08"/><path d="M729.1 -50 C733.2 163.6 1041.7 182.0 1001.9 600" stroke="#f96bee" stroke-width="2.52" opacity="0.12"/><path d="M613.9 -50 C661.2 157.6 1014.5 190.4 988.7 600" stroke="#f96bee" stroke-width="0.64" opacity="0.02"/><path d="M283.6 -50 C454.7 140.4 936.8 214.4 950.9 600" stroke="#fe9215" stroke-width="3.01" opacity="0.03"/><path d="M702.9 -50 C716.8 162.2 1035.5 183.9 998.9 600" stroke="#fe9215" stroke-width="3.99" opacity="0.10"/><path d="M553.4 -50 C623.4 154.4 1000.3 194.8 981.8 600" stroke="#f96bee" stroke-width="3.01" opacity="0.03"/><path d="M507.8 -50 C594.9 152.1 989.6 198.1 976.6 600" stroke="#fe9215" stroke-width="2.84" opacity="0.14"/><path d="M378.8 -50 C514.3 145.4 959.2 207.5 961.8 600" stroke="#ffffff" stroke-width="2.90" opacity="0.03"/><path d="M528.1 -50 C607.5 153.1 994.3 196.6 978.9 600" stroke="#ffffff" stroke-width="1.43" opacity="0.05"/><path d="M408.1 -50 C532.5 146.9 966.1 205.4 965.1 600" stroke="#ffffff" stroke-width="4.13" opacity="0.13"/><path d="M440.9 -50 C553.1 148.6 973.8 203.0 968.9 600" stroke="#fe9215" stroke-width="2.80" opacity="0.10"/><path d="M288.7 -50 C458.0 140.7 938.0 214.1 951.5 600" stroke="#ffffff" stroke-width="2.40" opacity="0.10"/><path d="M491.4 -50 C584.7 151.2 985.7 199.3 974.7 600" stroke="#ffffff" stroke-width="0.56" opacity="0.05"/><path d="M368.4 -50 C507.8 144.8 956.8 208.3 960.6 600" stroke="#fe9215" stroke-width="1.94" opacity="0.06"/><path d="M683.2 -50 C704.5 161.2 1030.9 185.3 996.7 600" stroke="#ffffff" stroke-width="2.26" opacity="0.08"/><path d="M541.7 -50 C616.1 153.8 997.6 195.6 980.4 600" stroke="#f96bee" stroke-width="3.15" opacity="0.04"/><path d="M296.2 -50 C462.6 141.1 939.7 213.5 952.3 600" stroke="#f96bee" stroke-width="3.71" opacity="0.10"/><path d="M738.0 -50 C738.7 164.1 1043.8 181.3 1002.9 600" stroke="#f96bee" stroke-width="1.59" opacity="0.11"/><path d="M548.4 -50 C620.2 154.2 999.1 195.1 981.2 600" stroke="#fe9215" stroke-width="4.58" opacity="0.07"/><path d="M571.1 -50 C634.5 155.4 1004.5 193.5 983.8 600" stroke="#ffffff" stroke-width="2.70" opacity="0.05"/><path d="M734.1 -50 C736.3 163.9 1042.8 181.6 1002.5 600" stroke="#fe9215" stroke-width="1.52" opacity="0.04"/><path d="M279.6 -50 C452.3 140.2 935.9 214.7 950.4 600" stroke="#fe9215" stroke-width="0.89" opacity="0.14"/><path d="M544.3 -50 C617.7 154.0 998.2 195.4 980.7 600" stroke="#fe9215" stroke-width="1.58" opacity="0.12"/><path d="M615.0 -50 C661.9 157.7 1014.8 190.3 988.8 600" stroke="#ffffff" stroke-width="2.68" opacity="0.13"/><path d="M548.9 -50 C620.6 154.2 999.2 195.1 981.3 600" stroke="#ffffff" stroke-width="4.95" opacity="0.07"/><path d="M580.4 -50 C640.3 155.9 1006.7 192.8 984.9 600" stroke="#fe9215" stroke-width="3.28" opacity="0.06"/><path d="M295.8 -50 C462.4 141.0 939.7 213.6 952.3 600" stroke="#f96bee" stroke-width="0.85" opacity="0.03"/><path d="M316.6 -50 C475.3 142.1 944.5 212.0 954.6 600" stroke="#fe9215" stroke-width="2.07" opacity="0.02"/><path d="M468.3 -50 C570.2 150.0 980.3 201.0 972.0 600" stroke="#fe9215" stroke-width="4.96" opacity="0.13"/><path d="M515.5 -50 C599.7 152.5 991.4 197.5 977.4 600" stroke="#fe9215" stroke-width="4.79" opacity="0.02"/><path d="M352.0 -50 C497.5 144.0 952.9 209.5 958.7 600" stroke="#f96bee" stroke-width="3.78" opacity="0.13"/><path d="M292.5 -50 C460.3 140.9 938.9 213.8 951.9 600" stroke="#f96bee" stroke-width="2.96" opacity="0.02"/><path d="M463.3 -50 C567.1 149.8 979.1 201.3 971.5 600" stroke="#fe9215" stroke-width="3.66" opacity="0.02"/><path d="M325.2 -50 C480.7 142.6 946.6 211.4 955.6 600" stroke="#fe9215" stroke-width="2.57" opacity="0.14"/><path d="M732.8 -50 C735.5 163.8 1042.5 181.7 1002.3 600" stroke="#f96bee" stroke-width="0.64" opacity="0.12"/><path d="M444.4 -50 C555.3 148.8 974.7 202.7 969.3 600" stroke="#f96bee" stroke-width="1.78" opacity="0.08"/><path d="M676.5 -50 C700.3 160.9 1029.3 185.8 995.9 600" stroke="#ffffff" stroke-width="2.35" opacity="0.11"/><path d="M331.6 -50 C484.7 142.9 948.1 210.9 956.4 600" stroke="#fe9215" stroke-width="2.61" opacity="0.07"/><path d="M520.5 -50 C602.8 152.7 992.6 197.2 978.0 600" stroke="#ffffff" stroke-width="1.36" opacity="0.10"/><path d="M453.3 -50 C560.8 149.2 976.7 202.1 970.3 600" stroke="#ffffff" stroke-width="1.19" opacity="0.11"/><path d="M507.1 -50 C594.4 152.0 989.4 198.1 976.5 600" stroke="#fe9215" stroke-width="2.25" opacity="0.09"/><path d="M390.5 -50 C521.5 146.0 961.9 206.7 963.1 600" stroke="#f96bee" stroke-width="1.78" opacity="0.10"/><path d="M736.8 -50 C738.0 164.0 1043.5 181.4 1002.8 600" stroke="#ffffff" stroke-width="2.03" opacity="0.12"/><path d="M574.1 -50 C636.3 155.5 1005.2 193.3 984.2 600" stroke="#fe9215" stroke-width="1.03" opacity="0.13"/><path d="M425.0 -50 C543.1 147.8 970.1 204.1 967.1 600" stroke="#fe9215" stroke-width="4.63" opacity="0.03"/><path d="M569.2 -50 C633.2 155.3 1004.0 193.6 983.6 600" stroke="#ffffff" stroke-width="3.63" opacity="0.03"/><path d="M336.7 -50 C487.9 143.2 949.3 210.6 957.0 600" stroke="#f96bee" stroke-width="3.33" opacity="0.07"/><path d="M714.8 -50 C724.3 162.9 1038.3 183.0 1000.3 600" stroke="#fe9215" stroke-width="4.69" opacity="0.08"/><path d="M290.9 -50 C459.3 140.8 938.5 213.9 951.7 600" stroke="#fe9215" stroke-width="2.99" opacity="0.07"/><path d="M284.2 -50 C455.1 140.4 936.9 214.4 950.9 600" stroke="#ffffff" stroke-width="1.05" opacity="0.06"/><path d="M671.5 -50 C697.2 160.6 1028.1 186.2 995.3 600" stroke="#fe9215" stroke-width="4.84" opacity="0.04"/><path d="M454.7 -50 C561.7 149.3 977.1 202.0 970.5 600" stroke="#fe9215" stroke-width="4.16" opacity="0.13"/><path d="M315.0 -50 C474.4 142.0 944.2 212.2 954.5 600" stroke="#ffffff" stroke-width="0.72" opacity="0.05"/><path d="M405.4 -50 C530.9 146.7 965.5 205.6 964.8 600" stroke="#f96bee" stroke-width="2.37" opacity="0.10"/><path d="M489.2 -50 C583.2 151.1 985.2 199.5 974.4 600" stroke="#fe9215" stroke-width="1.79" opacity="0.11"/><path d="M349.0 -50 C495.6 143.8 952.2 209.7 958.4 600" stroke="#fe9215" stroke-width="1.26" opacity="0.04"/><path d="M710.4 -50 C721.5 162.6 1037.3 183.3 999.8 600" stroke="#fe9215" stroke-width="0.64" opacity="0.03"/><path d="M598.2 -50 C651.4 156.8 1010.8 191.5 986.9 600" stroke="#fe9215" stroke-width="0.62" opacity="0.12"/><path d="M416.3 -50 C537.7 147.3 968.0 204.8 966.1 600" stroke="#f96bee" stroke-width="4.07" opacity="0.14"/><path d="M463.7 -50 C567.3 149.8 979.2 201.3 971.5 600" stroke="#fe9215" stroke-width="0.92" opacity="0.07"/><path d="M723.2 -50 C729.5 163.3 1040.3 182.4 1001.2 600" stroke="#fe9215" stroke-width="1.53" opacity="0.12"/><path d="M545.0 -50 C618.1 154.0 998.3 195.4 980.8 600" stroke="#fe9215" stroke-width="0.89" opacity="0.04"/><path d="M454.9 -50 C561.8 149.3 977.1 202.0 970.5 600" stroke="#fe9215" stroke-width="4.01" opacity="0.10"/><path d="M284.1 -50 C455.0 140.4 936.9 214.4 950.9 600" stroke="#ffffff" stroke-width="3.43" opacity="0.14"/><path d="M691.2 -50 C709.5 161.6 1032.8 184.7 997.6 600" stroke="#fe9215" stroke-width="3.63" opacity="0.06"/><path d="M587.1 -50 C644.5 156.2 1008.2 192.3 985.6 600" stroke="#f96bee" stroke-width="4.93" opacity="0.04"/><path d="M414.3 -50 C536.4 147.2 967.5 204.9 965.8 600" stroke="#f96bee" stroke-width="3.30" opacity="0.03"/><path d="M330.5 -50 C484.1 142.8 947.8 211.0 956.2 600" stroke="#fe9215" stroke-width="1.67" opacity="0.13"/><path d="M744.9 -50 C743.1 164.4 1045.4 180.8 1003.7 600" stroke="#ffffff" stroke-width="1.12" opacity="0.03"/><path d="M673.7 -50 C698.5 160.7 1028.6 186.0 995.6 600" stroke="#f96bee" stroke-width="4.38" opacity="0.07"/><path d="M622.6 -50 C666.6 158.1 1016.6 189.7 989.7 600" stroke="#ffffff" stroke-width="3.29" opacity="0.10"/><path d="M393.6 -50 C523.5 146.1 962.7 206.4 963.5 600" stroke="#f96bee" stroke-width="2.29" opacity="0.09"/><path d="M447.7 -50 C557.3 148.9 975.4 202.5 969.7 600" stroke="#ffffff" stroke-width="1.57" opacity="0.04"/><path d="M573.7 -50 C636.1 155.5 1005.1 193.3 984.1 600" stroke="#ffffff" stroke-width="3.82" opacity="0.11"/><path d="M474.9 -50 C574.3 150.4 981.8 200.5 972.8 600" stroke="#fe9215" stroke-width="2.62" opacity="0.03"/><path d="M433.2 -50 C548.3 148.2 972.0 203.5 968.0 600" stroke="#ffffff" stroke-width="4.22" opacity="0.02"/><path d="M281.2 -50 C453.3 140.3 936.2 214.6 950.6 600" stroke="#f96bee" stroke-width="3.12" opacity="0.02"/></g></svg></div>
<div class="st-copy">
 <div class="st-kicker"><i></i> Global payments</div>
 <div class="st-title">Borderless<br><span>by design.</span></div>
 <div class="st-actions"><b>Start now <svg class="ic" aria-hidden="true"><use href="#ed-i-next"/></svg></b><span>View docs <svg class="ic" aria-hidden="true"><use href="#ed-i-right"/></svg></span></div>
</div>
<div class="st-panel">
 <div class="st-sum"><span>Net volume</span><span>Today <i>⌄</i></span></div>
 <div class="st-total">$48,294.20</div>
 <div class="st-graph"><svg viewBox="-4 -2 408 125" preserveAspectRatio="none"><defs><linearGradient id="ed-NUM-ink1" x2="0" y2="1"><stop offset="0%" stop-color="#533afd" stop-opacity="0.27"/><stop offset="100%" stop-color="#533afd" stop-opacity="0"/></linearGradient></defs><path d="M0 12h400" stroke="#e3e8ee" stroke-width="1"/><path d="M0 48h400" stroke="#e3e8ee" stroke-width="1"/><path d="M0 84h400" stroke="#e3e8ee" stroke-width="1"/><path d="M0 119h400" stroke="#e3e8ee" stroke-width="1"/><path d="M0 95 L22.22 85 L44.44 83 L66.67 92 L88.89 79 L111.11 78 L133.33 67 L155.56 78 L177.78 62 L200.0 61 L222.22 50 L244.44 56 L266.67 45 L288.89 49 L311.11 37 L333.33 36 L355.56 22 L377.78 25 L400.0 11 L400 120H0Z" fill="url(#ed-NUM-ink1)"/><path d="M0 95 L22.22 85 L44.44 83 L66.67 92 L88.89 79 L111.11 78 L133.33 67 L155.56 78 L177.78 62 L200.0 61 L222.22 50 L244.44 56 L266.67 45 L288.89 49 L311.11 37 L333.33 36 L355.56 22 L377.78 25 L400.0 11" stroke="#533afd" fill="none" stroke-width="3.6" stroke-linejoin="round"/></svg></div>
 <div class="st-times"><span>12 AM</span><span>12 PM</span><span>11 PM</span></div>
</div>
<div class="st-receipt"><i><svg class="ic" aria-hidden="true"><use href="#ed-i-check"/></svg></i><span>Payment received<small>Just now</small></span><b>+$860.00</b></div>
</div>`,
    "linear.app": `<div class="art linear">
<div class="ln-space">
 <div class="crumb"><svg class="ic" aria-hidden="true"><use href="#ed-i-box"/></svg> Workspace <svg class="ic" aria-hidden="true"><use href="#ed-i-right"/></svg> <b>Orbit</b><span><svg class="ic" aria-hidden="true"><use href="#ed-i-more"/></svg></span></div>
 <div class="ln-detail">
  <div class="ln-fold"><i></i><i></i><i></i></div>
  <strong>Orbit for mobile</strong>
  <div class="ln-tabs"><b>Overview</b> Issues　 Activity</div>
  <div class="ln-row"><svg class="ic" aria-hidden="true"><use href="#ed-i-radio"/></svg> In Progress</div>
  <div class="ln-row"><svg class="ic" aria-hidden="true"><use href="#ed-i-calendar"/></svg> Sep 12</div>
  <div class="ln-row"><svg class="ic" aria-hidden="true"><use href="#ed-i-layers"/></svg> Design</div>
 </div>
</div>
<div class="ln-float">
 <div class="ln-title">Set priority <span>esc</span></div>
 <div class="ln-list">
  <div><svg class="ic" aria-hidden="true"><use href="#ed-i-more"/></svg>No priority <kbd>0</kbd></div>
  <div><i class="ln-urgent">!</i> Urgent <kbd>1</kbd></div>
  <div class="ln-on"><i class="strength"><b></b><b></b><b></b></i> High <svg class="ic" aria-hidden="true"><use href="#ed-i-check"/></svg><kbd>2</kbd></div>
  <div><i class="strength two"><b></b><b></b><b></b></i> Medium <kbd>3</kbd></div>
  <div><i class="strength one"><b></b><b></b><b></b></i> Low <kbd>4</kbd></div>
 </div>
 <div class="ln-bottom"><svg class="ic" aria-hidden="true"><use href="#ed-i-diamond"/></svg> <b>ORB-268</b><span>Apply　↵</span></div>
</div>
<div class="ln-glint"><svg class="ic" aria-hidden="true"><use href="#ed-i-cursor"/></svg></div>
</div>`,
    claude: `<div class="art claude">
<div class="cl-page">
 <div class="cl-title">Where do<br>ideas <em>begin?</em></div>
 <p>Give your thoughts room.</p>
 <div class="cl-text"><span>What if we…</span><small><svg class="ic" aria-hidden="true"><use href="#ed-i-add"/></svg><b><svg class="ic" aria-hidden="true"><use href="#ed-i-next"/></svg></b></small></div>
</div>
<img src="./art-studio.webp" alt="">
</div>`,
    figma: `<div class="art figma">
<div class="fg-canvas">
 <div class="fg-sticker"><svg viewBox="0 0 300 300"><polygon points="237.00,150.00 297.48,171.20 233.48,174.51 285.54,211.90 223.19,197.04 262.61,247.57 206.97,215.75 230.56,275.35 186.14,229.14 191.98,292.96 162.38,236.11 150.00,299.00 137.62,236.11 108.02,292.96 113.86,229.14 69.44,275.35 93.03,215.75 37.39,247.57 76.81,197.04 14.46,211.90 66.52,174.51 2.52,171.20 63.00,150.00 2.52,128.80 66.52,125.49 14.46,88.10 76.81,102.96 37.39,52.43 93.03,84.25 69.44,24.65 113.86,70.86 108.02,7.04 137.62,63.89 150.00,1.00 162.38,63.89 191.98,7.04 186.14,70.86 230.56,24.65 206.97,84.25 262.61,52.43 223.19,102.96 285.54,88.10 233.48,125.49 297.48,128.80" fill="currentColor"/></svg></div>
 <div class="fg-words">Make<br><span>it <em>pop.</em></span></div>
 <div class="fg-shape"><i></i><i></i><i></i><i></i><small>352 × 196</small></div>
 <div class="fg-hand fg-one"><svg class="ic" aria-hidden="true"><use href="#ed-i-cursor"/></svg><b>Yuki</b></div>
 <div class="fg-hand fg-two"><svg class="ic" aria-hidden="true"><use href="#ed-i-cursor"/></svg><b>Sam</b></div>
 <div class="fg-tools"><b><svg class="ic" aria-hidden="true"><use href="#ed-i-cursor"/></svg></b><svg class="ic" aria-hidden="true"><use href="#ed-i-frame"/></svg><svg class="ic" aria-hidden="true"><use href="#ed-i-diamond"/></svg><svg class="ic" aria-hidden="true"><use href="#ed-i-pen"/></svg><svg class="ic" aria-hidden="true"><use href="#ed-i-type"/></svg><span></span><svg class="ic" aria-hidden="true"><use href="#ed-i-comment"/></svg></div>
</div>
</div>`,
    apple: `<div class="art apple">
<div class="ap-copy"><div>Aero One</div><span>Every note, closer.</span><p><b>Learn more</b><b>Buy</b></p></div>
<img src="./art-sound.webp" alt="">
</div>`,
    spotify: `<div class="art spotify">
<div class="sp-hero">
 <img src="./art-album.webp" alt="">
 <div class="sp-info"><span>Public Playlist</span><div>Slow Burn</div><small>Late-night soul and hazy grooves.</small></div>
</div>
<div class="sp-player">
 <div class="sp-tools"><b><svg class="ic" aria-hidden="true"><use href="#ed-i-play"/></svg></b><svg class="ic" aria-hidden="true"><use href="#ed-i-shuffle"/></svg><svg class="ic" aria-hidden="true"><use href="#ed-i-plus"/></svg><svg class="ic" aria-hidden="true"><use href="#ed-i-more"/></svg><span>List　≡</span></div>
 <div class="sp-track"><i></i><img src="./art-album.webp" alt=""><span>Red Shift<small>Juno Vale</small></span><em>Somewhere Else</em>3:42</div>
</div>
</div>`,
    airbnb: `<div class="art airbnb">
<div class="ab-bar"><div>Where<small>Lake Como</small></div><div>When<small>Jun 12 – 15</small></div><div>Who<small>2 guests</small></div><b><svg class="ic" aria-hidden="true"><use href="#ed-i-search"/></svg></b></div>
<div class="ab-photo"><img src="./art-stay.webp" alt=""><b>Guest favorite</b><svg class="ic" aria-hidden="true"><use href="#ed-i-heart"/></svg><span><i></i><i></i><i></i><i></i><i></i></span></div>
<div class="ab-title">Cabin in Lake Como, Italy <span><svg class="ic" aria-hidden="true"><use href="#ed-i-star"/></svg> 4.97</span></div>
<div class="ab-detail">Lake views　·　<b>$228</b> night</div>
</div>`,
    ghost: `<div class="art ghost">
<div class="gh-copy"><span>Introducing Letters 2.0 <svg class="ic" aria-hidden="true"><use href="#ed-i-next"/></svg></span>
<div>A home for<br>your words.</div></div>
<div class="gh-dashboard">
 <div class="gh-side"><b><svg class="ic" aria-hidden="true"><use href="#ed-i-bars"/></svg> Dashboard</b><span><svg class="ic" aria-hidden="true"><use href="#ed-i-dir"/></svg> Posts</span><span><svg class="ic" aria-hidden="true"><use href="#ed-i-type"/></svg> Pages</span><span><svg class="ic" aria-hidden="true"><use href="#ed-i-layers"/></svg> Members</span></div>
 <div class="gh-main">
  <b>Dashboard</b>
  <div class="gh-table">
   <div>Total members<strong>12,846</strong></div><div>Paid members<strong>3,421</strong></div><div>Open rate<strong>68%</strong></div>
  </div>
  <div class="gh-graph"><svg viewBox="-4 -2 408 125" preserveAspectRatio="none"><defs><linearGradient id="ed-NUM-ink2" x2="0" y2="1"><stop offset="0%" stop-color="#f22e96" stop-opacity="0.27"/><stop offset="100%" stop-color="#f22e96" stop-opacity="0"/></linearGradient></defs><path d="M0 0v120" stroke="#fff" opacity=".12" stroke-dasharray="2 3"/><path d="M25 0v120" stroke="#fff" opacity=".12" stroke-dasharray="2 3"/><path d="M50 0v120" stroke="#fff" opacity=".12" stroke-dasharray="2 3"/><path d="M75 0v120" stroke="#fff" opacity=".12" stroke-dasharray="2 3"/><path d="M100 0v120" stroke="#fff" opacity=".12" stroke-dasharray="2 3"/><path d="M125 0v120" stroke="#fff" opacity=".12" stroke-dasharray="2 3"/><path d="M150 0v120" stroke="#fff" opacity=".12" stroke-dasharray="2 3"/><path d="M175 0v120" stroke="#fff" opacity=".12" stroke-dasharray="2 3"/><path d="M200 0v120" stroke="#fff" opacity=".12" stroke-dasharray="2 3"/><path d="M225 0v120" stroke="#fff" opacity=".12" stroke-dasharray="2 3"/><path d="M250 0v120" stroke="#fff" opacity=".12" stroke-dasharray="2 3"/><path d="M275 0v120" stroke="#fff" opacity=".12" stroke-dasharray="2 3"/><path d="M300 0v120" stroke="#fff" opacity=".12" stroke-dasharray="2 3"/><path d="M325 0v120" stroke="#fff" opacity=".12" stroke-dasharray="2 3"/><path d="M350 0v120" stroke="#fff" opacity=".12" stroke-dasharray="2 3"/><path d="M375 0v120" stroke="#fff" opacity=".12" stroke-dasharray="2 3"/><path d="M400 0v120" stroke="#fff" opacity=".12" stroke-dasharray="2 3"/><path d="M0 86 C11.11 86 11.11 78 22.22 78 C33.33 78 33.33 66 44.44 66 C55.555 66 55.555 74 66.67 74 C77.78 74 77.78 50 88.89 50 C100.0 50 100.0 69 111.11 69 C122.22 69 122.22 78 133.33 78 C144.445 78 144.445 71 155.56 71 C166.67000000000002 71 166.67000000000002 52 177.78 52 C188.89 52 188.89 57 200.0 57 C211.11 57 211.11 43 222.22 43 C233.32999999999998 43 233.32999999999998 50 244.44 50 C255.555 50 255.555 41 266.67 41 C277.78 41 277.78 24 288.89 24 C300.0 24 300.0 31 311.11 31 C322.22 31 322.22 26 333.33 26 C344.445 26 344.445 38 355.56 38 C366.66999999999996 38 366.66999999999996 33 377.78 33 C388.89 33 388.89 12 400.0 12 L400 120H0Z" fill="url(#ed-NUM-ink2)"/><path d="M0 86 C11.11 86 11.11 78 22.22 78 C33.33 78 33.33 66 44.44 66 C55.555 66 55.555 74 66.67 74 C77.78 74 77.78 50 88.89 50 C100.0 50 100.0 69 111.11 69 C122.22 69 122.22 78 133.33 78 C144.445 78 144.445 71 155.56 71 C166.67000000000002 71 166.67000000000002 52 177.78 52 C188.89 52 188.89 57 200.0 57 C211.11 57 211.11 43 222.22 43 C233.32999999999998 43 233.32999999999998 50 244.44 50 C255.555 50 255.555 41 266.67 41 C277.78 41 277.78 24 288.89 24 C300.0 24 300.0 31 311.11 31 C322.22 31 322.22 26 333.33 26 C344.445 26 344.445 38 355.56 38 C366.66999999999996 38 366.66999999999996 33 377.78 33 C388.89 33 388.89 12 400.0 12" stroke="#f22e96" fill="none" stroke-width="1.65" stroke-linejoin="round"/><circle cx="288.89" cy="24" r="4" fill="#f22e96" stroke="#fff"/></svg></div>
 </div>
</div>
</div>`,
    arc: `<div class="art arc">
<div class="arc-sign"><i style="left:4%;top:6%;transform:rotate(-18deg);font-size:4.72em;opacity:0.69">Avery</i><i style="left:21%;top:2%;transform:rotate(8deg);font-size:4.15em;opacity:0.48">Jade</i><i style="left:36%;top:9%;transform:rotate(-4deg);font-size:3.25em;opacity:0.63">Elio</i><i style="left:52%;top:4%;transform:rotate(11deg);font-size:4.12em;opacity:0.67">Luz</i><i style="left:70%;top:7%;transform:rotate(-16deg);font-size:3.94em;opacity:0.67">Miles</i><i style="left:89%;top:6%;transform:rotate(15deg);font-size:3.75em;opacity:0.68">Jo</i><i style="left:-3%;top:22%;transform:rotate(-23deg);font-size:4.60em;opacity:0.54">Penny</i><i style="left:10%;top:23%;transform:rotate(7deg);font-size:4.25em;opacity:0.64">Leo</i><i style="left:81%;top:20%;transform:rotate(-8deg);font-size:3.61em;opacity:0.59">Sara</i><i style="left:95%;top:33%;transform:rotate(14deg);font-size:4.74em;opacity:0.48">Jules</i><i style="left:2%;top:44%;transform:rotate(-10deg);font-size:4.74em;opacity:0.64">Nina</i><i style="left:86%;top:44%;transform:rotate(10deg);font-size:4.81em;opacity:0.51">Cy</i><i style="left:-2%;top:65%;transform:rotate(-10deg);font-size:3.42em;opacity:0.68">Alix</i><i style="left:13%;top:66%;transform:rotate(13deg);font-size:4.74em;opacity:0.55">Nori</i><i style="left:75%;top:71%;transform:rotate(-14deg);font-size:3.42em;opacity:0.45">Mira</i><i style="left:90%;top:64%;transform:rotate(-12deg);font-size:4.42em;opacity:0.49">Finn</i><i style="left:3%;top:82%;transform:rotate(15deg);font-size:5.01em;opacity:0.60">Miles</i><i style="left:23%;top:85%;transform:rotate(-13deg);font-size:3.62em;opacity:0.63">Remi</i><i style="left:43%;top:80%;transform:rotate(8deg);font-size:3.92em;opacity:0.73">Lola</i><i style="left:56%;top:83%;transform:rotate(-16deg);font-size:4.93em;opacity:0.58">Lou</i><i style="left:72%;top:84%;transform:rotate(13deg);font-size:4.44em;opacity:0.65">Max</i><i style="left:92%;top:85%;transform:rotate(-16deg);font-size:4.74em;opacity:0.75">Will</i></div>
<div class="arc-type"><div>Dear tomorrow,</div><small>A note to our future selves.</small><span>Read the letter <svg class="ic" aria-hidden="true"><use href="#ed-i-down"/></svg></span></div>
<div class="arc-edge"></div>
</div>`,
  };
  document.body.insertAdjacentHTML(
    "beforeend",
    `<svg aria-hidden="true" width="0" height="0" style="position:absolute;inset:0"><defs><symbol id="ed-i-grid" viewBox="0 0 24 24"><rect x='3' y='3' width='7' height='7' rx='1'/><rect x='14' y='3' width='7' height='7' rx='1'/><rect x='14' y='14' width='7' height='7' rx='1'/><rect x='3' y='14' width='7' height='7' rx='1'/></symbol><symbol id="ed-i-edit" viewBox="0 0 24 24"><rect x='3' y='3' width='10' height='18' rx='1'/><rect x='17' y='3' width='4' height='7' rx='1'/><rect x='17' y='14' width='4' height='7' rx='1'/></symbol><symbol id="ed-i-versus" viewBox="0 0 24 24"><rect x='2' y='5' width='20' height='14' rx='2'/><path d='M12 2v20'/></symbol><symbol id="ed-i-arrow" viewBox="0 0 24 24"><path d='M5 19 19 5M6 5h13v13'/></symbol><symbol id="ed-i-left" viewBox="0 0 24 24"><path d='m14 6-6 6 6 6'/></symbol><symbol id="ed-i-right" viewBox="0 0 24 24"><path d='m9 6 6 6-6 6'/></symbol><symbol id="ed-i-x" viewBox="0 0 24 24"><path d='M5 5l14 14M5 19 19 5'/></symbol><symbol id="ed-i-down" viewBox="0 0 24 24"><path d='M12 3v17M5 13l7 7 7-7'/></symbol><symbol id="ed-i-next" viewBox="0 0 24 24"><path d='M3 12h18M14 5l7 7-7 7'/></symbol><symbol id="ed-i-heart" viewBox="0 0 24 24"><path d='M12 21C10 19 1.8 14 1.8 8.1a5.6 5.6 0 0 1 10.2-3 5.6 5.6 0 0 1 10.2 3C22.2 14 14 19 12 21Z'/></symbol><symbol id="ed-i-search" viewBox="0 0 24 24"><circle cx='10.5' cy='10.5' r='7'/><path d='m16 16 5 5'/></symbol><symbol id="ed-i-play" viewBox="0 0 24 24"><path fill='currentColor' stroke='none' d='M6 3.8a1 1 0 0 1 1.5-.9l13 8.2a1.1 1.1 0 0 1 0 1.8l-13 8.2A1 1 0 0 1 6 20z'/></symbol><symbol id="ed-i-shuffle" viewBox="0 0 24 24"><path d='M3 6h2c7 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3-1 4-3m6-7c1-1 2-2 3-2h3m-3-3 3 3-3 3'/></symbol><symbol id="ed-i-plus" viewBox="0 0 24 24"><circle cx='12' cy='12' r='9'/><path d='M12 8v8M8 12h8'/></symbol><symbol id="ed-i-more" viewBox="0 0 24 24"><path stroke-width='3.3' d='M4 12h.05M12 12h.05M20 12h.05'/></symbol><symbol id="ed-i-check" viewBox="0 0 24 24"><path d='m4 13 5 5 11-12'/></symbol><symbol id="ed-i-copy" viewBox="0 0 24 24"><rect x='8' y='8' width='13' height='13' rx='2'/><path d='M16 5V4q0-1-1-1H5Q3 3 3 5v10q0 1 1 1h1'/></symbol><symbol id="ed-i-box" viewBox="0 0 24 24"><path d='m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10'/></symbol><symbol id="ed-i-layers" viewBox="0 0 24 24"><path d='m12 2 10 5-10 5L2 7zm-10 10 10 5 10-5M2 17l10 5 10-5'/></symbol><symbol id="ed-i-diamond" viewBox="0 0 24 24"><rect x='5' y='5' width='14' height='14' rx='2' transform='rotate(45 12 12)'/></symbol><symbol id="ed-i-radio" viewBox="0 0 24 24"><circle cx='12' cy='12' r='9'/><path d='M12 3v9h9' fill='currentColor'/></symbol><symbol id="ed-i-dir" viewBox="0 0 24 24"><path d='M2 19V5a1 1 0 0 1 1-1h6l3 3h9a1 1 0 0 1 1 1v11z'/></symbol><symbol id="ed-i-frame" viewBox="0 0 24 24"><path d='M7 2v20M17 2v20M2 7h20M2 17h20'/></symbol><symbol id="ed-i-type" viewBox="0 0 24 24"><path d='M4 7V4h16v3M12 4v16M8 20h8'/></symbol><symbol id="ed-i-cursor" viewBox="0 0 24 24"><path d='m3 2 18 10-8 1-3 8z' fill='currentColor'/></symbol><symbol id="ed-i-pen" viewBox="0 0 24 24"><path d='M3 3l14 4 3 9-4 4-9-3zM3 3l8 8M14 22l8-8'/><circle cx='12' cy='12' r='1.6'/></symbol><symbol id="ed-i-comment" viewBox="0 0 24 24"><path d='M4 19V9C4 1 20 1 20 11q0 8-8 8z'/></symbol><symbol id="ed-i-add" viewBox="0 0 24 24"><path d='M4 12h16M12 4v16'/></symbol><symbol id="ed-i-calendar" viewBox="0 0 24 24"><rect x='3' y='4' width='18' height='17' rx='3'/><path d='M7 2v5M17 2v5M3 10h18'/></symbol><symbol id="ed-i-bars" viewBox="0 0 24 24"><path d='M3 20v-6h3v6zm7 0V9h3v11zm7 0V4h3v16z'/></symbol><symbol id="ed-i-star" viewBox="0 0 24 24"><path d='m12 2 3 7 7 .5-5.6 4.7 1.8 7-6.2-4-6.2 4 1.8-7L2 9.5 9 9Z' fill='currentColor'/></symbol><symbol id="ed-i-expand" viewBox="0 0 24 24"><path d='M14 3h7v7M3 14v7h7M4 20l6-6m4-4 6-6'/></symbol></defs></svg>`,
  );

  // An artboard uses 100 horizontal units. Text remains live HTML and imagery is local.
  const black = "#000",
    white = "#fff",
    shadow = "box-shadow:0 1.1em 4.5em #0002;",
    line = "border:.22em solid var(--border);",
    lightLine = "border:.2em solid #8884;",
    hair = "border-bottom:.19em solid #8885;",
    center = "width:100%;text-align:center;",
    serif = "font-family:Georgia,'Times New Roman',serif;",
    mono = "font-family:var(--mono);letter-spacing:-.035em;",
    wide = "letter-spacing:.14em;",
    heavy = "font-family:Impact,'Arial Black',sans-serif;letter-spacing:-.055em;",
    outline = "background:transparent;border:.1em solid currentColor;",
    mask = "overflow:hidden;",
    glass = "backdrop-filter:blur(.7em);",
    right = "text-align:right;",
    italic = "font-style:italic;";
  const series = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  function layer(x, y, w, h, style = "", html = "") {
    return `<div style="position:absolute;left:${x}em;top:${y}em;${w ? "width:" + w + "em;" : ""}${h ? "height:" + h + "em;" : ""}${style}">${html}</div>`;
  }
  const box = (x, y, w, h, bg, r = 0, content = "", style = "") =>
    layer(x, y, w, h, `background:${bg};border-radius:${r}em;${style}`, content);
  const t = (x, y, size, txt, weight = 500, style = "") =>
    layer(x, y, null, null, style, `<span style="font-size:${size}em;font-weight:${weight}">${txt}</span>`);
  const c = (y, size, txt, weight = 500, style = "") => t(0, y, size, txt, weight, center + style);
  const turn = (a) => `transform:rotate(${a}deg);`;
  const ink = (html, color) => `<span style="color:${color}">${html}</span>`;
  const canMix = CSS.supports("color", "color-mix(in srgb,red,blue)");
  const tint = (c, p = 12) =>
    canMix
      ? `color-mix(in srgb,${c} ${p}%,var(--bg))`
      : `${c}${Math.round(2.55 * p)
          .toString(16)
          .padStart(2, "0")}`;
  function btn(
    x,
    y,
    label,
    bg = "var(--buttonBg)",
    fg = "var(--onAccent)",
    r = 1.3,
    size = 2.45,
    style = "",
  ) {
    return layer(
      x,
      y,
      null,
      null,
      `color:${fg};background:${bg};border-radius:${r}em;padding:${size * 0.75}em ${size * 1.45}em;line-height:1;${style}`,
      `<span style="font-size:${size}em;font-weight:600;letter-spacing:-.025em">${label}</span>`,
    );
  }
  const pill = (x, y, label, bg, fg, size, style) => btn(x, y, label, bg, fg, 12, size, style);
  const middle = "transform:translateX(-50%);";
  const call = (y, label, bg, fg, size) => pill(50, y, label, bg, fg, size, middle);
  const photo = (key, x = 0, y = -6, w = 100, h = 72, r = 0, style = "") => {
    const q = Number(key.slice(-1)),
      src = key.slice(0, -1);
    return layer(
      x,
      y,
      w,
      h,
      `border-radius:${r}em;overflow:hidden;container-type:size;${style}`,
      `<img class="cropArt" alt="" src="./art-${src}.webp" loading="lazy" decoding="async" style="--cx:${q % 2 ? -75 : -25}%;--cy:${q >= 2 ? -75 : -25}%">`,
    );
  };
  const shade = (bg) => box(0, -8, 100, 76, bg);
  const full = (key, overlay = "") => photo(key) + (overlay ? shade(overlay) : "");
  const shadowLeft = "linear-gradient(90deg,#000c,transparent 77%)",
    shadowBottom = "linear-gradient(transparent 36%,#000e)",
    shadowTop = "linear-gradient(#000b,transparent 62%)";
  const vector = (x, y, w, h, d, color, fill = "none", sw = 1.5) =>
    layer(
      x,
      y,
      w,
      h,
      "",
      `<svg viewBox="0 0 100 60" width="100%" height="100%" preserveAspectRatio="none"><path d="${d}" stroke="${color}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${sw}"/></svg>`,
    );
  const graph = (x, y, w, h, a, area = "none") =>
    vector(
      x,
      y,
      w,
      h,
      "M0 52L5 49 8 52 14 36 18 40 23 23 27 27 34 13 39 26 42 24 53 35 60 33 64 22 73 27 78 17 81 19 86 11 89 16 99 4",
      a,
      area,
      1.8,
    );
  const dots = (x, y, color = "currentColor") =>
    series(3, (i) => box(x + i * 2.7, y, 1.55, 1.55, color, 3, "", `opacity:${0.35 + i * 0.13}`));
  const row = (x, y, w, label, tail, fg = "inherit", size = 2.65) =>
    layer(
      x,
      y,
      w,
      6.8,
      hair + `color:${fg}`,
      t(0, 1.8, size, label, 540) + t(0, 2, size * 0.85, tail, 450, center + right),
    );
  const repeatRows = (x, y, w, labels, fg, size) =>
    labels.map(([l, v], i) => row(x, y + i * 6.8, w, l, v, fg, size)).join("");
  const grid = (c, unit = 6) =>
    `linear-gradient(${c} 1px, transparent 1px) center / ${unit}em ${unit}em,linear-gradient(90deg,${c} 1px, transparent 1px) center / ${unit}em ${unit}em`;
  const wave = (x, y, w, h, color, n = 44) =>
    series(n, (i) => {
      const a = h * (0.1 + 0.84 * Math.sin(i * 0.344) ** 2 * Math.sin(1.7 + i * 0.47) ** 2);
      return box(x + (i * w) / n, y + (h - a) / 2, (w / n) * 0.55, a, color, 2);
    });
  const cursor = (x, y, label, color, fg = white) =>
    layer(
      x,
      y,
      20,
      8,
      turn(-6),
      vector(0, 0, 4, 5.6, "M4 2L91 32L46 36L27 57Z", white, color, 5) +
        btn(3.1, 5, label, color, fg, 0.6, 2.5),
    );
  function render(b) {
    const { bg, surface: p, text: f, muted: m, accent: a, border: l } = b.palette;
    const { buttonBg: u, onAccent: v } = b;
    const { components, colors: palette } = window.ATLAS_SPECS[b.id];
    const colors = Object.values(palette);
    const featured = components[components.length - 1];
    const action = featured[0] === "page-button" ? featured[1] : null;
    const alt = (index = 0) =>
      colors.filter(
        (s) =>
          s !== a &&
          Math.max(...[1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16))) -
            Math.min(...[1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16))) >
            65,
      )[index] || a;
    const paper = (x, y, w, h, body, r = 2, bgColor = p, s = "") =>
      box(x, y, w, h, bgColor, r, body, shadow + lightLine + s);
    const terminal = (x, y, w, h, title, lines, style = "", base = bg, fg = f, highlight = a) =>
      box(
        x,
        y,
        w,
        h,
        base,
        2,
        dots(3, 2.8) +
          c(2.3, 2, title, 500, mono) +
          box(0, 7, w, 0.23, "#8884") +
          lines
            .map((str, i) =>
              t(
                3.5,
                10 + i * 4.7,
                2.6,
                ink(String(i + 1).padStart(2, "0") + "   ", "#888b") +
                  (i % 3 === 1 ? ink(str, highlight) : str),
                500,
                mono,
              ),
            )
            .join(""),
        lightLine + shadow + mask + "color:" + fg + ";" + style,
      );
    const badge = (x, y, label) => pill(x, y, label, tint(a, 20), f, 2.13);
    const bright = "color:white;",
      dark = "color:black;";
    const wall = (content, color = bg, text = f) =>
      shade(color) + layer(0, 0, 100, 60, `color:${text};`, content);
    switch (b.id) {
      // Transport. Different camera angles, live controls, specifications and editorial type.
      case "tesla":
        return wall(
          full("motors0", "linear-gradient(#0005,transparent 47%,#0002)") +
            c(5, 7.8, "Model Sola", 580) +
            c(14, 2.9, "Electric touring · 342 mi", 500) +
            btn(23, 48, "Order now", a, white, 0.65, 2.6) +
            btn(51, 48, "Test drive", white, black, 0.65, 2.6),
          bg,
          white,
        );
      case "bmw":
        return wall(
          full("motors1", shadowLeft) +
            t(6, 9, 2.35, "THE NEW", 600, wide) +
            t(5, 14, 18.5, "e5", 250) +
            t(6, 35, 3.25, "THE ELECTRIC TOURER", 350) +
            btn(6, 42, "Discover more", a, white, 0.45) +
            box(6, 54, 88, 0.35, "#fff5", 0, box(0, 0, 26, 0.35, white)),
          bg,
          white,
        );
      case "bmw-m":
        return wall(
          photo("motors2", 40, 4, 58, 52) +
            t(5, 10, 2.2, "PERFORMANCE", 540, wide) +
            t(5, 17, 6.1, "TRACK<br>EDITION.", 300) +
            btn(5, 35, "Explore   ↗", white, black, 0.5) +
            t(5, 50, 2.3, "01     /     04", 400, mono),
          p,
          f,
        );
      case "bugatti":
        return (
          full("motors3") +
          c(5, 2, "A T E L I E R     /     0 1", 500, wide) +
          c(10, 6.4, "La Nuit", 400, serif + italic) +
          call(48, "DISCOVER THE SERIES", "#0006", white, 1.87).replace(
            "padding:",
            "border:1px solid #fff9;padding:",
          )
        );
      case "ferrari":
        return (
          full("motors20", shadowBottom) +
          t(6, 6, 2.2, "THE ROAD SERIES", 650, wide + "text-shadow:0 .1em .4em black;") +
          box(6, 39, 1, 12, a) +
          t(10, 38, 6.6, "Oltre il tempo", 500, serif + italic) +
          t(10, 48, 2.2, "DISCOVER    ⟶", 600, wide)
        );
      case "lamborghini":
        return (
          full("motors21", shadowLeft) +
          t(6, 11, 3, "V12    /    01", 600, wide) +
          t(5, 17, 10.1, "UNLEASH<br>NIGHT", 900, italic + heavy) +
          vector(6, 41, 10, 10, "M50 1L97 15V45L50 59L3 45V15Z M43 21L60 30L43 39", a, "none", 2.2) +
          t(19, 45, 2.1, "CONFIGURE", 600, wide)
        );
      case "renault":
        return wall(
          full("motors22", shadowBottom) +
            t(5, 36, 6.8, "CITY E-TECH", 850) +
            t(5, 44, 3.1, "100% électrique", 450) +
            btn(73, 44, "découvrir", a, black, 0.1),
          bg,
          white,
        );
      case "uber":
        return wall(
          photo("motors23", 55, 5, 40, 50, 1.2) +
            t(5, 7, 7, "Ride your<br>way", 720) +
            box(5, 25, 44, 7, white, 0.8, t(3, 2, 2.65, "●    Pick-up location", 500, dark)) +
            box(5, 34, 44, 7, white, 0.8, t(3, 2, 2.65, "▪    Destination", 500, dark)) +
            btn(5, 45, "See prices", white, black, 1.3),
          black,
          white,
        );
      case "spacex":
        return (
          full("kit1", shadowLeft) +
          t(5, 29, 2.7, "UPCOMING LAUNCH", 500) +
          t(5, 34, 6.7, "FLIGHT  09", 700) +
          btn(5, 44, "WATCH", white, black, 0, 2.25)
        );
      case "dji":
        return wall(
          full("kit0", "linear-gradient(145deg,#000a,transparent 55%)") +
            t(6, 7, 6.65, "Aero 4 Pro", 600) +
            t(6, 15, 2.8, "Above the ridgeline", 470) +
            t(6, 21, 2.5, "Learn more  ›      Buy  ›"),
          bg,
          white,
        );
      case "hp":
        return (
          shade(`linear-gradient(115deg,white 50%,${a} 50% 70%,white 70%)`) +
          photo("kit2", 44, 9, 56, 42, 0, "clip-path:polygon(24% 0,100% 0,92% 100%,0% 100%);") +
          t(5, 13, 2.55, "NOTEBOOKS  /  14″", 600) +
          t(5, 20, 6.2, "Light on<br>the move.", 700) +
          btn(5, 38, "Shop laptops", f, bg, 0)
        );
      case "nvidia":
        return wall(
          full("kit3", shadowLeft) +
            t(5, 8, 2.7, "Accelerated computing", 600) +
            t(5, 16, 7.8, "Inside<br>the core.", 740) +
            btn(5, 39, "Explore the chip", a, black, 0),
          black,
          white,
        );
      case "meta":
        return (
          full("merch3", "linear-gradient(transparent 36%,#000b)") +
          c(34, 5.7, "See it. Save it.", 620, bright) +
          pill(28, 44, "Shop now", a, white) +
          pill(51, 44, "Learn more", white, f)
        );
      case "oura":
        return (
          full("merch2", "linear-gradient(90deg,#fff8,transparent 65%)") +
          t(5, 8, 2.15, "A  /  04", 500, wide) +
          t(5, 16, 7.65, "In your<br>rhythm.", 400, serif) +
          pill(5, 42, "Explore gold", f, white)
        );
      case "ysl":
        return wall(
          full("merch1", shadowBottom) +
            t(5, 6, 2.1, "COLLECTION                          +", 500, wide) +
            c(42, 4.2, "LE SOIR", 500, wide) +
            c(50, 2.05, "VIEW THE COLLECTION", 600, "text-decoration:underline;text-underline-offset:.4em;"),
          black,
          white,
        );
      case "nike":
        return (
          full("merch0", shadowLeft) +
          t(5, 9, 11.5, "GO<br>LIGHT.", 950, heavy + italic + bright) +
          pill(5, 43, "Shop running", white, f)
        );
      case "dell-1996":
        return (
          box(
            0,
            3,
            100,
            7,
            black,
            0,
            t(4, 2.1, 2.6, "PRODUCTS      |      SALES      |      SUPPORT", 700, bright + mono),
          ) +
          photo("objects1", 46, 13, 54, 36) +
          t(5, 15, 6.4, "The new<br>desktop.", 700, serif) +
          t(5, 31, 3.05, "Desktop   166 MHz<br>16 MB   /   1.6 GB", 400, serif) +
          t(5, 41, 4.1, "From $1,499", 700, serif + "color:" + a) +
          box(4, 48, 92, 0.4, black) +
          t(
            5,
            50,
            2.7,
            "Order Online     |     Features     |     Help",
            600,
            serif + "text-decoration:underline",
          )
        );
      case "nintendo-2001":
        return box(
          2,
          4,
          96,
          52,
          white,
          2,
          photo("land1", 30, 8, 65, 43, 1) +
            box(
              1,
              1,
              94,
              6,
              a,
              1,
              t(3, 1.6, 2.85, "PLAY!        GAMES        NEWS        CLUB    »", 800, bright + italic),
            ) +
            t(3, 11, 3.8, "Island<br>Quest!", 900, italic) +
            repeatRows(
              3,
              23,
              24,
              [
                ["»  Guide", ""],
                ["»  Secrets", ""],
                ["»  Gallery", ""],
                ["»  Start", ""],
              ],
              f,
              2.7,
            ),
          shadow,
        );

      // Publications, commerce and media
      case "dribbble":
        return (
          t(5, 6, 5.8, "Courtside.", 800) +
          t(72, 8, 2.6, "Stories     Work", 550) +
          photo("showcase0", 5, 15, 55, 35, 1.7) +
          t(5, 52, 2.6, "Form studies   /   Studio O", 650) +
          t(64, 16, 2, "FEATURED", 620, wide) +
          t(64, 21, 4.5, "A very<br>graphic<br>year.", 750) +
          pill(64, 40, "Read story", a, white, 2.3)
        );
      case "aljazeera":
        return (
          box(
            0,
            4,
            100,
            6,
            black,
            0,
            t(4, 1.7, 2.4, ink("LIVE    ", a) + "News    •    World    •    Business", 700, bright),
          ) +
          photo("editorial0", 3, 13, 57, 43) +
          t(63, 13, 2.3, "FIELD NOTES", 750, wide) +
          box(63, 18, 12, 0.8, a) +
          t(63, 21, 5.24, "Inside the<br>market<br>at dawn", 700, serif) +
          t(63, 43, 2.72, "A day among the<br>city’s traders.", 450, serif)
        );
      case "wired":
        return (
          box(4, 6, 92, 0.55, black) +
          t(4, 8, 2, "S C I E N C E    /    14", 700, mono) +
          t(81, 8, 2, "ISSUE 07", 600, mono) +
          box(4, 12, 92, 0.2, black) +
          photo("editorial2", 44, 14, 52, 40) +
          t(5, 18, 6.35, "A New<br>Kind of<br>Silicon", 780, serif) +
          t(5, 47, 2.1, "BY  ADA  LEE", 600, mono)
        );
      case "theverge":
        return wall(
          photo("material2", 14, 6, 52, 49, 0, "filter:hue-rotate(-60deg)") +
            t(1.1, 7, 9.9, "Future", 920, "writing-mode:vertical-rl;transform:rotate(180deg);") +
            btn(62, 12, "DESIGN", a, black, 0.5, 2.3, turn(-5)) +
            t(69, 23, 4.5, "The web<br>has a<br>new<br>shape", 860) +
            t(69, 48, 2.1, "FEATURE   ↗", 660, mono),
          white,
          black,
        );
      case "mckinsey":
        return wall(
          photo("editorial1", 52, -6, 48, 72) +
            t(6, 8, 2.15, "RESEARCH   /   01", 500, wide) +
            t(6, 16, 6.5, "The next<br>era of<br>growth", 400, serif) +
            t(6, 46, 2.6, "Read the report    ⟶", 600),
          black,
          white,
        );
      case "deloitte":
        return wall(
          full("editorial1", shadowLeft) +
            t(6, 9, 2.6, "Insights     /     Strategy", 520) +
            t(6, 19, 7.4, "Beyond<br>the skyline.", 740) +
            pill(6, 44, "Explore insights   ↗", white, f),
          black,
          white,
        );
      case "ibm":
        return (
          t(5, 6, 2.3, "Technology     /     Research", 400) +
          box(5, 12, 90, 0.18, l) +
          t(5, 15, 5.9, "What comes<br>after silicon?", 320) +
          photo("objects2", 49, 13, 48, 40) +
          btn(5, 44, "Read the report        →", a, white, 0, 2.35)
        );
      case "palantir":
        return (
          full("editorial3", "linear-gradient(#0007,transparent 75%)") +
          t(5, 7, 2.25, "01     /     OPERATIONS", 550, mono + bright) +
          t(5, 14, 6.5, "Navigate<br>the unknown", 440, bright) +
          box(5, 49, 90, 0.18, white) +
          t(5, 51, 2.2, "SEE THE PLATFORM   ↘", 600, bright + mono)
        );
      case "pinterest":
        return (
          series(5, (i) =>
            photo(
              ["showcase1", "material0", "desk2", "editorial3", "showcase0"][i],
              -4 + 22 * i,
              [12, 25, 35, 25, 12][i],
              20,
              40,
              3,
            ),
          ) +
          c(6, 5.7, "Collect ideas for", 700) +
          c(13, 5.7, "your next space", 700, "color:" + a) +
          call(22, "Explore", a, white, 2.3)
        );
      case "midjourney":
        return (
          c(5, 5.8, "Dreams Magazine", 480, serif) +
          c(13, 2.3, "Selected images   ·   Volume 12", 440) +
          [1, 2, 3]
            .map((i) =>
              photo(
                "culture" + i,
                3 + 28 * (i - 1),
                i === 2 ? 20 : 26,
                37,
                47,
                0.7,
                turn((i - 2) * 13) + shadow,
              ),
            )
            .join("") +
          t(35, 22, 4.9, "Medusa", 420, serif + dark)
        );
      case "runwayml":
        return (
          full("culture1", shadowBottom) +
          t(5, 6, 2.7, "Studios        Films        Research", 480) +
          t(5, 39, 6.6, "The Crossing", 420) +
          t(5, 48, 2.7, "Short film   /   02:34", 450) +
          pill(76, 44, "Play   ▷", white, black, 2.65)
        );
      case "playstation":
        return wall(
          photo("culture3", 29, -6, 71, 69) +
            shade("linear-gradient(90deg,#000 23%,transparent 69%)") +
            t(5, 13, 6.1, "Into the<br>Cloudlands", 350) +
            t(5, 30, 2.95, "Follow the last light.", 400) +
            pill(5, 39, "Play now", a, white) +
            box(0, 57, 100, 8, a, 0, "", turn(-4)),
          black,
          white,
        );
      case "suno":
        return wall(
          photo("culture0", -5, -6, 110, 72, 0, "filter:blur(3em);opacity:.68") +
            photo("culture0", 7, 9, 37, 42, 2.3, turn(-7) + shadow) +
            t(49, 12, 2.3, "NEW TRACK", 650, wide) +
            t(49, 17, 6.65, "Afterglow", 740) +
            wave(49, 26, 46, 13, white) +
            pill(49, 42, "▶    Listen", white, black, 2.8) +
            t(79, 44, 2.75, "3:28", 450, mono),
        );
      case "elevenlabs":
        return (
          t(5, 6, 5.4, "Find your voice", 550) +
          pill(75, 6, "Try free", f, bg, 2.3) +
          box(
            4,
            16,
            92,
            40,
            white,
            3,
            photo("material3", 6, 6, 27, 27, 20) +
              t(38, 6, 3.5, "Sol   /   Narrator", 560) +
              wave(38, 13, 49, 11, f, 55) +
              t(38, 28, 2.7, "▶       0:12    /    0:48", 480),
            lightLine,
          )
        );
      case "shopify":
        return wall(
          photo("desk2", 37, -5, 64, 70) +
            shade("linear-gradient(90deg,#000 13%,transparent 85%)") +
            t(5, 9, 8, "Open for<br>business.", 360) +
            pill(5, 32, "Start selling", white, black) +
            paper(
              51,
              43,
              43,
              11,
              t(3, 2, 2.75, "Pleated lamp", 650) + t(3, 6, 2.25, "Amber    /    $79") + t(34, 3, 4, "＋"),
              1.3,
              white,
              dark,
            ),
        );
      case "squareup":
        return (
          photo("desk1", 0, -6, 100, 72) +
          paper(
            5,
            32,
            42,
            22,
            t(3, 3, 2.25, "IN-PERSON SALE", 640, wide) +
              t(3, 8, 6.4, "$42.50", 620) +
              t(3, 16, 2.5, "✓  Payment complete"),
            1.4,
            white,
          )
        );
      case "starbucks":
        return wall(
          photo("desk0", 0, -5, 48, 70) +
            layer(
              48,
              9,
              52,
              45,
              "",
              c(0, 2.4, "ON ICE", 650, wide) +
                c(8, 7.2, "Meet your<br>matcha.", 750) +
                pill(26, 30, "Order now", a, white, 2.5, middle + outline),
            ),
          a,
          white,
        );
      case "mydealz":
        return paper(
          4,
          5,
          92,
          50,
          photo("desk3", 2.5, 3, 39, 44, 1.3) +
            badge(45, 4, "−   482°    +") +
            t(45, 14, 4.4, "Portable speaker", 740) +
            t(45, 21, 4.5, "€ 49.99", 720) +
            t(45, 29, 2.7, "Free delivery  ·  Today") +
            btn(45, 37, "View deal       ↗", u, v, 1.3, 2.9),
          2.5,
          white,
        );
      case "vodafone":
        return wall(
          photo("people0", 44, -4, 56, 68, 0, "clip-path:ellipse(77% 70% at 77% 55%)") +
            t(5, 9, 2.65, "SIM ONLY", 600, wide) +
            t(5, 16, 8.6, "50 GB", 720) +
            t(5, 26, 4.6, "£15 a month", 400) +
            pill(5, 39, "Choose plan", white, f, 2.65),
          a,
          white,
        );
      case "1win":
        return (
          t(6, 6, 2.8, ink("●   LIVE   /   FOOTBALL", a), 680, mono) +
          box(
            6,
            14,
            88,
            40,
            p,
            3,
            c(4, 2.7, "Second half     72:36", 500) +
              c(11, 10, "2   :   1", 810, italic) +
              t(6, 14, 3.8, "North", 670) +
              t(71, 14, 3.8, "East", 670) +
              c(25, 2.5, "Possession", 480) +
              box(6, 32, 76, 2, l, 3, box(0, 0, 46, 2, a, 3)),
            lightLine,
          )
        );
      // Finance
      case "wise":
        return wall(
          c(5, 8.6, "SEND MORE.<br>SPEND LESS.", 800, heavy + "color:" + (action?.backgroundColor || f)) +
            paper(
              17,
              26,
              66,
              41,
              t(4, 3, 2.25, "You send", 520) +
                t(4, 7, 4.8, "1,000", 540) +
                t(47, 8, 3.4, "USD ⌄", 680) +
                box(4, 15, 58, 0.2, l) +
                t(4, 18, 2.25, "They receive") +
                t(4, 22, 4.8, "931.28", 550) +
                t(47, 23, 3.4, "EUR ⌄", 680),
              4,
              white,
            ),
          a,
        );
      case "mercury":
        return wall(
          shade(
            `radial-gradient(ellipse 58% 55% at 50% 48%,${a}70,transparent), radial-gradient(ellipse 74% 60% at 50% 95%,${f} 73%,transparent)`,
          ) +
            c(9, 8.7, "Money in<br>motion.", 430) +
            paper(
              23,
              34,
              54,
              20,
              t(4, 3, 2.4, "Operating balance") + t(4, 8, 5.2, "$82,164", 460) + graph(32, 7, 18, 9, a),
              2,
              "#ffffff17",
              glass,
            ),
          f,
          white,
        );
      case "binance":
        return (
          t(6, 6, 2.4, "MARKETS    /    SPOT", 630, wide) +
          t(6, 13, 7.2, "64,890.50", 680) +
          t(6, 23, 3, ink("+4.28%   24h", a)) +
          shade(grid("#8882", 11)) +
          graph(5, 30, 90, 23, a) +
          btn(74, 9, "Trade", u, v, 1.1, 2.8)
        );
      case "coinbase":
        return (
          t(6, 8, 2.8, "Your balance", 600) +
          t(6, 14, 6.8, "$28,409.12", 620) +
          t(6, 24, 2.8, ink("↗  $420.18    today", a)) +
          graph(5, 32, 49, 19, a) +
          box(
            61,
            -6,
            39,
            72,
            a,
            0,
            layer(
              5,
              12,
              43,
              58,
              "border:1em solid black;border-radius:5em;background:white;",
              t(4, 6, 4.4, "Trade", 660) +
                repeatRows(4, 15, 25, [
                  ["Buy", "＋"],
                  ["Sell", "−"],
                  ["Convert", "⇄"],
                ]) +
                pill(4, 40, "Continue", a, white),
            ),
          )
        );
      case "kraken":
        return (
          t(5, 6, 6.2, "Buy your first coin.", 560) +
          box(0, 30, 100, 36, "linear-gradient(135deg," + a + "," + f + ")") +
          paper(
            18,
            17,
            64,
            36,
            t(4, 4, 2.7, "One-time purchase") +
              t(4, 11, 6.3, "$250", 570) +
              badge(41, 11, "USD  ⌄") +
              box(4, 23, 56, 9, a, 8, c(2.9, 2.8, "Review order", 620, bright)),
            3,
            white,
          )
        );
      case "revolut":
        return (
          full("objects3", shadowTop) +
          c(5, 7.4, "The metal edit.", 840, "text-shadow:0 .12em .4em #000b;") +
          call(46, "Get your card", white, black)
        );
      case "mastercard":
        return (
          photo("objects3", 50, -5, 50, 70, 0, "clip-path:ellipse(78% 74% at 78% 55%)") +
          t(5, 8, 2.2, "BENEFITS", 570, wide) +
          t(5, 15, 6.8, "A seat at<br>the table", 440) +
          pill(5, 41, "Explore offers    ↗", f, bg)
        );
      case "paypal":
        return (
          c(5, 6.7, "Send to Maya", 720) +
          paper(
            19,
            15,
            62,
            40,
            photo("people1", 24, 3, 14, 14, 9) +
              c(19, 6.6, "$ 128.00", 550) +
              box(5, 29, 52, 8, black, 7, c(2.6, 2.65, "Send payment", 630, bright)),
            4,
            white,
          )
        );
      case "chase":
        return (
          box(0, -6, 100, 37, a, 0, t(6, 12, 4.2, "Good morning, Alex", 500, bright)) +
          paper(
            5,
            17,
            90,
            38,
            t(4, 4, 3.3, "Everyday checking     •• 6042", 560) +
              t(4, 11, 6.3, "$5,316.00", 450) +
              t(4, 19, 2.5, "Available balance") +
              btn(4, 25, "Transfer money", u, v, 0.8) +
              t(37, 27, 2.6, "View activity    ›", 620, "color:" + a),
            1.8,
            white,
          )
        );
      case "ramp":
        return (
          t(6, 8, 7.7, "Spend with<br>confidence.", 500) +
          btn(6, 31, "Start for free   ↗", a, f, 1) +
          box(
            62,
            9,
            31,
            44,
            f,
            2.6,
            t(4, 5, 2.9, "BUSINESS", 610, wide + bright) +
              box(4, 22, 7, 5, l, 0.8) +
              t(4, 35, 3.1, "••••  0491", 490, mono + bright),
            turn(12) + shadow,
          ) +
          paper(
            32,
            39,
            51,
            12,
            t(3, 2.5, 2.9, "Travel      + $1,200", 610) + t(3, 6.6, 2.3, "Limit increase approved"),
            1.5,
            bg,
          )
        );
      case "nerdwallet":
        return (
          box(0, -5, 52, 71, tint(a, 9)) +
          t(5, 10, 2.6, "MORTGAGES", 680, wide) +
          t(5, 18, 6.6, "Can I<br>afford it?", 700, serif) +
          btn(5, 42, "Calculate", a, white, 0.6) +
          paper(
            48,
            7,
            47,
            46,
            t(4, 5, 2.85, "Monthly payment") +
              t(4, 11, 6.1, "$2,180", 730) +
              box(4, 23, 39, 2, l, 2, box(0, 0, 25, 2, a, 2, box(23, -1, 4, 4, a, 4))) +
              t(4, 30, 2.9, "Down payment") +
              t(4, 35, 4, "20%", 620),
            1.4,
            white,
          )
        );

      // Editorial workspaces, assistants and collaborative tools
      case "clay":
        return (
          photo("objects0", 0, -9, 100, 53) +
          box(
            0,
            39,
            100,
            29,
            bg,
            0,
            t(5, 3, 5.4, "Grow your<br>pipeline", 550) + btn(63, 6, "Build a flow  ↗", f, bg, 1),
          )
        );
      case "mistral.ai":
        return (
          shade(grid("#8882", 9)) +
          c(7, 6.75, "Open models.<br>Your frontier.", 570) +
          photo("land0", 0, 29, 100, 40) +
          btn(50, 24, "Try the model  ↗", f, bg, 0, 2.35, middle)
        );
      case "sentry":
        return wall(
          photo("showcase3", 42, -4, 64, 69, 0, "mix-blend-mode:multiply;") +
            t(5, 9, 11.4, "OH,<br>BUGS!", 920, heavy + turn(-4)) +
            btn(5, 36, "FIX ISSUE    ↗", black, white, 6, 2.7) +
            t(6, 48, 2.35, "ERR   /   0428", 600, mono),
          white,
          black,
        );
      case "notion":
        return (
          c(5, 6.65, "A home for your<br>team’s ideas.", 780) +
          call(21, "Get started   →", f, bg, 2.3) +
          photo("land2", 6, 30, 88, 40, 2.1) +
          paper(
            11,
            33,
            78,
            35,
            box(
              0,
              0,
              20,
              35,
              p,
              0,
              t(2, 4, 2.6, "Workspace", 620) + t(2, 10, 2.1, "⌕  Search<br><br>⌂  Home<br><br>▤  Docs", 450),
            ) +
              t(25, 5, 5, "Project brief", 700) +
              t(25, 13, 2.75, "□    Map the user flow<br><br>☑    Review research", 450),
            1.4,
            white,
            mask,
          )
        );
      case "basecamp":
        return (
          shade("linear-gradient(white," + tint(a, 35) + ")") +
          c(5, 5.85, "One project at a time.", 800) +
          paper(
            3,
            19,
            43,
            44,
            t(4, 4, 3.2, "Message board", 700) +
              repeatRows(4, 11, 34, [
                ["Welcome", "4"],
                ["Daily check-in", "8"],
                ["Notes", "1"],
              ]),
            2,
            white,
            turn(-6),
          ) +
          paper(
            43,
            15,
            51,
            49,
            t(4, 4, 4.3, "To-dos", 740) +
              repeatRows(4, 12, 42, [
                ["☑    Plan the sprint", ""],
                ["☑    Scope the work", ""],
                ["□    Final approval", ""],
              ]) +
              pill(4, 35, "Add a to-do", a, white, 2.2),
            2,
            white,
            turn(4),
          )
        );
      case "airtable":
        return (
          t(5, 6, 5.7, "Launch calendar", 610) +
          pill(76, 6, "+  New", f, bg, 2.4) +
          paper(
            5,
            17,
            90,
            38,
            box(0, 0, 90, 7, p, 0, t(3, 2, 2.6, "▦   Grid view         Filter       Sort       Group", 520)) +
              ["Planning", "Content", "Design"]
                .map(
                  (v, i) =>
                    t(3, 12 + i * 8, 2.9, v) +
                    box(
                      22,
                      11 + i * 8,
                      65,
                      6,
                      tint(alt(i), 12),
                      1,
                      box(i * 16, 0, 29, 6, tint(alt(i), 63), 1),
                    ),
                )
                .join("") +
              box(58, 7, 0.3, 31, f),
            2,
            white,
            mask,
          )
        );
      case "cal":
        return (
          t(6, 8, 2.65, "30 MINUTES", 630, wide) +
          t(6, 16, 6.6, "Find a<br>time to<br>meet.", 700) +
          t(6, 46, 2.7, "GMT +08:00    ⌄") +
          paper(
            41,
            7,
            54,
            46,
            t(4, 4, 3.3, "September     ‹      ›", 650) +
              series(28, (i) =>
                box(
                  3 + (i % 7) * 7,
                  11 + Math.floor(i / 7) * 8,
                  6,
                  6,
                  i === 11 ? f : i % 7 > 4 ? bg : p,
                  1,
                  c(1.45, 2.75, i + 1, 540, i === 11 ? bright : ""),
                ),
              ),
            2.5,
            white,
          )
        );
      case "todoist":
        return (
          t(8, 6, 6.8, "Today", 710) +
          t(8, 15, 2.65, "3 tasks   ·   Studio", 470) +
          repeatRows(
            8,
            21,
            83,
            [
              ["○    Review the wireframes", "09:30"],
              ["○    Send Jun the final copy", "13:00"],
              ["○    Book the studio", "Fri"],
            ],
            f,
            3.1,
          ) +
          t(8, 45, 3.2, ink("＋   Add task", a), 620) +
          btn(75, 6, "+  Add", a, white, 1.55, 2.6)
        );
      case "slack":
        return (
          shade("linear-gradient(white 25%," + tint(a, 27) + ")") +
          c(5, 5.9, "Meet in a channel.", 735) +
          box(
            6,
            17,
            88,
            52,
            a,
            2.4,
            t(3, 3, 3.2, "Studio   ⌄", 700, bright) +
              t(3, 12, 2.58, "Threads<br><br>Channels<br><br>#  launch<br><br>#  team", 500, bright) +
              box(
                23,
                7,
                64,
                47,
                white,
                1.4,
                t(4, 3, 3.5, "#  launch", 700) +
                  photo("people1", 4, 11, 8, 8, 1) +
                  t(14, 11, 2.8, "Maya    9:41", 670) +
                  t(14, 16, 2.6, "Ready for a quick review?") +
                  box(4, 23, 55, 12, bg, 1.4, t(3, 3, 2.65, "Message #launch", 420), lightLine),
              ),
            shadow,
          )
        );
      case "threads":
        return (
          t(6, 5, 3.2, "For you      ⌄", 680) +
          paper(
            5,
            12,
            90,
            48,
            photo("people0", 4, 4, 8, 8, 5) +
              t(15, 4, 2.88, "elio.studio    2h", 700) +
              t(15, 9, 2.9, "Found a quiet corner in the city.", 460) +
              photo("material0", 15, 15, 69, 20, 2.2) +
              t(15, 37, 3.6, "♡   129       ◯   15      ⇄      ↗", 430),
            3,
            white,
          )
        );
      case "intercom":
        return (
          photo("editorial3", -5, 11, 27, 24, 1) +
          photo("editorial0", 79, 6, 25, 22, 1) +
          photo("material0", 82, 30, 27, 25, 1) +
          photo("people1", -8, 37, 28, 18, 1) +
          c(11, 5.8, "Support that<br>feels human.", 385) +
          paper(
            26,
            30,
            49,
            22,
            t(3, 3, 2.85, "How can I help?") + pill(3, 11, "Track my order", f, white, 2.25),
            2.2,
            white,
          )
        );
      case "jobright":
        return (
          shade("linear-gradient(120deg,white," + tint(a, 18) + ")") +
          t(6, 8, 5.8, "Your next role", 720) +
          paper(
            62,
            8,
            34,
            47,
            c(5, 3.4, "Resume", 670) + series(6, (i) => box(4, 14 + i * 4, 26 - (i % 3) * 5, 1.55, l, 1)),
            1.6,
            bg,
            turn(7),
          ) +
          paper(
            6,
            19,
            57,
            34,
            t(4, 4, 3.8, "Product Designer", 680) +
              t(4, 11, 2.7, "Remote   ·   Full time") +
              pill(4, 19, "92% match", a, f) +
              pill(31, 19, "Apply  ↗", f, white),
            2,
            white,
          )
        );
      case "monday":
        return (
          t(5, 10, 6.8, "A better<br>workday.", 520) +
          btn(5, 31, "Get started   →", a, white, 7) +
          photo("people2", 48, 6, 44, 42, 3) +
          paper(
            40,
            36,
            53,
            18,
            t(3, 3, 2.75, "Website refresh", 620) + box(3, 9, 45, 5, l, 1, box(0, 0, 31, 5, a, 1)),
            1.7,
            white,
          )
        );
      case "miro":
        return (
          shade("radial-gradient(#8886 .17em, transparent .22em) center / 3em 3em") +
          box(
            7,
            10,
            32,
            31,
            tint(alt(0), 47),
            0.3,
            t(3, 4, 4.8, "How<br>might<br>we…", 670),
            shadow + turn(-7),
          ) +
          vector(39, 21, 22, 14, "M2 16Q46 69 95 9L72 11M95 9L92 33", f, "none", 4) +
          box(62, 12, 28, 27, tint(alt(1), 52), 0.3, t(3, 6, 4.2, "Test<br>an idea", 610), turn(6) + shadow) +
          cursor(32, 29, "Sam", f) +
          paper(28, 46, 45, 9, c(2, 4.1, "↖   T   ◇   ⌁   ＋"), 2, white)
        );
      case "sketch":
        return (
          shade("linear-gradient(130deg," + tint(alt(), 22) + ",white," + tint(alt(1), 25) + ")") +
          t(5, 6, 6.5, "Made for design.", 450, serif) +
          paper(
            5,
            17,
            90,
            50,
            dots(3, 3) +
              c(2.1, 2.4, "Poster   /   Artboard", 550) +
              photo("showcase0", 21, 7, 48, 42) +
              t(2, 10, 2.35, "Layers<br><br>▤   Type<br><br>◉   Shape") +
              t(72, 10, 2.38, "Position<br><br>X   120<br><br>Y    24<br><br>Fill  ⌄"),
            2,
            white,
          )
        );
      case "webflow":
        return (
          t(5, 5, 6.45, "Build without limits", 670) +
          box(
            4,
            16,
            92,
            51,
            f,
            1.5,
            dots(3, 3, white) +
              t(4, 11, 2.2, "＋<br><br>▤<br><br>▧", 600, bright) +
              photo("material0", 10, 7, 59, 42) +
              t(14, 15, 6, "Forma", 650, bright) +
              t(72, 11, 2.5, "Style<br><br>Layout<br><br>Display  ⌄<br><br>Spacing", 500, bright) +
              box(13, 14, 20, 9, "transparent", 0, "", "border:.32em solid white;"),
          )
        );
      case "loom":
        return (
          c(5, 5.8, "Show, don’t tell.", 735) +
          photo("people1", 10, 15, 80, 44, 2.5) +
          box(44, 27, 12, 12, u, 9, c(3.3, 4.6, "▶", 550, bright)) +
          box(
            14,
            49,
            72,
            6,
            "#000c",
            1,
            t(2, 1.7, 2, "Ⅱ     00:31                 01:25                 1×    ⛶", 550, mono + bright) +
              box(17, 2.85, 10, 0.55, white),
          )
        );
      case "superhuman":
        return wall(
          full("people3", "linear-gradient(#0007,transparent 80%)") +
            c(6, 6.2, "Find your flow.", 500) +
            paper(
              5,
              26,
              49,
              21,
              t(3, 3, 3, "New draft        ⌘ D", 630) +
                t(3, 10, 2.7, "Thanks for the notes.<br>I’ll send the edits today.", 420),
              2,
              "#0006",
              glass,
            ) +
            pill(38, 44, "Send   ↗", u, v),
          bg,
          white,
        );
      case "raycast":
        return (
          shade("radial-gradient(ellipse at 48% 62%," + alt() + "44,transparent 66%)") +
          paper(
            9,
            9,
            82,
            42,
            t(4, 3, 3.5, "⌕    Open workspace", 530) +
              box(0, 10, 82, 0.2, l) +
              repeatRows(
                4,
                12,
                73,
                [
                  ["□    Design files", "⌘ 1"],
                  ["↗    Open in browser", "⌘ 2"],
                  ["◷    Recent projects", "⌘ 3"],
                ],
                f,
                3.15,
              ) +
              box(3, 12, 76, 7, "#ffffff16", 1.1) +
              t(59, 36, 2.1, "Actions    ⌘ K", 510),
            3,
            p,
            lightLine,
          )
        );
      case "framer":
        return (
          t(6, 6, 6.5, "Sites that move.", 540) +
          pill(73, 6, "Publish   ↗", white, black, 2.35) +
          photo("showcase2", 12, 18, 76, 51, 2.1, "box-shadow:0 0 9em " + alt() + "70;") +
          t(17, 22, 2.5, "STUDIO  —  26", 590, wide) +
          t(16, 40, 8.55, "Fold", 570, "text-shadow:0 0 .7em #0009;") +
          cursor(65, 32, "Eli", white, black)
        );
      case "posthog":
        return (
          photo("land2", 0, -6, 100, 72, 0, "filter:saturate(.55)") +
          paper(
            10,
            6,
            76,
            47,
            box(
              0,
              0,
              76,
              6,
              f,
              0,
              t(2, 1.7, 2.5, "Insights.exe                    —  □  ×", 600, mono + "color:" + bg),
            ) +
              t(4, 10, 5, "Product analytics", 750) +
              t(4, 18, 2.4, "Weekly active users", 520, mono) +
              series(14, (i) =>
                box(
                  4 + 4.85 * i,
                  41 - (6 + Math.sin(i * 1.45) * 4 + i * 0.85),
                  3.7,
                  6 + Math.sin(i * 1.45) * 4 + i * 0.85,
                  a,
                  0,
                  "",
                  "border:.24em solid " + f,
                ),
              ),
            0.3,
            bg,
            "border:.34em solid " + f + ";box-shadow:1.4em 1.4em " + f,
          ) +
          cursor(65, 32, "Inspect", f, bg)
        );
      case "mixpanel":
        return (
          t(6, 6, 5.3, "Where users convert", 570) +
          paper(
            6,
            16,
            88,
            39,
            t(3, 3, 2.6, "Funnel   /   Last 30 days", 620) +
              [30, 23, 15, 10]
                .map((h, i) =>
                  box(
                    4 + i * 20.5,
                    36 - h * 0.74,
                    18,
                    h * 0.74,
                    tint(a, 90 - i * 13),
                    0.7,
                    t(0, -4, 2.6, [100, 76, 51, 32][i] + "%", 600, center),
                  ),
                )
                .join(""),
            2,
            white,
          )
        );
      case "anthropic":
        return wall(
          t(5, 6, 2.1, "RESEARCH    /    04", 610, wide) +
            c(14, 7.5, "Understanding<br>intelligence", 410, serif) +
            call(33, "Read the paper", bg, f, 2.3) +
            series(38, (i) =>
              vector(-6, 42 + i * 0.45, 112, 28, "M0 50Q45 -30 100 52", "#fff7", "none", 0.55),
            ),
          f,
          bg,
        );
      case "cohere":
        return (
          c(5, 7, "Your private AI.", 470, serif) +
          photo("editorial3", 4, 18, 92, 45, 2) +
          paper(
            13,
            25,
            74,
            40,
            t(3, 4, 3.3, "Knowledge agents", 650) +
              repeatRows(3, 12, 67, [
                ["01    Research", "Active"],
                ["02    Analytics", "Run  ↗"],
                ["03    Company wiki", "Run  ↗"],
              ]),
            1.4,
            bg,
          )
        );
      case "character":
        return (
          t(6, 6, 4, "Community", 710) +
          t(70, 7, 2.6, "News      Blog") +
          box(
            5,
            15,
            90,
            39,
            f,
            1.2,
            photo("showcase3", 50, 0, 40, 39, 1) +
              t(5, 9, 5.5, "Meet your<br>co-writer.", 675, bright) +
              pill(5, 25, "Start chat", white, f, 2.35),
          )
        );
      case "lovable":
        return (
          full("land3") +
          c(11, 6.6, "What will you build?", 660) +
          paper(
            12,
            24,
            76,
            24,
            t(4, 4, 3, "Make a gallery for my work…", 460) +
              t(4, 15, 4, "＋") +
              pill(58, 13, "↑", f, bg, 3.1),
            3,
            white,
          )
        );
      case "minimax":
        return wall(
          full("material3", "linear-gradient(#0001,#0005)") +
            c(10, 8.6, "Motion " + ink("<em>01</em>", white), 550) +
            c(22, 3.3, "From an idea to a film.", 500) +
            pill(24, 38, "Describe a shot…            →", white, f, 2.75),
          bg,
          white,
        );
      case "deepseek":
        return (
          c(9, 5.6, "How can I help?", 630) +
          paper(
            7,
            21,
            86,
            27,
            t(4, 4, 3, "Compare these two approaches…", 400) +
              pill(3, 16, "Reason", tint(a), f, 2.3) +
              pill(21, 16, "Search", p, f, 2.3) +
              pill(70, 15, "↑", a, white, 3.15),
            4,
            white,
          )
        );
      case "gemini":
        return (
          t(
            9,
            10,
            6.5,
            "Hello, Jules",
            560,
            `background:linear-gradient(90deg,${f},${tint(f, 68)});background-clip:text;color:transparent;`,
          ) +
          t(9, 19, 5.2, "Where should we begin?", 450) +
          paper(
            8,
            32,
            84,
            20,
            t(4, 4, 2.9, "Help me plan a trip to Rome") + t(4, 12, 3.7, "＋") + t(66, 13, 2.5, "Fast    ⌄"),
            4,
            white,
          )
        );
      case "openai":
        return (
          c(8, 5.6, "What’s on your mind?", 540) +
          paper(
            12,
            21,
            76,
            21,
            t(4, 3, 3, "Ask anything", 430) +
              t(4, 12, 3.6, "＋") +
              box(65, 11, 7, 7, f, 9, wave(1, 1, 5, 5, bg, 7)),
            4,
            white,
          ) +
          pill(18, 46, "Write", bg, f, 2.3, lightLine) +
          pill(36, 46, "Learn", bg, f, 2.3, lightLine) +
          pill(54, 46, "Create image", bg, f, 2.3, lightLine)
        );
      case "v0":
        return (
          c(6, 5.2, "What are we making?", 610) +
          paper(
            13,
            16,
            74,
            20,
            t(3, 3, 2.9, "A minimalist photo journal") +
              t(3, 12, 3.3, "＋") +
              btn(61, 10, "↑", f, bg, 1.6, 2.6),
            3,
            bg,
          ) +
          t(5, 39, 2.5, "Start with a template", 610) +
          ["material0", "editorial3", "objects2"]
            .map((k, i) => photo(k, 5 + 30.4 * i, 44, 29, 21, 1.3))
            .join("")
        );
      case "ollama":
        return (
          vector(
            27,
            4,
            46,
            27,
            "M12 46L12 5Q12 2 16 2H84Q87 2 87 6V46ZM10 46L1 54Q0 57 5 57H97L88 46 M25 27Q30 19 35 27 M63 27Q68 19 73 27 M42 30Q49 38 56 30 M42 49H57",
            f,
            "none",
            1.65,
          ) +
          c(34, 6.4, "Run it locally.", 735) +
          call(45, "Download   ↓", f, bg, 2.65)
        );
      case "x.ai":
        return (
          shade("radial-gradient(ellipse 80% 100% at 85% 114%,#000 63%,#fff 64%,#fff5 65%,transparent 80%)") +
          t(6, 8, 2.15, "LABS      /      RESEARCH", 530, mono) +
          t(5, 18, 9, "First light", 390) +
          pill(6, 36, "Read release    ↗", f, bg, 2.4)
        );
      case "together.ai":
        return (
          photo("material2", 41, 0, 62, 60) +
          t(5, 10, 2.4, "AI CLOUD", 620, wide) +
          t(5, 17, 6.2, "Train and<br>scale AI.", 540) +
          btn(5, 37, "Get started", f, bg, 0.7)
        );
      case "huggingface":
        return (
          t(5, 7, 2.65, "●    MODEL HUB", 630, "color:" + a) +
          t(5, 14, 6.4, "Build in<br>the open.", 790) +
          pill(5, 35, "Browse models", f, bg) +
          box(
            51,
            6,
            45,
            49,
            p,
            1.6,
            t(3, 4, 3.1, "Trending", 700) +
              ["Text generation", "Vision", "Audio", "Embedding"]
                .map(
                  (str, i) =>
                    box(3, 12 + i * 9, 5.5, 5.5, i % 2 ? a : l, 1) +
                    t(11, 12 + i * 9, 2.65, str, 650) +
                    t(11, 16 + i * 9, 1.85, ["↓ 1.2M", "↓ 82K", "↓ 38K", "↓ 16K"][i], 480, mono),
                )
                .join(""),
            lightLine,
          )
        );
      case "perplexity":
        return (
          t(5, 6, 5.3, "Developer hub", 470, serif) +
          box(
            5,
            16,
            90,
            12,
            a,
            1.5,
            t(4, 4, 3.2, "Search the API docs", 540, bright) + t(76, 4, 3, "⌘ K", 540, mono + bright),
          ) +
          t(5, 33, 3.8, "Available APIs", 600) +
          photo("editorial1", 5, 40, 43, 25, 1.4) +
          photo("material1", 51, 40, 44, 25, 1.4) +
          t(8, 46, 3.4, "Search  ↗", 570, bright) +
          t(54, 46, 3.4, "Answer  ↗", 570, bright)
        );

      // Developer tools, infrastructure and operational dashboards
      case "cursor":
        return (
          t(5, 5, 5.3, "An editor that thinks ahead.", 490) +
          photo("editorial3", 5, 15, 90, 51, 1) +
          box(
            11,
            21,
            78,
            41,
            bg,
            1.3,
            dots(3, 3) +
              t(5, 8, 2.6, "Agent    /    New chat", 580) +
              t(5, 14, 2.7, "Add a theme switcher", 450) +
              t(5, 21, 2.5, ink("↳  ", a) + "Editing layout.tsx", 500, mono) +
              terminal(
                41,
                0,
                37,
                43,
                "layout.tsx",
                ["const theme =", "  getTheme()", "return (", "  &lt;Layout /&gt;", ")"],
                "",
                p,
                f,
                a,
              ),
            shadow,
          )
        );
      case "github":
        return (
          t(5, 6, 4.1, "orbit  /  dashboard", 630) +
          pill(72, 6, "✓  Merge", u, v, 2.25) +
          t(5, 15, 4.9, "Add keyboard shortcuts", 520) +
          box(
            5,
            25,
            90,
            30,
            bg,
            1.7,
            box(0, 0, 90, 7, p, 0, t(3, 2, 2.6, "⌄    src/commands.ts", 600, mono)) +
              t(3, 9, 2.85, "15     function save() {", 480, mono) +
              box(0, 14, 90, 6, tint(a, 14), 0, t(3, 1.2, 2.8, "16  +    register('⌘S', save)", 540, mono)) +
              t(3, 22, 2.8, "17     }", 480, mono),
            line + mask,
          )
        );
      case "bitbucket":
        return (
          t(5, 8, 6.1, "Code and<br>ship.", 725) +
          pill(5, 30, "Get started", a, white, 2.4) +
          box(43, 12, 51, 43, tint(a, 35), 1, "", turn(8)) +
          paper(
            38,
            7,
            56,
            43,
            t(4, 4, 3.6, "Pull requests", 630) +
              repeatRows(
                4,
                12,
                47,
                [
                  ["✓   Fix checkout", "04"],
                  ["✓   New endpoints", "06"],
                  ["◷   Update forms", "12"],
                ],
                f,
                2.8,
              ) +
              t(4, 35, 2.6, "View all   ↗", 580, "color:" + a),
            1,
            bg,
          )
        );
      case "circleci":
        return (
          t(6, 6, 5.1, "Pipeline #1208", 650) +
          t(6, 14, 2.7, ink("✓   Passed     01:48", a), 550, mono) +
          vector(9, 25, 82, 24, "M0 30H36V6H62V30H98M36 30V54H62V30", a, "none", 1) +
          [
            [5, 33, "Build"],
            [38, 23, "Test"],
            [38, 42, "Lint"],
            [69, 33, "Deploy"],
          ]
            .map(([x, y, l]) => btn(x, y, "✓  " + l, p, a, 1.5, 2.8, lightLine))
            .join("")
        );
      case "jenkins":
        return (
          t(5, 6, 5.3, "Build history", 800, serif) +
          btn(69, 6, "Run build  ▷", u, v, 0.6) +
          box(
            5,
            16,
            90,
            39,
            tint(a, 6),
            1,
            t(4, 3, 2.4, "Duration by build", 600) +
              series(17, (i) => {
                const h = 8 + Math.abs(Math.cos(i * 2.7)) * 15;
                return box(4 + i * 4.9, 32 - h, 3.7, h, i === 11 ? f : a, 0.5);
              }) +
              t(4, 34, 2, "#102                                                      #118", 500, mono),
          )
        );
      case "gitlab":
        return (
          shade(`radial-gradient(ellipse at bottom left,${alt()}8c,transparent 66%)`) +
          t(6, 6, 6, "From commit<br>to production.", 690) +
          paper(
            7,
            25,
            85,
            28,
            t(4, 4, 3.25, "Deploy preview    ↗", 590) +
              t(4, 11, 2.55, "#1482   ·   2 files changed", 500, mono) +
              series(4, (i) => box(4 + i * 19.4, 19, 17.7, 1.75, i === 3 ? l : f, 1)) +
              t(
                4,
                23,
                2.05,
                "Build                  Test                   Scan                 Deploy",
                470,
              ),
            2,
            p,
          )
        );
      case "docker":
        return wall(
          t(5, 11, 6.8, "Build.<br>Ship. Run.", 530) +
            btn(5, 34, "Download  ↓", a, white, 1.25) +
            series(9, (i) =>
              box(
                51 + (i % 3) * 14,
                13 + Math.floor(i / 3) * 12,
                12.7,
                10.4,
                i === 5 ? white : a,
                0.5,
                series(5, (j) => box(1.3 + j * 2.35, 1.5, 0.7, 7.4, "#0004", 0.3)),
                turn(i === 2 ? 8 : 0) + shadow,
              ),
            ),
          f,
          white,
        );
      case "warp":
        return wall(
          t(5, 5, 5.4, "The software factory", 530, mono) +
            shade(grid("#9991", 5)) +
            series(54, (i) =>
              box(5 + (i % 18) * 5, 16 + Math.floor(i / 18) * 4, 1.2, 1.2, i % 5 ? l : bg, 0.3),
            ) +
            terminal(
              12,
              25,
              76,
              40,
              "runner    /    03",
              ["$ warp deploy", "✓  12 agents ready", "→  Starting review…"],
              "",
              bg,
              f,
              f,
            ),
          f,
          bg,
        );
      case "opencode.ai":
        return (
          t(5, 6, 4.45, "The open coding agent", 540, mono) +
          t(5, 14, 2.35, "CLI     /     Desktop     /     IDE", 480, mono) +
          [0, 1, 2]
            .map((i) =>
              box(
                5 + 31 * i,
                21,
                28,
                33,
                f,
                0,
                t(2, 4, 2.3, "0" + (i + 1) + " ──", 580, mono + bright) +
                  t(2, 13, 4.4, [">_", "[ ]", "{ }"][i], 630, mono + bright) +
                  t(2, 25, 2.3, ["Terminal", "Editor", "Server"][i], 550, mono + bright),
              ),
            )
            .join("")
        );
      case "voltagent":
        return (
          shade(grid("#8883", 4)) +
          box(
            4,
            6,
            38,
            48,
            p,
            0,
            t(3, 5, 4.8, "Agent<br>network", 510) +
              t(3, 20, 2.25, "04 running", 520, mono) +
              btn(3, 34, "Inspect  ↗", a, black, 0, 2.25),
            lightLine,
          ) +
          vector(40, 11, 48, 38, "M0 30H50V5H100M50 30V55H100", m) +
          [10, 27, 44]
            .map((y, i) =>
              btn(
                68,
                y,
                ["Input", "Agent", "Result"][i],
                i === 1 ? a : p,
                i === 1 ? black : f,
                0.4,
                2.7,
                lightLine,
              ),
            )
            .join("")
        );
      case "composio":
        return (
          c(7, 6.75, "Connect your agent", 480) +
          c(
            15,
            6.75,
            ink("in minutes", white),
            480,
            `background:linear-gradient(90deg,transparent 32%,${a} 32% 68%,transparent 68%);`,
          ) +
          box(9, 38, 82, 0.2, l) +
          ["✳", "＋", "{ }", "⇄", "✉"]
            .map((k, i) => box(8 + i * 18, 32, 13, 13, i === 2 ? a : p, 2, c(3.7, 4.8, k, 560), lightLine))
            .join("") +
          c(49, 2.4, "5 tools connected", 480, mono)
        );
      case "langchain":
        return (
          t(5, 7, 6.4, "Trace every step.", 425) +
          t(5, 16, 2.5, "AGENT RUN    /    02.41s", 480, mono) +
          ["Request", "↳  Retriever", "↳  Model", "Response"]
            .map(
              (s, i) =>
                t(5, 25 + i * 7, 2.6, s, 500, mono) +
                box(
                  30 + [0, 3, 23, 53][i],
                  24 + i * 7,
                  [64, 18, 27, 11][i],
                  5,
                  i === 0 ? a : tint(a, 55),
                  0.65,
                ),
            )
            .join("")
        );
      case "algolia":
        return (
          t(5, 6, 6.6, "Instant<br>search.", 740) +
          photo("people0", 54, 2, 46, 56, 0, "mask-image:linear-gradient(90deg,transparent,#000 60%)") +
          paper(
            6,
            25,
            71,
            28,
            t(3, 3, 3.2, "⌕   Studio headphones", 540) +
              box(3, 9, 65, 0.2, l) +
              t(4, 12, 2.45, "Over-ear     /     Audio", 550) +
              t(4, 18, 2.6, "12 results       →", 610, "color:" + a),
            2.2,
            white,
            dark,
          )
        );
      case "clickhouse":
        return (
          t(5, 7, 6.4, "Queries at<br>" + ink("any scale.", a), 630) +
          btn(5, 28, "Run query    →", a, black, 1) +
          series(23, (i) => {
            const h = 4 + (i % 5) * 1.6 + Math.pow(i / 23, 2) * 39;
            return box(5 + i * 3.92, 55 - h, 2.6, h, "linear-gradient(0deg," + p + "," + a + ")", 0.12);
          })
        );
      case "databricks":
        return (
          t(5, 8, 6.1, "Your data.<br>" + ink("One answer.", a), 540) +
          btn(5, 30, "Ask a question", u, v, 0.2) +
          box(0, 45, 100, 23, f, 0, t(5, 4, 2.5, "SALES  /  Q4    +24.6%", 580, mono + bright)) +
          paper(
            52,
            9,
            43,
            42,
            t(3, 4, 2.5, "Sales by region", 630) +
              [31, 24, 18, 14]
                .map((v, i) => box(3, 12 + i * 6, v, 4, a, 0.1, "", "opacity:" + (1 - i * 0.17)))
                .join(""),
            0.6,
            bg,
          )
        );
      case "retool":
        return (
          shade(`radial-gradient(ellipse at 82% 90%,${alt()}75,transparent 66%)`) +
          c(6, 5.9, "Build internal tools", 450) +
          series(3, (i) =>
            paper(
              9 + i * 6,
              18 + i * 5,
              70,
              25,
              series(4, (j) => box(3, 3 + j * 5, 59 - j * 6, 2, l, 0.4)),
              1.3,
              p,
              turn(4 - i * 6) + "opacity:.58",
            ),
          ) +
          paper(
            25,
            24,
            50,
            25,
            t(3, 3, 3, "Connect database", 600) +
              t(3, 10, 2.3, "PostgreSQL      ▾", 530, mono) +
              btn(3, 15, "Connect", bg, f, 0.8, 2.25),
            1.6,
            f,
            "color:" + bg,
          )
        );
      case "replit":
        return (
          t(5, 5, 5.7, "Idea to app.", 605) +
          btn(73, 5, "Create   +", u, v, 1) +
          terminal(
            5,
            16,
            90,
            38,
            "app.js",
            ["const app = create()", "app.listen(3000)", "// Now running"],
            "",
            p,
            f,
            a,
          ) +
          photo("showcase1", 52, 20, 40, 31, 1.2)
        );
      case "replicate":
        return (
          shade(`linear-gradient(155deg,${bg},${alt()} 47%,${a})`) +
          t(5, 6, 6.8, "Run a model<br>with an API.", 550) +
          terminal(
            5,
            26,
            70,
            42,
            "predict.py",
            ["import model", "output = run(", "    'electric blue'", ")"],
            "",
            bg,
            f,
            f,
          ) +
          photo("showcase2", 63, 31, 32, 23, 0.5, shadow)
        );
      case "nuxt":
        return wall(
          shade(`linear-gradient(180deg,${a}44,transparent 45%)`) +
            t(5, 13, 5.6, "The full-stack<br>" + ink("framework", a), 590) +
            btn(5, 33, "Get started", a, black, 1) +
            terminal(
              48,
              10,
              55,
              40,
              "app.vue",
              ["&lt;template&gt;", "  &lt;Page /&gt;", "&lt;/template&gt;"],
              "",
              f,
              bg,
              a,
            ),
          f,
          bg,
        );
      case "svelte":
        return (
          t(6, 6, 6.9, "Less code.<br>More joy.", 730, serif) +
          series(9, (i) => box(47 + i * 4.5, 6 + i * 1.55, 13, 13, a, 2.3, "", turn(31) + shadow)) +
          terminal(6, 28, 88, 34, "Counter.svelte", ["let count = 0", "count += 1"], "", f, bg, a)
        );
      case "tailwindcss":
        return (
          shade(grid("#8882", 7)) +
          t(5, 6, 6.4, "Style in seconds.", 550) +
          terminal(
            5,
            19,
            63,
            38,
            "index.html",
            ["&lt;button class=", '  "px-4 py-2', "   rounded-full&quot;&gt;", "  Save", "&lt;/button&gt;"],
            "",
            f,
            bg,
            a,
          ) +
          paper(58, 24, 37, 24, pill(9, 8, "Save", f, white, 3), 1.5, bg)
        );
      case "vite":
        return (
          shade(`radial-gradient(ellipse at 78% 42%,${a}88,transparent 45%)`) +
          t(6, 9, 7.8, "Built for<br>speed.", 490) +
          btn(6, 34, "Get started", a, white, 1.25) +
          t(56, 21, 9.5, "48", 520, mono) +
          t(71, 26, 4.2, "ms", 480, mono) +
          t(57, 34, 2.4, "server ready", 500, mono) +
          series(14, (i) => box(50 + i * 3.3, 45, 1.5, 3, i < 10 ? f : l, 0.3, "", turn(28)))
        );
      case "vercel":
        return (
          shade(grid("#8882", 9)) +
          t(5, 9, 6.4, "Push to<br>production.", 530) +
          pill(5, 29, "Deploy now", f, white, 2.55) +
          series(13, (i) => vector(52 + i * 1.2, 11 + i, 32, 28, "M0 57L50 1L100 57Z", bg, f, 0.95)) +
          box(0, 45, 100, 0.15, l) +
          t(6, 49, 2.5, "●   Ready       main           42s       Visit ↗", 510, mono)
        );
      case "expo":
        return (
          t(5, 9, 6.2, "Ship to<br>every<br>screen.", 620) +
          pill(5, 35, "Build your app", f, bg) +
          box(
            49,
            8,
            39,
            66,
            f,
            5,
            photo("material2", 1.1, 1.1, 36.8, 61, 4.3) +
              box(13, 2, 13, 3, black, 5) +
              t(5, 10, 4.3, "Studio", 670),
            shadow + turn(8),
          ) +
          pill(45, 41, "✓    Build complete", white, f, 2.75, shadow)
        );
      case "netlify":
        return (
          shade("linear-gradient(120deg," + bg + "," + tint(a, 34) + ")") +
          t(5, 10, 6.85, "Make it<br>live.", 740) +
          pill(5, 35, "Deploy", a, f, 3) +
          ["showcase0", "material2", "objects2", "showcase2", "material0", "showcase3"]
            .map((s, i) =>
              photo(
                s,
                44 + (i % 2) * 26,
                Math.floor(i / 2) * 22 - 3,
                24,
                20,
                2,
                turn(((i % 3) - 1) * 5) + shadow,
              ),
            )
            .join("")
        );
      case "gitbook":
        return (
          shade(grid("#8881", 4)) +
          c(5, 6, "Publish your docs.", 560) +
          call(14, "Get started", f, bg, 2.3) +
          paper(
            7,
            25,
            86,
            44,
            box(0, 0, 23, 45, p, 0, t(3, 4, 2.45, "Guide<br><br>Quickstart<br><br>Reference", 550)) +
              t(27, 4, 4.6, "Quickstart", 660) +
              t(27, 13, 2.5, "Install the command line tools.") +
              box(27, 20, 53, 8, tint(a, 9), 1, t(3, 2.5, 2.4, "$ npm install studio", 480, mono)),
            1.5,
            bg,
          )
        );
      case "mintlify":
        return (
          t(6, 7, 6.65, "Documentation<br>that answers.", 470, serif) +
          photo("land2", 50, 6, 50, 58, 2.3) +
          paper(
            6,
            31,
            72,
            20,
            t(4, 4, 3, "⌕   How do I invite my team?", 510) +
              t(4, 12, 2.45, "Team settings    /    Members     →", 460),
            2.4,
            bg,
          )
        );
      case "gamma":
        return (
          box(
            0,
            -6,
            22,
            72,
            p,
            0,
            t(3, 12, 2.4, "API Docs<br><br>Overview<br><br>Examples<br><br>SDKs", 560),
          ) +
          t(27, 6, 5.4, "Create a deck", 680) +
          t(27, 15, 2.45, ink("POST   ", a) + "/ presentations", 600, mono) +
          ["material0", "land2", "material2"]
            .map((k, i) => photo(k, 27 + i * 19, 24 + i * 3, 29, 21, 1.4, turn(-9 + i * 10) + shadow))
            .join("") +
          btn(27, 48, "Try it  ↗", a, white, 1.2, 2.2)
        );
      case "snowflake":
        return (
          shade("linear-gradient(120deg,white," + tint(a, 20) + ")") +
          t(6, 9, 6.8, "Developer<br>guides", 680) +
          btn(6, 41, "Get started", a, white, 1.2) +
          paper(47, 8, 44, 26, t(3, 3, 2.7, "Warehouse", 610) + graph(3, 9, 38, 14, a), 1.4, white) +
          terminal(39, 31, 52, 22, "worksheet", ["SELECT * FROM trips"], "", f, bg, bg)
        );
      case "supabase":
        return (
          t(5, 7, 6.3, "Start small.<br>Scale up.", 575) +
          box(5, 21, 24, 1.3, a) +
          btn(5, 29, "New project", u, v, 1) +
          paper(
            49,
            8,
            49,
            42,
            t(3, 3, 3.4, "▦    profiles", 620) +
              repeatRows(
                3,
                11,
                41,
                [
                  ["id", "uuid"],
                  ["username", "text"],
                  ["created_at", "date"],
                  ["＋   column", ""],
                ],
                f,
                2.9,
              ),
            1.5,
            bg,
          ) +
          t(5, 50, 2.26, "POSTGRES    /    TABLE EDITOR", 520, mono)
        );
      case "mongodb":
        return (
          t(6, 8, 7.3, "Ready for<br>your data.", 435, serif) +
          btn(6, 34, "Create cluster", a, f, 0.55) +
          box(
            52,
            8,
            43,
            44,
            f,
            1.5,
            t(
              3,
              4,
              2.4,
              "{<br>   name: 'Studio',<br>   city: 'Oslo',<br>   items: [ 2, 5 ]<br>}",
              500,
              mono + "color:" + a + ";line-height:1.8;",
            ) + t(3, 35, 2.4, "✓  Inserted", 510, bright),
          )
        );
      case "planetscale":
        return (
          shade(grid("#8882", 10)) +
          t(6, 7, 2.8, "DATABASE   /   BRANCHES", 610, mono) +
          t(6, 14, 5.5, "Branch your data.", 610, mono) +
          vector(8, 24, 84, 28, "M3 11H97M27 11C27 50 50 50 61 50H97", f, "none", 1) +
          btn(7, 25, "main", f, bg, 0) +
          btn(55, 43, "staging", a, f, 0) +
          box(87, 26, 5, 5, f, 3)
        );
      case "prisma":
        return (
          c(6, 6.4, "Type-safe queries.", 590) +
          shade(
            "linear-gradient(160deg,transparent 51%," +
              a +
              "88 51% 55%," +
              alt() +
              "88 55% 59%, transparent 59%)",
          ) +
          terminal(
            15,
            20,
            70,
            44,
            "schema",
            ["model Post {", "  id       Int", "  title    String", "  views    Int", "}"],
            "",
            white,
            f,
            f,
          )
        );
      case "resend":
        return (
          t(6, 10, 7.9, "Email<br>for devs", 410, serif) +
          photo(
            "material1",
            50,
            -5,
            52,
            68,
            0,
            "mask-image:linear-gradient(90deg,transparent,#000 16% 90%,transparent)",
          ) +
          btn(6, 35, "Start building", f, bg, 1.5) +
          t(6, 50, 2.4, "200    /    delivered", 460, mono)
        );
      case "hashicorp":
        return (
          t(6, 6, 5.5, "Infrastructure as code", 570) +
          photo("material1", 49, 18, 46, 37) +
          t(6, 23, 2.6, "PLAN    /    0142", 560, mono) +
          t(6, 30, 3.35, "＋  3 to add<br>~   1 to change", 530, mono) +
          btn(6, 44, "Apply plan", u, v, 0)
        );
      case "oracle":
        return wall(
          photo("material0", 51, -6, 49, 71) +
            t(6, 8, 2.65, "CLOUD  /  ERP", 540, wide) +
            t(6, 16, 6.2, "A clearer<br>forecast.", 440, serif) +
            btn(6, 39, "View solutions", bg, f, 0.7),
          a,
          bg,
        );
      case "sap":
        return (
          shade("linear-gradient(135deg,white," + tint(a, 16) + ")") +
          t(6, 7, 5.6, "Business overview", 720) +
          paper(
            6,
            18,
            41,
            35,
            t(3, 4, 3, "Revenue", 530) + t(3, 10, 5.4, "$2.4M", 720) + graph(3, 19, 34, 13, a),
            2,
            white,
          ) +
          paper(
            50,
            18,
            44,
            35,
            t(3, 4, 3, "Invoices", 650) +
              repeatRows(3, 10, 37, [
                ["Pending", "18"],
                ["Paid", "327"],
                ["Overdue", "3"],
              ]),
            2,
            white,
          )
        );
      case "sanity":
        return wall(
          shade(grid("#9992", 11)) +
            c(5, 6.25, "One content studio.", 555) +
            btn(50, 15, "Create project   ↗", a, black, 0.3, 2.25, middle) +
            paper(
              6,
              26,
              88,
              40,
              photo("editorial3", 52, 3, 32, 24) +
                t(3, 4, 2.6, "ARTICLE     /     DRAFT", 560, mono) +
                t(3, 12, 4.8, "Open terrain", 600) +
                t(3, 21, 2.75, "By June Ellis     ⌄"),
              1,
              white,
            ),
          white,
          black,
        );
      case "storybook":
        return (
          shade(`radial-gradient(ellipse at top right,${alt()}88,transparent 75%)`) +
          t(5, 6, 6.35, "Component lab", 650) +
          paper(
            5,
            18,
            90,
            38,
            t(3, 4, 2.55, "Components<br><br>⌄  Button<br><br>    Primary<br><br>    Hover", 540, mono) +
              box(
                27,
                1,
                62,
                36,
                grid("#8882", 4),
                0,
                btn(18, 13, "Continue", a, black, 1.35, 2.9) +
                  box(16, 11, 26, 11, "transparent", 0, "", "border:.22em dashed " + a),
              ),
            1.6,
            white,
            dark,
          )
        );
      case "zapier":
        return (
          shade("radial-gradient(#8885 .16em,transparent .22em) center / 3em 3em") +
          t(5, 7, 5.45, "Automate the handoff.", 660) +
          box(49, 21, 0.38, 28, f) +
          ["New lead", "Send follow-up"]
            .map((label, i) =>
              paper(
                19,
                19 + i * 22,
                62,
                14,
                box(3, 3, 8, 8, a, 0.7, c(2, 3.7, i + 1, 670, dark)) +
                  t(14, 5, 3.2, label, 630) +
                  t(54, 5, 3.4, "⋯", 600),
                1.6,
                bg,
              ),
            )
            .join("") +
          box(46, 34, 6, 6, f, 6, c(1, 3.35, "+", 500, bright))
        );
      default:
        throw new Error("Missing cover: " + b.id);
    }
  }
  const sceneImages = {
    bmw: "motors1",
    "bmw-m": "motors2",
    bugatti: "motors3",
    tesla: "motors0",
    ferrari: "motors20",
    lamborghini: "motors21",
    renault: "motors22",
    uber: "motors23",
    spacex: "kit1",
    dji: "kit0",
    hp: "kit2",
    meta: "merch3",
    oura: "merch2",
    nike: "merch0",
    ysl: "merch1",
    shopify: "desk2",
    mydealz: "desk3",
    starbucks: "desk0",
    playstation: "culture3",
    runwayml: "culture1",
    suno: "culture0",
    loom: "people1",
    vodafone: "people0",
    elevenlabs: "material3",
    clay: "objects0",
    dribbble: "showcase0",
    "dell-1996": "objects1",
    "nintendo-2001": "land1",
  };
  const standalone = { spotify: "album", apple: "sound", airbnb: "stay" };
  const supportsCanvas = CSS.supports("width", "1cqw") && CSS.supports("container-type", "size");
  window.atlasSceneImage = (b) => {
    if (!supportsCanvas || (!standalone[b.id] && !sceneImages[b.id])) return "";
    const picture = standalone[b.id]
      ? `<img class="still" alt="" src="./art-${standalone[b.id]}.webp">`
      : photo(sceneImages[b.id], 0, 0, 100, 66.67);
    return `<div class="uiInset sceneImage" aria-hidden="true">${picture}</div>`;
  };
  window.atlasEdition = (b, instance = "wall") => {
    if (!supportsCanvas)
      return window
        .atlasCover(b, window.ATLAS_SPECS[b.id])
        .replaceAll("wash-" + b.id, instance + "-wash-" + b.id);
    if (leadArt[b.id]) return leadArt[b.id].replaceAll("ed-NUM-", `ed-${instance}-`);
    return `<div class="art" aria-hidden="true"><div class="board">${render(b)}</div></div>`;
  };
})();
