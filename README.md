# instagram-account-guide

인스타그램 계정 세팅 방법 HTML 안내자료를 GitHub Pages로 배포하기 위한 정적 사이트 저장소입니다.

## Repository Structure

```text
instagram-account-guide/
├─ index.html
├─ assets/
│  └─ .gitkeep
├─ .nojekyll
└─ README.md
```

- `index.html`: GitHub Pages에서 바로 열릴 메인 안내자료입니다.
- `assets/`: 추후 이미지, CSS, JS 같은 정적 파일을 분리할 때 사용하는 폴더입니다.
- `.nojekyll`: GitHub Pages가 Jekyll 빌드를 시도하지 않도록 하는 파일입니다.

현재 HTML의 이미지는 `data:image/...;base64` 형식으로 문서 안에 내장되어 있어 별도 이미지 파일이 필요하지 않습니다.

## GitHub Pages Setup

1. GitHub에서 `instagram-account-guide` 저장소를 생성합니다.
2. 이 폴더의 파일을 저장소 루트에 업로드하거나 `main` 브랜치로 push합니다.
3. GitHub 저장소에서 `Settings` > `Pages`로 이동합니다.
4. `Build and deployment`의 `Source`를 `Deploy from a branch`로 선택합니다.
5. `Branch`를 `main`, 폴더를 `/ (root)`로 선택한 뒤 `Save`합니다.
6. 배포가 완료되면 아래 주소로 접속합니다.

```text
https://minalisa2826.github.io/instagram-account-guide/
```

## Deployment Checklist

- `index.html`이 저장소 루트에 있는지 확인
- GitHub Pages Source가 `main` / `/ (root)`인지 확인
- 배포 주소에서 페이지가 열리는지 확인
- 로고와 본문 이미지가 깨지지 않는지 확인
- 상단 또는 버튼 링크가 새 주소로 이동하는지 확인
- 모바일 화면에서 레이아웃이 기존처럼 보이는지 확인
- GitHub Pages 반영까지 1-5분 정도 기다린 뒤 새로고침
