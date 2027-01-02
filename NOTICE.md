# Nguồn và giấy phép / Sources and licences

Celestial Azimuth © 2026 Khang Dang, giấy phép MIT, xem [LICENSE](LICENSE).
Celestial Azimuth © 2026 Khang Dang, MIT License, see [LICENSE](LICENSE).

## Mã phỏng theo / Adapted code

Danh sách gợi ý khi tìm thiên thể (`#starList` trong `index.html`) / Body search suggestions:
Lucian UX/UI Prompt #429, https://lucianlabs.dev/uxui-prompt/#429

```text
MIT License

Copyright (c) 2026 Seokwoooo

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Thuật toán và số liệu / Algorithms and data

- Jean Meeus, *Astronomical Algorithms*, 2nd ed.: giờ sao, tuế sai, chương động, Mặt Trời, Mặt Trăng / sidereal time, precession, nutation, Sun, Moon.
- Paul Schlyter, *How to compute planetary positions*: Venus, Mars, Jupiter, Saturn.
- Wikidata (số liệu gốc / original data: Hipparcos, SIMBAD): tọa độ và chuyển động riêng của sao / star positions and proper motions. Acrux (độ sáng / magnitude) và Fomalhaut: Hipparcos. Adhara: Wikipedia, *Epsilon Canis Majoris*.

## Số liệu đối chiếu / Test data

- Bowditch, *The American Practical Navigator*, chương / chapter *Azimuths and Amplitudes*: ví dụ Amplitude và số sửa visible horizon / Amplitude example and visible horizon correction (`test.js`).
- JPL Horizons, USNO và các ví dụ trong sách Meeus / and worked examples from Meeus (`test.js`).

## Giới hạn sai số la bàn / Compass error limits

- Gyro: IMO Res. A.424(XI), Annex, 5.1.2.
- La bàn từ / Magnetic compass: RightShip RISQ 3.0, câu / question 3.13. Chưa đối chiếu với bản gốc / Not checked against the original.

App không thay cho Nautical Almanac và quy trình của tàu.
This app does not replace the Nautical Almanac or the ship's procedures.
