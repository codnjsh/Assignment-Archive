# Assignment 4. Idea Market — MiKARAoke

> 음악을 검색하면 가사를 불러와 폰트·색·모션을 직접 꾸미고 영상으로 저장하는 타이포그래픽 리릭 비디오 커스터마이저 아이디어

## 아이디어 소개

**MiKARAoke**는 *Typographic Lyric Video Customizer*, 즉 사용자가 직접 꾸미는 타이포그래픽 리릭 비디오 제작 도구이다. 음악을 검색해 가사와 음원을 불러온 뒤, 가사의 디자인과 모션을 원하는 대로 커스터마이징하고, 미리보기로 확인·수정한 다음 최종 영상으로 저장할 수 있도록 구상했다.

![표지](images/cover.jpg)

## Main Functions

| # | 기능 | 사용 예정 기술 |
|:---:|---|---|
| 1 | 음악 검색 | p5.js `createInput()`, `createButton()`, `createSelect()`, `createDiv()` / `createElement()` 등 · JavaScript `fetch()` |
| 2 | 가사 및 음원 불러오기 | LRCLIB API `syncedLyrics` · p5.js `createFileInput()` · YouTube IFrame Player API |
| 3 | 디자인 커스터마이징 | p5.js `textFont()`, `textSize()`, `textStyle()`, `image()`, `createColorPicker()`, `createSelect()`, `createRadio()`, `textToPoints()` 등 |
| 4 | 가사 모션 커스터마이징 | p5.js `translate()`, `rotate()`, `scale()`, `createSlider()`, `createRadio()`, `getLevel()`, `analyze()`, `waveform()` 등 |
| 5 | 미리보기 및 수정 | p5.js `input()`, `changed()`, `createButton()`, `mousePressed()`, `play()`, `pause()`, `stop()`, `jump()`, `reset()` 등 |
| 6 | 최종 비디오 재생 및 저장 | JavaScript `MediaRecorder`, `Blob` 등 |

![Main functions](images/slide3.jpg)

## Reference

- [Haiku — David Braziel (p5.js sketch)](https://p5js.org/sketches/2690405/)
- [Jitter](https://help.jitter.video/en)
