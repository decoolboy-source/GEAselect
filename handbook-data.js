/* handbook-data.js — Nội dung tab "Sổ tay" của GEAselect.
   Engine hiển thị: handbook.js (giống hệt bản ở MYCOMselect). Quy ước khối xem đầu file handbook.js / MYCOMselect.

   Nguồn (chỉ tóm tắt số liệu, không chép tài liệu):
   - GEA Screw compressor, frame size C … XH — Product Information C_101011_19 (10.02.2025)
   - Brochure công khai: GEA Screw Compressors; GEA Screw Packages; GEA Grasso V Series
   Không dùng nội dung đánh dấu "GEA INTERNAL" (so sánh với hãng khác, số liệu chưa công bố). */

const HB_GROUPS = {
  screw:  ["Trục vít", "Screw"],
  piston: ["Piston", "Piston"],
  common: ["Chung", "General"],
};

const SRC_PI  = "GEA Screw compressor, frame size C … XH — Product Information C_101011_19 (2025)";
const SRC_BRO = "Brochure GEA Screw Compressors / GEA Screw Packages";

const HB_CARDS = [
  // ===================== TRỤC VÍT =====================
  {
    id: "gea-name", group: "screw", icon: "box",
    title: ["Đọc mã model máy nén trục vít GEA Grasso", "Reading a GEA Grasso screw model code"],
    src: SRC_PI,
    blocks: [
      { type: "p", text: ["Mã gồm: (1) cỡ khung · (2) kiểu điều khiển công suất · (3) ứng dụng · (4) chữ thể tích quét · (5) mã Vi · (6) thiết kế · (7) áp suất cho phép · (8) bước rotor dài (nếu có).",
                          "Code: (1) frame size · (2) capacity control style · (3) application · (4) swept volume letter · (5) Vi code · (6) design · (7) max. pressure · (8) long rotor pitch (if any)."] },
      { type: "table",
        head: [["Vị trí", "Pos."], ["Ý nghĩa", "Meaning"]],
        rows: [
          [["(1) Cỡ khung", "(1) Frame"], ["Dòng M: C, D, E, G, H, L, M, N · Dòng LT: P, R, S, T, V, W, Y, Z, XA … XH (24 cỡ)", "M series: C, D, E, G, H, L, M, N · LT series: P, R, S, T, V, W, Y, Z, XA … XH (24 sizes)"]],
          [["(2) Kiểu (Style)", "(2) Style"], ["S = điều khiển công suất bằng tốc độ (biến tần), Vi thay đổi · M = con trượt cơ khí, tốc độ thường cố định (chỉ dòng M)", "S = speed-controlled capacity, variable Vi · M = mechanical slide control, usually constant speed (M series only)"]],
          [["(3) Ứng dụng", "(3) Application"], ["R = lạnh, điều hoà, bơm nhiệt · P = phát điện · A = tiêu chuẩn API 619 · E = chạy expander (thu hồi năng lượng)", "R = refrigeration, A/C, heat pump · P = power generation · A = API 619 · E = expander (energy recovery)"]],
          [["(4) Chữ thể tích quét", "(4) Swept volume letter"], ["Trùng chữ cỡ khung là bản tiêu chuẩn; khác chữ = khung lớn, thể tích giảm (bản heavy duty)", "Same as frame letter = standard; different = reduced volume flow (heavy-duty version)"]],
          [["(5) Mã Vi", "(5) Vi code"], ["Vi cố định: 18, 20, 22, 26, 30, 36, 48, 55 (= 1.8 … 5.5). Vi thay đổi: 4 chữ số, vd. 2240 = 2.2…4.0, 2655 = 2.6…5.5", "Fixed Vi: 18 … 55 (= 1.8 … 5.5). Variable Vi: 4 digits, e.g. 2240 = 2.2…4.0, 2655 = 2.6…5.5"]],
          [["(6) Thiết kế", "(6) Design"], ["Kiểu ổ chặn và piston cân bằng, vd. B = booster (không piston cân bằng), S = tiêu chuẩn, V = điều khiển tốc độ, Vi bằng con trượt Vi", "Thrust bearing / balance piston type, e.g. B = booster (no balance piston), S = standard, V = speed control, Vi slide"]],
          [["(7) Áp suất cho phép", "(7) Max. pressure"], ["28 bar · 52 bar · 63 bar (một số cỡ) — ghi trên nhãn máy", "28 bar · 52 bar · 63 bar (selected sizes) — on nameplate"]],
          [["(8) L", "(8) L"], ["Bước rotor dài — mở rộng vùng vận hành", "Long rotor pitch — extended operating range"]],
        ] },
      { type: "table",
        head: [["Cỡ khung", "Frame"], ["Thể tích quét (m³/h, 2940 rpm)", "Swept volume (m³/h, 2940 rpm)"], ["Cỡ khung", "Frame"], ["Thể tích quét (m³/h)", "Swept volume (m³/h)"]],
        rows: [
          ["C", "231", "T", "1460"], ["D", "265", "V", "1740"], ["E", "321", "W", "1990"], ["G", "372", "Y", "2390"],
          ["H", "471", "Z", "2748"], ["L", "544", "XA", "3250"], ["M", "708", "XB", "4150"], ["N", "870", "XC", "4900"],
          ["P", "805", "XD", "5800"], ["R", "1040", "XE", "7170"], ["S", "1290", "XF", "8560"], ["", "", "XG", "9807"], ["", "", "XH", "11467"],
        ],
        note: ["Lưới điện 60 Hz: nhân 1,2.", "60 Hz supply: multiply by 1.2."] },
    ],
  },
  {
    id: "gea-series", group: "screw", icon: "layers",
    title: ["Dòng M và dòng LT khác nhau thế nào", "M series vs LT series"],
    src: SRC_PI + "; " + SRC_BRO,
    blocks: [
      { type: "table",
        head: ["", ["Dòng M (C … N)", "M series (C … N)"], ["Dòng LT (P … XH)", "LT series (P … XH)"]],
        rows: [
          [["Thể tích quét", "Swept volume"], ["231–870 m³/h ở 2940 rpm (354–1332 ở 4500 rpm)", "231–870 m³/h at 2940 rpm (354–1332 at 4500 rpm)"], ["805–11.467 m³/h ở 2940 rpm (972–13.846 ở 3550 rpm)", "805–11,467 m³/h at 2940 rpm (972–13,846 at 3550 rpm)"]],
          [["Tốc độ", "Speed"], ["1000–4500 rpm (C, D, E, G đến 6000)", "1000–4500 rpm (C, D, E, G up to 6000)"], ["1500–3600 rpm (R/S/T đến 4500)", "1500–3600 rpm (R/S/T up to 4500)"]],
          [["Ổ đỡ", "Bearings"], ["Toàn bộ ổ lăn; tuổi thọ lý thuyết đến 100.000 giờ", "All rolling bearings; theoretical life up to 100,000 h"], ["Ổ trượt hướng kính + ổ bi tiếp xúc góc; piston cân bằng giảm lực dọc trục", "Sleeve radial bearings + angular contact ball bearings; balance piston"]],
          [["Tích hợp", "Integrated"], ["Van một chiều hút (đóng mở bằng áp suất gas, không lò xo), lọc hút, van điện từ tải/Vi; tuỳ chọn lọc dầu (C–G); vỏ khớp nối lắp motor mặt bích", "Gas-operated suction check valve (no spring), suction strainer, load/Vi solenoids; optional oil filter (C–G); flanged coupling housing"], ["Cụm van điện từ tải/Vi; lọc, van và cấp dầu đặt ngoài", "Load/Vi solenoid block; external filters, valves and oil supply"]],
          [["Bơm dầu", "Oil pump"], ["Đa số không cần; cần khi pc − p0 ≤ 2,9 bar", "Usually not needed; required when pc − p0 ≤ 2.9 bar"], ["Bơm dầu ngoài", "External oil pump"]],
        ] },
      { type: "list", items: [
        ["Rotor biên dạng 5/6 do GEA thiết kế; điều khiển tải vô cấp 10–100 % và Vi thay đổi (hệ con trượt kép TS). Vi cố định từ 1,8 đến 5,5.",
         "GEA 5/6 rotor profile; stepless capacity 10–100 % and variable Vi (tandem slide). Fixed Vi 1.8 to 5.5."],
        ["Mọi máy có 1–2 cổng economizer, cổng phun dịch và cổng hồi dầu; có mặt bích gắn cảm biến rung.", "All have 1–2 economizer ports, liquid injection and oil return ports; vibration sensor pads."],
        ["Ổ chặn thay được tại chỗ, tháo từ phía không dẫn động.", "Axial bearings field-replaceable from the non-drive end."],
        ["Giao máy không có dầu, nạp nitơ khô 0,5 bar; mỗi máy chạy thử bằng nitơ tại nhà máy.", "Shipped without oil, filled with dry N₂ at 0.5 bar; each unit factory-tested with nitrogen."],
      ] },
    ],
  },
  {
    id: "gea-limits", group: "screw", icon: "gauge",
    title: ["Giới hạn vận hành máy trục vít GEA", "GEA screw operating limits"],
    src: SRC_PI,
    blocks: [
      { type: "table",
        head: [["Thông số", "Item"], ["Giới hạn", "Limit"]],
        rows: [
          [["Áp suất cho phép (EN 378)", "Max. pressure (EN 378)"], ["28 bar / 52 bar theo nhãn máy", "28 / 52 bar per nameplate"]],
          [["Tỉ số nén pc/p0", "Pressure ratio pc/p0"], "1.5 … 22"],
          [["Chênh áp pc − p0", "Pressure difference pc − p0"], ["≥ 0,8 bar (dòng M chạy thường: ≥ 2,9 bar; booster: 0,8–2,9 bar)", "≥ 0.8 bar (M standard: ≥ 2.9 bar; booster: 0.8–2.9 bar)"]],
          [["Nhiệt độ hút", "Suction temperature"], ["≥ −60 °C, hơi bão hoà khô (không hút lỏng)", "≥ −60 °C, dry saturated (no liquid)"]],
          [["Nhiệt độ nén", "Discharge temperature"], "≤ 120 °C"],
          [["Nhiệt độ dầu vào máy", "Oil inlet temperature"], ["18 … 80 °C (sấy dầu nếu cần)", "18 … 80 °C (preheat if needed)"]],
          [["Độ nhớt dầu tại cửa vào", "Oil viscosity at inlet"], ["7 … 70 cSt (XG, XH: tối thiểu 15 cSt)", "7 … 70 cSt (XG, XH: min. 15 cSt)"]],
          [["Lưới lọc hút", "Suction strainer mesh"], ["Dòng M ≤ 100 µm · LT ≤ 140 µm", "M ≤ 100 µm · LT ≤ 140 µm"]],
          [["Lọc dầu chức năng", "Function oil filter"], ["15 µm (hệ hở, nén khí) · 25 µm (hệ kín), β ≥ 200", "15 µm (open processes) · 25 µm (closed), β ≥ 200"]],
          [["Nhiệt độ môi trường", "Ambient"], ["Khởi động +5 … +45 °C (đạt ≥ 5 °C ít nhất 12 h trước); vận hành −20 … +45 °C", "Start-up +5 … +45 °C (≥ 5 °C for 12 h before); running −20 … +45 °C"]],
        ] },
      { type: "list", items: [
        ["Nhiệt độ nén phải cao hơn nhiệt độ ngưng ít nhất 10 K (te ≥ tc + 10 K).", "Discharge temp. at least 10 K above condensing (te ≥ tc + 10 K)."],
        ["NH3: te ≥ t dầu + 5 K (dầu PAG: + 10 K). R22, HFC, CO2, hydrocarbon: te ≥ t dầu + 10 K.", "NH3: te ≥ toil + 5 K (PAG oil: + 10 K). R22, HFCs, CO2, hydrocarbons: te ≥ toil + 10 K."],
        ["Tỉ số nén ≥ 8: cần bảo vệ rung do xung khí.", "Pressure ratio ≥ 8: gas pulsation protection required."],
        ["Tốc độ thay đổi nhiệt độ phía hút không quá 0,1 K/s.", "Suction temperature change ≤ 0.1 K/s."],
        ["Chiều quay: nhìn vào đầu trục dẫn động, theo chiều kim đồng hồ.", "Rotation: clockwise looking at the drive shaft."],
        ["Tránh 'zero flow': giữ vị trí con trượt tối thiểu theo phần mềm chọn máy RTSelect.", "Avoid 'zero flow': keep the minimum slide position given by RTSelect."],
      ] },
    ],
  },
  {
    id: "gea-drive", group: "screw", icon: "zap",
    title: ["Công suất trục, mô-men và tốc độ cho phép", "Max. drive power, torque and speed"],
    src: SRC_PI,
    blocks: [
      { type: "table",
        head: [["Cỡ khung", "Frame"], ["P max 3000 rpm (kW)", "P max 3000 rpm (kW)"], ["P max 3600 rpm (kW)", "P max 3600 rpm (kW)"], ["Mô-men (Nm)", "Torque (Nm)"], ["Tốc độ (rpm)", "Speed (rpm)"]],
        rows: [
          ["C / D", "150", "180", "500", "1000–6000"],
          [["E / G 28 bar", "E / G 28 bar"], "150", "180", "500", "1000–6000"],
          [["E / G 52 bar", "E / G 52 bar"], "220", "265", "710", "1000–6000"],
          ["H / L", "300", "360", "960", "1000–4500"],
          [["M / N 28 bar", "M / N 28 bar"], "300", "360", "960", "1000–4500"],
          [["M / N 52 bar", "M / N 52 bar"], "530", "640", "1700", "1000–4500"],
          ["P", "530", "640", "1700", "1500–3600"],
          ["R / S / T", "530", ["640 (4500 rpm: 800)", "640 (4500 rpm: 800)"], "1700", "1500–4500"],
          ["V / W / Y", "1250", "1500", "4000", "1500–3600"],
          ["Z / XA", "1250", "1500", "4000", "1500–3600"],
          ["XB / XC / XD", "1800", "2160", "5750", "1500–3600"],
          ["XE / XF", "3280", "3940", "10440", "1500–3600"],
          ["XG / XH", "3472", "4193", "11278", "1500–3600"],
        ],
        note: ["Giới hạn do đầu trục dẫn động. Truyền động bằng động cơ đốt trong: mô-men tối đa giảm 25 %.", "Limits set by the drive shaft end. With combustion engines max. torque drops by 25 %."] },
    ],
  },
  {
    id: "gea-oilpress", group: "screw", icon: "droplets",
    title: ["Áp suất dầu máy trục vít GEA", "GEA screw oil pressure"],
    src: SRC_PI,
    blocks: [
      { type: "table",
        head: [["Dòng M (C … N)", "M series (C … N)"], ["Không bơm dầu", "Without oil pump"], ["Có bơm dầu", "With oil pump"]],
        rows: [
          [["Giới hạn dưới", "Lower"], "p_oil ≥ p0 + 2 bar ; p_oil ≥ pc − 3 bar", "p_oil ≥ p0 + 2 bar ; p_oil ≥ pc + 0.5 bar"],
          [["Giới hạn trên", "Upper"], "p_oil ≤ pc", "p_oil ≤ pc + 3.5 bar"],
          [["Chỉnh van điều áp ngoài", "External regulator setting"], "—", "≈ pc + 2.5 bar"],
        ],
        note: ["p_oil = pc thì không có dòng dầu — nguy cơ hỏng máy. Vượt ngoài giới hạn phải dừng máy. Chạy không bơm dầu: lắp van một chiều sau bình tách dầu, chênh áp tối thiểu 2,9 bar.",
               "p_oil = pc means no oil flow — risk of damage. Shut down outside the limits. Without oil pump: check valve after the separator, min. differential 2.9 bar."] },
      { type: "table",
        head: [["Dòng LT (P … XH)", "LT series (P … XH)"], ["Giá trị", "Value"]],
        rows: [
          [["Áp suất dầu chức năng tối thiểu", "Min. function oil pressure"], ["pc + 0,5 bar (thấp hơn → dừng máy)", "pc + 0.5 bar (below → shut down)"]],
          [["Áp suất dầu chức năng tối đa", "Max. function oil pressure"], ["pc + 3,5 bar (chuẩn); vượt pc + 4,5 bar → dừng máy", "pc + 3.5 bar (standard); above pc + 4.5 bar → shut down"]],
          [["Có chỉnh Vi và pc − p0 ≤ 4 bar", "With Vi control and pc − p0 ≤ 4 bar"], "p_oil ≥ p0 + 4.5 bar"],
        ] },
    ],
  },
  {
    id: "gea-start", group: "screw", icon: "list-checks",
    title: ["Khởi động lần đầu & điều kiện khởi động (dòng M)", "Initial start & starting conditions (M series)"],
    src: SRC_PI,
    blocks: [
      { type: "checklist", id: "gea-start", groups: [
        { title: ["Trước khi chạy lần đầu", "Before first start"], items: [
          ["Máy được người có chuyên môn kiểm tra", "Checked by a specialist"],
          ["Kiểm tra chiều quay motor khi đã tháo khớp nối", "Motor rotation checked with coupling removed"],
          ["Quay tay trục máy (motor ngắt điện, đã lắp khớp nối) để thử", "Turn shaft by hand (motor isolated, coupling fitted)"],
          ["Thử áp lực theo sổ tay lắp đặt – bảo dưỡng", "Pressure test per installation & maintenance manual"],
          ["Thử chân không theo sổ tay", "Vacuum test per manual"],
          ["Đủ phần cơ và điện, đấu nối hoàn chỉnh", "Mechanically and electrically complete"],
          ["Đối chiếu sơ đồ P&I trên nhãn máy, đủ các môi chất cấp vào", "All media connected, P&I on nameplate checked"],
          ["Mở các van chặn tay theo sơ đồ P&I của cụm máy", "Manual shut-off valves opened per package P&I"],
          ["Dầu đã hoà đủ môi chất trước khi chạy (dầu chưa hoà quá đặc làm hỏng ổ)", "Oil mixed with refrigerant before start (unmixed oil damages bearings)"],
          ["Nhiệt độ dầu trước máy ≥ 18 °C", "Oil temperature upstream ≥ 18 °C"],
        ] },
      ] },
      { type: "table",
        head: [["Khi khởi động", "At start-up"], ["Yêu cầu", "Requirement"]],
        rows: [
          [["Vị trí con trượt", "Slide position"], ["Về MIN: tín hiệu 4–5 mA (0–6 %); sau 180 s chưa đạt thì cho phép 15 mA (0–70 %)", "MIN: 4–5 mA (0–6 %); after 180 s allow 15 mA (0–70 %)"]],
          [["Kiểu S", "Design S"], ["Nhả điều chỉnh Vi tự động 20 s sau khi đạt tốc độ khởi động", "Release automatic Vi 20 s after reaching start speed"]],
          [["Không bơm dầu", "Without oil pump"], ["Bỏ qua áp dầu 20 s đầu; 120 s tiếp theo p_oil − p0 > 0,5 bar (dưới mức này quá 20 s → dừng); sau đó > 2 bar (dưới quá 20 s → dừng)",
                                                 "Ignore oil pressure for 20 s; next 120 s p_oil − p0 > 0.5 bar (trip if below > 20 s); then > 2 bar (trip if below > 20 s)"]],
          [["Có bơm dầu", "With oil pump"], ["Trong 15 s: p_oil > p0 + 2 bar và p_oil ≥ pc + 0,5 bar", "Within 15 s: p_oil > p0 + 2 bar and p_oil ≥ pc + 0.5 bar"]],
        ] },
      { type: "table",
        head: [["Dừng / chạy lại", "Stop / restart"], ["Yêu cầu", "Requirement"]],
        rows: [
          [["Trước khi dừng", "Before stopping"], ["Đưa con trượt về MIN", "Move slide to MIN"]],
          [["Bơm dầu ngoài", "External oil pump"], ["Dừng cùng lúc với motor", "Stops together with the motor"]],
          [["Biến tần", "Frequency converter"], ["Cài kiểu dừng 'Free wheel / tự quay chậm dần'", "Set stop mode to 'Free wheel'"]],
          [["Khoảng cách giữa 2 lần khởi động", "Start-to-start"], ["≥ 600 s (hoặc theo hãng motor nếu lớn hơn)", "≥ 600 s (or motor maker's value if higher)"]],
          [["Nghỉ bắt buộc sau khi dừng", "Stop-to-start"], "≥ 10 s"],
        ] },
    ],
  },
  {
    id: "gea-oil", group: "screw", icon: "droplets",
    title: ["Chọn dầu lạnh cho máy trục vít GEA", "Choosing refrigeration oil (GEA screw)"],
    src: SRC_PI,
    blocks: [
      { type: "alert", tone: "info", text: ["Danh sách dầu được duyệt luôn lấy bản mới nhất từ GEA. Máy giao không có dầu.", "Get the current approved oil list from GEA. Compressors ship without oil."] },
      { type: "table",
        head: [["Gốc dầu", "Base oil"], ["Dùng cho", "For"]],
        rows: [
          [["M, M* — dầu khoáng", "M, M* — mineral"], "NH3, R22"],
          ["PAO — polyalphaolefin", "NH3, CO2 (R744), R290, R1270"],
          [["AB — alkyl benzene", "AB — alkyl benzene"], "NH3, R22"],
          ["PAG — polyglycol", ["NH3, khí thiên nhiên, hydrocarbon, R290, R1270", "NH3, natural gas, hydrocarbons, R290, R1270"]],
          [["E — ester (POE)", "E — ester (POE)"], "R22, R404A, R134a, R507, CO2, R410A, R407C"],
        ] },
      { type: "list", items: [
        ["Độ nhớt tại cửa vào máy 7–70 cSt (XG, XH ≥ 15 cSt), đã tính phần môi chất hoà tan vào dầu.", "Viscosity at compressor inlet 7–70 cSt (XG, XH ≥ 15 cSt), allowing for dissolved refrigerant."],
        ["NH3 hầu như không hoà tan với dầu nên dầu luôn bị cuốn theo — cần tách dầu tốt.", "NH3 barely dissolves in oil, so oil is always carried — efficient separation needed."],
        ["Đổi từ dầu khoáng sang AB: AB tẩy rửa mạnh hơn nên lọc dầu bẩn nhanh sau khi thay; AB dễ tạo bọt hơn.", "Switching mineral → AB: AB cleans more so filters clog faster after the change; AB foams more."],
        ["PAO chịu nhiệt tốt, hợp máy có nhiệt độ nén cao (bơm nhiệt), điểm chớp cháy cao nên ít cuốn dầu.", "PAO is thermally stable, suits high discharge temps (heat pumps); high flash point, low carry-over."],
      ] },
    ],
  },
  {
    id: "gea-storage", group: "screw", icon: "package",
    title: ["Bảo quản máy nén trước & sau khi lắp", "Storing the compressor before & after installation"],
    src: SRC_PI,
    blocks: [
      { type: "list", items: [
        ["Máy giao không dầu, nạp nitơ khô 0,5 bar (độ ẩm < 300 ppm). Để nơi khô, đặt đúng tư thế vận hành (chân xuống) trên pallet phẳng.", "Shipped without oil, dry N₂ at 0.5 bar (< 300 ppm moisture). Store dry, feet down on a level pallet."],
        ["Mỗi 4 tuần quay trục/khớp nối bằng tay (tài liệu ghi “four to five of a shaft turn”).", "Every 4 weeks turn the shaft/coupling by hand (“four to five of a shaft turn”)."],
        ["Lưu kho quá 16 tuần: kiểm tra, ghi lại và bổ sung nitơ mỗi 16 tuần. Nếu máy đã bị mở: nạp lại nitơ khô 0,5 bar.", "Over 16 weeks: check, record and top up N₂ every 16 weeks. If opened: refill with dry N₂ at 0.5 bar."],
        ["Để lâu, phớt trục có thể dính vào trục: trước khi chạy bắt buộc tháo, vệ sinh, bôi nhẹ mỡ và lắp lại phớt trục.", "Long storage may stick the shaft seal: before start-up the seal must be removed, cleaned, lightly greased and refitted."],
        ["Lưu kho quá 6 tháng trước khi đưa vào dùng: tháo kiểm tra phớt trục và thay O-ring của phớt.", "Over 6 months before service: dismantle and check the seal, replace its O-rings."],
        ["Sau khi chạy, nếu ngừng hơn 1 tuần: đóng van chặn hút và đẩy của cụm máy, mỗi 4 tuần quay trục bằng tay.", "After commissioning, if stopped > 1 week: close unit suction and discharge valves, turn the shaft every 4 weeks."],
      ] },
      { type: "alert", tone: "warn", text: ["Không làm đúng quy định bảo quản có thể mất bảo hành.", "Not following the storage rules voids the warranty."] },
    ],
  },

  // ===================== PISTON =====================
  {
    id: "gea-v", group: "piston", icon: "cog",
    title: ["Máy nén piston GEA Grasso V Series", "GEA Grasso V Series piston compressors"],
    src: "Brochure GEA Grasso V Series — Piston compressors for industrial refrigeration",
    blocks: [
      { type: "table",
        head: [["Model 1 cấp", "Single-stage"], ["Thể tích quét (m³/h)", "Swept vol. (m³/h)"], ["Số xi lanh", "Cylinders"], ["Tốc độ (rpm)", "Speed (rpm)"], ["NH3 −10/+35 °C (kW)", "NH3 −10/+35 °C (kW)"], ["NH3 0/+40 °C (kW)", "NH3 0/+40 °C (kW)"], ["Khối lượng (kg)", "Weight (kg)"]],
        rows: [
          ["V 300", "290", "4", "1500", "155", "237", "575"],
          ["V 450", "435", "6", "1500", "233", "355", "751"],
          ["V 600", "580", "8", "1500", "310", "474", "1042"],
          ["V 700", "637", "4", "1200", "367", "549", "794"],
          ["V 1100", "955", "6", "1200", "550", "823", "1054"],
          ["V 1400", "1274", "8", "1200", "734", "1098", "1495"],
          ["V 1800", "1592", "10", "1200", "917", "1372", "1725"],
        ] },
      { type: "table",
        head: [["Model 2 cấp", "Two-stage"], ["Thể tích quét (m³/h)", "Swept vol. (m³/h)"], ["Xi lanh thấp/cao", "Cyl. low/high"], ["Tốc độ (rpm)", "Speed (rpm)"], ["NH3 −35/+35 °C (kW)", "NH3 −35/+35 °C (kW)"], ["NH3 −40/+35 °C (kW)", "NH3 −40/+35 °C (kW)"], ["Khối lượng (kg)", "Weight (kg)"]],
        rows: [
          ["V 300T", "217", "3/1", "1500", "45", "34", "590"],
          ["V 450T", "290", "4/2", "1500", "67", "52", "769"],
          ["V 600T", "435", "6/2", "1500", "90", "68", "1062"],
          ["V 700T", "478", "3/1", "1200", "108", "85", "814"],
          ["V 1100T", "637", "4/2", "1200", "157", "123", "1077"],
          ["V 1400T", "955", "6/2", "1200", "217", "170", "1520"],
          ["V 1800T", "1114", "7/3", "1200", "262", "203", "1755"],
        ],
        note: ["Thể tích quét tính theo xi lanh tầm thấp. Công suất: quá lạnh 0 K, quá nhiệt 2 K; máy 2 cấp tính với bình trung gian kiểu hở.", "Swept volume of low-stage cylinders. Capacity at 0 K subcooling, 2 K superheat; two-stage with open flash intercooler."] },
      { type: "list", items: [
        ["Bậc công suất theo từng cặp 2 xi lanh; 2 cỡ đường kính × hành trình để phủ dải thể tích không chồng lấn.", "Capacity steps of two cylinders; two bore × stroke sizes cover the range without overlap."],
        ["Lượng dầu cuốn theo rất thấp — một số ứng dụng có thể không cần bình tách dầu.", "Very low oil carry-over — some applications can omit the oil separator."],
        ["Lọc dầu dạng vặn (screw-on) dung tích lớn, đặt ngoài; toàn bộ lưu lượng bơm dầu đi qua phớt trục để làm mát.", "Large external screw-on oil filter; full oil pump flow over the shaft seal for cooling."],
      ] },
    ],
  },

  // ===================== CHUNG =====================
  {
    id: "gea-package", group: "common", icon: "factory",
    title: ["Cụm máy nén trục vít GEA (package)", "GEA screw compressor packages"],
    src: SRC_BRO,
    blocks: [
      { type: "table",
        head: [["Dòng cụm máy", "Package series"], ["Phạm vi (R717, −10/+35 °C, 2950 rpm)", "Range (R717, −10/+35 °C, 2950 rpm)"]],
        rows: [
          ["GEA Grasso M", ["8 model, 140–569 kW; có biến tần 1000–4500 rpm lên đến 879 kW", "8 models, 140–569 kW; with VFD 1000–4500 rpm up to 879 kW"]],
          ["GEA Grasso SP1", ["16 model, 229–7.722 kW (1 cấp)", "16 models, 229–7,722 kW (single-stage)"]],
          ["SP1 horizontal", ["9 model đầu (529–2.212 kW), bình tách dầu nằm ngang, gọn hơn 15–20 %", "First 9 models (529–2,212 kW), horizontal separator, 15–20 % smaller footprint"]],
        ] },
      { type: "list", items: [
        ["Bình tách dầu 3 cấp: dầu cuốn theo tối đa 5 ppm, lượng dầu nạp ít.", "3-stage oil separator: max. 5 ppm carry-over, low oil charge."],
        ["Oil Management Center (OMC): gom chức năng dầu vào một khối, ít điểm rò, lọc có van đóng để thay dễ.", "Oil Management Center (OMC): oil functions in one block, fewer leak points, closable filter."],
        ["Suction Filter Combination: van một chiều hút đóng mở bằng áp suất gas, không rung lạch cạch khi lưu lượng nhỏ, tổn thất áp thấp.", "Suction filter combination: gas-operated check valve, no chatter at low flow, low pressure loss."],
        ["Motor lắp mặt bích (dòng M): ít rung, không cần căn chỉnh đồng trục trên cụm máy.", "Flanged motor (M series): low vibration, no alignment on the package."],
        ["Chuỗi an toàn 5 bước chống quá áp.", "5-step safety chain against overpressure."],
      ] },
    ],
  },
  {
    id: "gea-omni", group: "common", icon: "cog",
    title: ["Bộ điều khiển GEA Omni", "GEA Omni control panel"],
    src: SRC_BRO,
    blocks: [
      { type: "list", items: [
        ["Màn hình cảm ứng 15,6\" độ phân giải 1366 × 768.", "15.6\" touch display, 1366 × 768."],
        ["Truy cập từ xa qua GEA OmniLink; lưu toàn bộ lịch sử dữ liệu bằng GEA OmniHistorian.", "Remote access via GEA OmniLink; full data history via GEA OmniHistorian."],
        ["Modbus TCP Ethernet cấu hình được, hỗ trợ các giao thức thông dụng khác.", "Configurable Modbus TCP Ethernet, other common protocols supported."],
        ["Smart sequencer: điều phối nhiều cụm máy trong nhà máy để chạy hiệu quả.", "Smart sequencer for efficient multi-package plant control."],
      ] },
    ],
  },
];

// GEA chưa có tài liệu nêu chu kỳ bảo trì theo giờ → không có máy tính mốc bảo trì.
const HB_MAINT = {};
