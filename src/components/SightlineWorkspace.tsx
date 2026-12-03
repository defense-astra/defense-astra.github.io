import { useEffect, useRef, useState } from "react";
import { publicPath } from "../publicPath";
import "./SightlineWorkspace.css";

function studioUrl(vehicle: string | null) {
  const query = new URLSearchParams({ v: "20261203-model-review" });
  if (vehicle) query.set("vehicle", vehicle);
  return publicPath("sightline-app/index.html?" + query);
}

export function SightlineWorkspace() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [incoming] = useState(() => new URLSearchParams(window.location.search).get("vehicle"));
  const [selected, setSelected] = useState(incoming);
  useEffect(() => {
    function onSelection(event: MessageEvent) {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return;
      const data = event.data;
      if (data?.type !== "vehicle-lab-selection" || typeof data.vehicle !== "string" || !/^[a-z0-9-]+$/.test(data.vehicle)) return;
      setSelected(data.vehicle);
      if (data.userSelected && /\/sightline\/?$/.test(window.location.pathname)) {
        const url = new URL(window.location.href);
        url.searchParams.set("vehicle", data.vehicle);
        window.history.replaceState(window.history.state, "", url);
      }
    }
    window.addEventListener("message", onSelection);
    return () => window.removeEventListener("message", onSelection);
  }, []);
  return (
    <section className="sightline-workspace" aria-labelledby="sightline-title">
      <div className="sightline-heading">
        <div>
          <p className="eyebrow">VEHICLE LAB</p>
          <h2 id="sightline-title">시야각·길이 검토</h2>
          <p>차량 사진에 축척을 설정해 각도·길이·지상고를 측정하고, 공개 차량 제원을 기준으로 비교하고 측정 결과를 PDF로 저장합니다.</p>
        </div>
        <a className="sightline-open" href={studioUrl(selected)} target="_blank" rel="noopener noreferrer">크게 열기 ↗</a>
      </div>
      <p className="sightline-note">사진 기반 추정값입니다. 실제 시야각·공인 제원과 구분해 사용하세요. 기존 앱의 기록은 프로젝트 JSON으로 가져올 수 있습니다.</p>
      <iframe ref={frame} className="sightline-frame" src={studioUrl(incoming)} title="차량 제원·시야각 검토 스튜디오" />
    </section>
  );
}
