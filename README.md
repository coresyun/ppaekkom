# 빼꼼

맥북 노치에서 음악, 소리, 캘린더, 메모, 파일 서랍, Wi-Fi를 여는 맥 앱이에요.

- 홈페이지: https://coresyun.github.io/ppaekkom/
- 내려받기: [Ppaekkom.dmg](https://github.com/coresyun/ppaekkom/releases/latest/download/Ppaekkom.dmg)

## 필요 환경

- macOS 14 이상, Apple Silicon 맥과 Intel 맥
- 유리 효과는 macOS 26 이상에서만 나와요.

## 설치

1. Ppaekkom.dmg를 열고 빼꼼을 Applications 폴더로 끌어다 놓아요.
2. 처음 열 때 "확인되지 않은 개발자" 경고가 나오면 시스템 설정 > 개인정보 보호 및 보안에서 "그래도 열기"를 눌러요. 그래도 안 열리면 터미널에서 `xattr -cr /Applications/빼꼼.app` 을 실행해요.
3. 앱이 묻는 권한 가운데 쓰는 기능만 허용하면 돼요.

앱은 스스로 업데이트하지 않아요. 새 버전은 새 파일을 받아 다시 설치해요.

## 소스와 라이선스

- [boring.notch](https://github.com/TheBoredTeam/boring.notch)(The Bored Team, GPL-3.0)를 고친 버전이고, 같은 GPL-3.0 라이선스를 따라요.
- 고친 소스 코드는 릴리스에 함께 올린 `Ppaekkom-source.zip`에 있어요.
- 홈페이지 아이콘은 Framework7 Icons(MIT)를 썼어요.
