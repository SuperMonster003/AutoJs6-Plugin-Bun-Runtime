Bun Runtime은 AutoJs6가 Bun 1.4.0 엔진으로 JavaScript와 TypeScript를 실행하게 합니다. `"bun";`으로 시작하는 파일은 이 플러그인의 별도 프로세스에서 실행되며, TypeScript는 컴파일 없이 실행되고 `fetch` 등 Bun 내장 API를 바로 사용할 수 있습니다. 스크립트는 호스트 클라이언트를 통해 허용된 AutoJs6 기능도 호출할 수 있습니다.

### 시작하기

1. AutoJs6 플러그인 센터에서 이 플러그인이 활성화되어 있는지 확인합니다.
2. JavaScript 또는 TypeScript 파일의 첫 줄에 `"bun";`만 쓰고 AutoJs6에서 평소처럼 파일을 실행합니다.
3. 스크립트가 AutoJs6 기능 (예: 화면 캡처, 파일, 접근성) 을 사용해야 하면 플러그인 센터에서 이 플러그인의 설정을 열고 "Bun 기능 브리지"에서 해당 스위치를 켭니다.

### 주요 기능

- **Bun 엔진**: 공식 Bun 1.4.0 Android 실행 파일을 사용하며 최신 JavaScript, TypeScript와 Bun 내장 API를 지원합니다.
- **AutoJs6 기능**: 호스트 클라이언트를 통해 toast, 이미지와 화면 캡처, 화면 녹화, 파일과 저장소, 접근성, 클립보드 등 AutoJs6 기능을 사용하며, 각 기능은 "Bun 기능 브리지"에서 따로 허용합니다.
- **별도 프로세스**: 각 스크립트는 이 플러그인 자체 프로세스에서 실행되며 언제든 중지할 수 있고, 시간이 초과되면 자동으로 끝나며, 오류가 AutoJs6에 영향을 주지 않습니다.

### 스크립트에서 사용하기

첫 줄의 `"bun";`은 이 플러그인이 파일을 실행한다는 뜻이며, TypeScript 파일도 마찬가지입니다:

```js
"bun";

console.log(`Bun ${Bun.version}`, process.platform);
const hash = new Bun.CryptoHasher("sha256").update("AutoJs6").digest("hex");
console.log(hash);
```

AutoJs6 기능을 사용하려면 환경 변수가 알려 주는 경로에서 호스트 클라이언트를 불러옵니다. 호출은 Promise를 반환하며 해당 기능이 "Bun 기능 브리지"에서 켜져 있어야 합니다:

```js
"bun";

const sdk = await import(process.env.AUTOJS6_HOST_CLIENT_MODULE);
const host = await sdk.createHostClient();

console.log(host.capabilities);
await host.toast("Hello from Bun");
```

- Bun 스크립트에는 AutoJs6 전역 함수 (예: `click()`, `images`) 가 없습니다. 항상 `host`를 통해 호출하고, 필요하면 `host.hasCapability(name)`로 기능을 사용할 수 있는지 먼저 확인합니다.
- 이 플러그인은 기기에서 npm 의존성을 설치하지 않습니다. 서드파티 라이브러리가 필요하면 먼저 컴퓨터에서 `bun build`로 스크립트와 순수 JavaScript 의존성을 하나의 파일로 묶으십시오.

### 요구 사항

- Android 13 이상, AutoJs6 6.8.0 이상. arm64-v8a와 x86_64 기기를 지원합니다.
- pdf, xlsx, camera 등의 기능은 AutoJs6 6.8.1 이상이 필요하며, 일부는 해당 기능을 제공하는 플러그인도 설치해야 합니다.
- 화면 캡처, 녹음, 접근성 등의 기능은 "Bun 기능 브리지"의 스위치 외에 해당 Android 권한도 필요합니다.
- Android 17 이상에서는 이 플러그인을 활성화하기 전에 "로컬 네트워크 접근" 안내에서 이 플러그인에 주변 기기를 허용해야 합니다.

### 자주 묻는 질문

**스크립트에서 `host` 호출이 거부되는 이유**

해당 기능이 "Bun 기능 브리지"에서 켜져 있지 않거나 설치된 AutoJs6가 지원하지 않습니다. 켠 뒤에는 다음 실행부터 적용됩니다.

**프로젝트의 다른 파일을 가져올 수 있는지 여부**

가능합니다. 스크립트가 `project.json` 또는 `package.json`이 있는 프로젝트에 있으면 상대 경로로 프로젝트 안의 파일을 가져올 수 있습니다. 단독 스크립트 파일은 그 파일만 전송됩니다.

**실행 오류 처리**

- Bun Runtime이 활성화되거나 사용 설정되지 않았다면 AutoJs6의 플러그인 센터에서 플러그인을 승인하고 사용 설정하세요. 호스트에 활성화 작업이 표시되면 실행하세요.
- 공식 플러그인은 Android 13 (API 33) 이상이 필요합니다. Android 9부터 12L까지는 실행할 수 없습니다. 매니페스트 요구 사항을 낮춰도 런타임이 호환되지는 않습니다.
- `TIMEOUT`: Bun 실행 시간이 초과되었습니다. 작업을 줄이거나 허용된 범위 내에서 실행 제한 시간을 조정하세요.
- `OUTPUT_LIMIT`: Bun 출력이 설정된 바이트 제한을 초과했습니다. stdout과 stderr 출력을 줄인 후 스크립트를 다시 실행하세요.
- `RUNTIME_UNAVAILABLE`: Bun Runtime을 사용할 수 없습니다. 기기 호환성을 확인하고 파일이 불완전하면 플러그인을 다시 설치하세요.

호스트 클라이언트의 모든 기능은 [AutoJs6 문서 > 런타임 API (Runtime APIs)](https://supermonster003.github.io/AutoJs6-Documentation/#/runtimeApis)를, 그 밖의 정보는 [프로젝트 페이지](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime)를 참고하십시오.
