import { ClientOnly } from "@tanstack/react-router";
import {
  DoorClosed,
  DoorOpen,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";

import type { Door } from "@/lib/doors";

const DoorScene = lazy(() => import("./DoorScene"));

/** Phones or browsers without 3D support still get the photo. */
class SceneBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function Control({
  label,
  onClick,
  pressed,
  children,
}: {
  label: string;
  onClick: () => void;
  pressed?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      {...(pressed === undefined ? {} : { "aria-pressed": pressed })}
      onClick={onClick}
      className="grid size-11 place-items-center rounded-sm text-ink-foreground transition-colors hover:bg-ink-border aria-pressed:text-primary [&_svg]:size-5"
    >
      {children}
    </button>
  );
}

export function DoorViewer({ door, className = "" }: { door: Door; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const readout = useRef<HTMLOutputElement>(null);
  const angle = useRef(-28);
  const lastX = useRef<number | null>(null);
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setSpinning(true);
    if (!box.current) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry?.isIntersecting ?? false),
    );
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  const showAngle = useCallback((degrees: number) => {
    const value = String(((Math.round(degrees) % 360) + 360) % 360);
    if (slider.current && slider.current.value !== value) slider.current.value = value;
    if (readout.current) readout.current.textContent = `${value}°`;
  }, []);
  const markReady = useCallback(() => setReady(true), []);

  const turn = (degrees: number) => {
    setSpinning(false);
    angle.current += degrees;
  };

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    lastX.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
    setSpinning(false);
  };
  const drag = (event: PointerEvent<HTMLDivElement>) => {
    if (lastX.current === null) return;
    angle.current += (event.clientX - lastX.current) * 0.55;
    lastX.current = event.clientX;
  };
  const endDrag = () => {
    lastX.current = null;
  };

  const photo = (
    <img
      src={door.image}
      alt={`باب ${door.name}`}
      width={896}
      height={1120}
      className="mx-auto h-full w-auto object-contain"
    />
  );

  return (
    <div ref={box} className={`stage-glow flex flex-col ${className}`}>
      <div
        data-testid="door-stage"
        data-scene-ready={ready}
        className="relative min-h-0 flex-1 cursor-grab touch-pan-y select-none active:cursor-grabbing"
        onPointerDown={startDrag}
        onPointerMove={drag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div className="absolute inset-0">
          <ClientOnly fallback={null}>
            <SceneBoundary fallback={photo}>
              <Suspense fallback={null}>
                <DoorScene
                  door={door}
                  open={open}
                  zoom={zoom}
                  spinning={spinning}
                  visible={visible}
                  angle={angle}
                  onAngle={showAngle}
                  onReady={markReady}
                />
              </Suspense>
            </SceneBoundary>
          </ClientOnly>
        </div>
        {!ready && (
          <p className="pointer-events-none absolute inset-x-0 bottom-6 text-center text-sm text-ink-muted">
            جاري تجهيز الباب…
          </p>
        )}
      </div>

      <div className="border-t border-ink-border bg-ink px-4 py-3">
        <div className="flex items-center gap-4" dir="ltr">
          <input
            ref={slider}
            type="range"
            min={0}
            max={359}
            defaultValue={332}
            aria-label="زاوية الباب"
            className="h-11 min-w-0 flex-1 accent-primary"
            onChange={(event) => {
              setSpinning(false);
              angle.current = Number(event.target.value);
            }}
          />
          <output ref={readout} className="w-12 text-end text-sm text-ink-foreground tabular-nums">
            332°
          </output>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="flex h-11 items-center gap-2 rounded-sm bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            {open ? (
              <DoorClosed className="size-5" aria-hidden />
            ) : (
              <DoorOpen className="size-5" aria-hidden />
            )}
            {open ? "سكّر الباب" : "افتح الباب"}
          </button>
          <div className="flex" dir="ltr">
            <Control label="لف لليسار" onClick={() => turn(-45)}>
              <RotateCcw />
            </Control>
            <Control
              label={spinning ? "إيقاف الدوران" : "تشغيل الدوران"}
              onClick={() => setSpinning(!spinning)}
            >
              {spinning ? <Pause /> : <Play />}
            </Control>
            <Control label="لف لليمين" onClick={() => turn(45)}>
              <RotateCw />
            </Control>
            <Control label="تقريب" pressed={zoom} onClick={() => setZoom(!zoom)}>
              {zoom ? <ZoomOut /> : <ZoomIn />}
            </Control>
          </div>
        </div>
      </div>
    </div>
  );
}
