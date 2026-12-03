# V8 장비 외형

`blender/exteriors/{equipmentId}.blend`에는 편집 가능한 차체·주행장치·외부 부속과 선택형 상부 외형이 있다. 기본 구성으로 열리며, 다른 상부 외형은 Outliner에서 선택해 표시할 수 있다.

`public/models/{equipmentId}/vehicle.glb`는 해당 장비의 모든 구성을 담은 뷰어용 파일이다. 각 최상위 노드의 사용자 속성 `assembly`와 상부 노드의 `configuration`이 장비 선택 메뉴와 연결된다. 웹앱의 **3D 모델 저장**은 현재 선택한 구성 하나와 출처 정보를 내보낸다.

재생성하려면 저장소 루트에서 `npm ci`, `node --import tsx scripts/blender-inputs.mjs`, `blender -b --factory-startup --python-exit-code 1 --python scripts/model-exteriors.py` 순으로 실행한다. 마지막 명령에 `-- boxer`와 같이 차종 ID를 덧붙이면 해당 파일만 다시 만든다. Blender 4.5 LTS에서 검증했다.
