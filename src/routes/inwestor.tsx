import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type PointerEvent } from "react";

import { useStageScale } from "../components/home/use-scroll-scenes";
import {
  IconArrowUpRight,
  IconCalendarDue,
  IconCheck,
  IconCheckbox,
  IconChevronDown,
  IconCursor,
  IconEye,
  IconFileText,
  IconFolder,
  IconHome,
  IconLock,
  IconPlus,
  IconProductFlips,
  IconProductInvestor,
  IconSearch,
} from "../components/icons";
import { SiteFooter } from "../components/site-footer";
import { SiteNav } from "../components/site-nav";
import { useEvenSteps } from "../hooks/use-even-steps";
import { useReveal } from "../hooks/use-reveal";
import { pageHead } from "../lib/seo";
import { flag, inView, prefersReducedMotion } from "../lib/ui";
import pageCss from "../styles/pages/inwestor.css?url";

export const Route = createFileRoute("/inwestor")({
  head: () =>
    pageHead({
      path: "/inwestor",
      title: "Estats Inwestor | Inwestowanie we flipy pod kontrolą",
      description:
        "Wkład, zysk i terminy wypłat z każdego flipa w jednym panelu. Widzisz te same liczby co flipper - prosto z aplikacji, w której prowadzi flip.",
      crumb: "Inwestor",
      stylesheet: pageCss,
    }),
  component: InvestorPage,
});

function InvestorPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const liveRef = useRef<HTMLDivElement>(null);
  const howRef = useRef<HTMLElement>(null);
  const howListRef = useRef<HTMLDivElement>(null);
  useReveal(rootRef);
  useStageScale(stageRef);

  // The four views of the investor's app in the hero
  const [tab, setTab] = useState(0);
  const [tabSwitched, setTabSwitched] = useState(false);
  // The live scenes: the leaving one fades out before the next comes in
  const [scene, setScene] = useState(0);
  const [sceneLeaving, setSceneLeaving] = useState(false);
  // "Jak to działa": six steps, walked by the clock or, on a page that scrolls, by the scroll
  const [step, setStep] = useState(0);
  const [pinned, setPinned] = useState(false);
  // Each part plays only while on screen; off screen its animations pause
  const [visible, setVisible] = useState({ stage: true, live: false, how: false });
  const { stage: stageVisible, live: liveVisible, how: howVisible } = visible;

  const clock = useRef({
    tab: 0,
    live: 0,
    how: 0,
    autoTab: true,
    autoLive: true,
    autoHow: true,
    holdTab: 0,
    holdLive: 0,
    holdHow: 0,
    pinned: false,
    leaveTimer: undefined as ReturnType<typeof setTimeout> | undefined,
  });
  const currentScene = useRef(scene);
  currentScene.current = scene;

  // One clock for the three self-playing parts; one picked by hand holds for a while
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const c = clock.current;
    const seen = { stage: true, live: false, how: false };
    const timer = setInterval(() => {
      const stage = inView(stageRef.current, 0.96);
      const live = inView(liveRef.current, 0.74);
      const how = inView(howRef.current, 0.86);
      if (stage !== seen.stage || live !== seen.live || how !== seen.how) {
        Object.assign(seen, { stage, live, how });
        setVisible({ stage, live, how });
      }
      const now = Date.now();

      if (!c.autoTab && c.holdTab && now > c.holdTab)
        Object.assign(c, { autoTab: true, holdTab: 0, tab: 0 });
      if (c.autoTab && stage) {
        c.tab += 100;
        if (c.tab >= 8000) {
          c.tab = 0;
          setTab((t) => (t + 1) % 4);
          setTabSwitched(true);
        }
      }

      if (!c.autoLive && c.holdLive && now > c.holdLive)
        Object.assign(c, { autoLive: true, holdLive: 0, live: 7000 });
      if (c.autoLive && live) {
        c.live += 100;
        if (c.live >= 6700 && c.live < 7000) setSceneLeaving(true);
        if (c.live >= 7000) {
          c.live = 0;
          setScene((s) => (s + 1) % 3);
          setSceneLeaving(false);
        }
      }

      if (!c.autoHow && c.holdHow && now > c.holdHow)
        Object.assign(c, { autoHow: true, holdHow: 0, how: 0 });
      if (c.autoHow && how && !c.pinned) {
        c.how += 100;
        if (c.how >= 6000) {
          c.how = 0;
          setStep((s) => (s + 1) % 6);
        }
      }
    }, 100);
    return () => {
      clearInterval(timer);
      clearTimeout(c.leaveTimer);
    };
  }, []);

  // On a page that scrolls, the six steps are pinned and walk with the scroll
  useEffect(() => {
    const vh = window.innerHeight || 0;
    const scrolls = document.documentElement.scrollHeight > vh + 400;
    if (prefersReducedMotion() || !(vh > 0 && vh < 1400) || window.innerWidth <= 899 || !scrolls)
      return;
    clock.current.pinned = true;
    clock.current.autoHow = false;
    setPinned(true);
    const follow = () => {
      const el = howRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - 800;
      if (total <= 0) return;
      const progress = Math.min(0.9999, Math.max(0, (64 - r.top) / total));
      const k = Math.floor(progress * 6);
      el.style.setProperty("--hp", (progress * 6 - k).toFixed(3));
      setStep(k);
    };
    window.addEventListener("scroll", follow, { passive: true });
    return () => window.removeEventListener("scroll", follow);
  }, []);

  // "Jak to działa": the open step's description is padded to the longest one, so the list keeps one
  // height as the steps take turns
  useEvenSteps(howListRef, ".ivhs2", "span > span");

  const pickTab = (k: number) => {
    Object.assign(clock.current, { autoTab: false, holdTab: Date.now() + 20000, tab: 0 });
    setTab(k);
    setTabSwitched(true);
  };

  const pickScene = (k: number) => {
    const c = clock.current;
    Object.assign(c, { autoLive: false, holdLive: Date.now() + 12000, live: 0 });
    if (currentScene.current === k) return;
    setSceneLeaving(true);
    clearTimeout(c.leaveTimer);
    c.leaveTimer = setTimeout(() => {
      setScene(k);
      setSceneLeaving(false);
    }, 260);
  };

  const pickStep = (k: number) => {
    const el = howRef.current;
    if (clock.current.pinned && el) {
      // A pinned step is reached by scrolling to its part of the section
      const r = el.getBoundingClientRect();
      const total = r.height - 800;
      window.scrollTo({
        top: window.scrollY + r.top - 64 + (total * (k + 0.5)) / 6,
        behavior: "smooth",
      });
      return;
    }
    Object.assign(clock.current, { autoHow: false, holdHow: Date.now() + 20000, how: 0 });
    setStep(k);
  };

  // The pointer over the hero: the glow behind the stage and the two cards beside it lean with it.
  // A mouse only - a finger would tilt them and leave them tilted.
  const heroMove = (e: PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion() || e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--hx", (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
    el.style.setProperty("--hy", (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
  };
  const heroLeave = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--hx", "0");
    e.currentTarget.style.setProperty("--hy", "0");
  };

  // A card lit where the mouse is (a tap would leave the glow stuck)
  const cardSpotlight = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const card = (e.target as Element).closest<HTMLElement>(".ivgc,.ivbc");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${Math.round(e.clientX - r.left)}px`);
    card.style.setProperty("--my", `${Math.round(e.clientY - r.top)}px`);
  };

  return (
    <div className="es iv" ref={rootRef}>
      <SiteNav variant="dark" />
      <main className="ivm">
        <section
          className="ivh"
          data-go={flag(stageVisible)}
          onPointerMove={heroMove}
          onPointerLeave={heroLeave}
        >
          <div className="ivw">
            <span className="ivpill">
              <i>
                <IconProductInvestor width="14" height="14" aria-hidden="true" />
              </i>
              Produkt Estats: Inwestor
            </span>{" "}
            <h1 className="ivh1">
              <span className="ivln">
                <b>Twoje inwestycje we flipach.</b>
              </span>
              <span className="ivln ivl2">
                <b>Przejrzyście, co do złotówki.</b>
              </span>
            </h1>
            <p className="ivhs">
              Ty i flipper patrzycie na te same liczby. Wkład, zysk i terminy wypłat masz prosto z
              aplikacji, w której flipper prowadzi flip.
            </p>
            <div className="ivhb">
              <Link className="ivb" to="/waitlista">
                Dołącz do listy
              </Link>
            </div>
            <div>
              <fieldset className="ivtabs" aria-label="Widoki Inwestora">
                <button
                  type="button"
                  className="ivtab"
                  data-on={flag(tab === 0)}
                  data-dn={flag(tab > 0)}
                  aria-pressed={tab === 0}
                  onClick={() => pickTab(0)}
                >
                  <span className="ivdial" aria-hidden="true">
                    <svg viewBox="0 0 32 32">
                      <circle className="tr" cx="16" cy="16" r="14" />
                      <circle className="fl" cx="16" cy="16" r="14" />
                      <path d="M10.6 16.4l3.6 3.6L21.600 12.400" />
                    </svg>
                  </span>
                  <span>Przegląd</span>
                </button>
                <button
                  type="button"
                  className="ivtab"
                  data-on={flag(tab === 1)}
                  data-dn={flag(tab > 1)}
                  aria-pressed={tab === 1}
                  onClick={() => pickTab(1)}
                >
                  <span className="ivdial" aria-hidden="true">
                    <svg viewBox="0 0 32 32">
                      <circle className="tr" cx="16" cy="16" r="14" />
                      <circle className="fl" cx="16" cy="16" r="14" />
                      <path d="M10.6 16.4l3.6 3.6L21.600 12.400" />
                    </svg>
                  </span>
                  <span>Flipy</span>
                </button>
                <button
                  type="button"
                  className="ivtab"
                  data-on={flag(tab === 2)}
                  data-dn={flag(tab > 2)}
                  aria-pressed={tab === 2}
                  onClick={() => pickTab(2)}
                >
                  <span className="ivdial" aria-hidden="true">
                    <svg viewBox="0 0 32 32">
                      <circle className="tr" cx="16" cy="16" r="14" />
                      <circle className="fl" cx="16" cy="16" r="14" />
                      <path d="M10.6 16.4l3.6 3.6L21.600 12.400" />
                    </svg>
                  </span>
                  <span>Kalendarz</span>
                </button>
                <button
                  type="button"
                  className="ivtab"
                  data-on={flag(tab === 3)}
                  data-dn={flag(tab > 3)}
                  aria-pressed={tab === 3}
                  onClick={() => pickTab(3)}
                >
                  <span className="ivdial" aria-hidden="true">
                    <svg viewBox="0 0 32 32">
                      <circle className="tr" cx="16" cy="16" r="14" />
                      <circle className="fl" cx="16" cy="16" r="14" />
                      <path d="M10.6 16.4l3.6 3.6L21.600 12.400" />
                    </svg>
                  </span>
                  <span>Aktualności</span>
                </button>
              </fieldset>
            </div>
            <div className="ivstw">
              <div className="ivstg" aria-hidden="true" />
              <div className="ivst" ref={stageRef} data-first={flag(!tabSwitched)}>
                <div className="ivrim" aria-hidden="true" />
                <div className="ivscn" aria-hidden="true">
                  <div className="ivtop">
                    <span className="ivwsp">
                      <i>F</i>Fundusz rodzinny
                      <IconChevronDown width="13" height="13" strokeWidth="2" aria-hidden="true" />
                    </span>
                    <span className="ivsrch">
                      <IconSearch width="14" height="14" strokeWidth="2" aria-hidden="true" />
                      Szukaj
                    </span>
                    <span className="ivtopr">
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6" />
                        <path d="M9 17v1a3 3 0 0 0 6 0v-1" />
                      </svg>
                      <img src="/img/avatars/anna.jpg" alt="" />
                    </span>
                  </div>
                  <div className="ivrail">
                    <span className="ivri on">
                      <span>
                        <IconProductInvestor width="20" height="20" aria-hidden="true" />
                      </span>
                      Inwestor
                    </span>
                    <span className="ivri">
                      <span>
                        <IconFolder width="20" height="20" strokeWidth="1.8" aria-hidden="true" />
                      </span>
                      Dysk
                    </span>
                    <span className="ivri">
                      <span>
                        <IconCheckbox width="20" height="20" strokeWidth="1.8" aria-hidden="true" />
                      </span>
                      Zadania
                    </span>
                  </div>
                  <div className="ivpan">
                    <p>Inwestor</p>
                    <span className="ivpr" data-on={flag(tab === 0 || tab === 3)}>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 4h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1" />
                        <path d="M5 16h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1" />
                        <path d="M15 12h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1" />
                        <path d="M15 4h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1" />
                      </svg>
                      Przegląd
                    </span>
                    <span className="ivpr" data-on={flag(tab === 1)}>
                      <IconHome width="16" height="16" strokeWidth="1.8" aria-hidden="true" />
                      Flipy<em>3</em>
                    </span>
                    <span className="ivpr" data-on="0">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3 21l18 0" />
                        <path d="M9 8l1 0" />
                        <path d="M9 12l1 0" />
                        <path d="M9 16l1 0" />
                        <path d="M14 8l1 0" />
                        <path d="M14 12l1 0" />
                        <path d="M14 16l1 0" />
                        <path d="M5 21v-16a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v16" />
                      </svg>
                      Inwestycje<em>1</em>
                    </span>
                    <span className="ivpr" data-on={flag(tab === 2)}>
                      <IconCalendarDue
                        width="16"
                        height="16"
                        strokeWidth="1.8"
                        aria-hidden="true"
                      />
                      Kalendarz
                    </span>
                    <p>Firmy</p>
                    <span className="ivpr" data-on="0">
                      <u style={{ background: "#1090e0" }} />
                      Flip Invest
                    </span>
                    <span className="ivpr" data-on="0">
                      <u style={{ background: "#8b5cf6" }} />
                      Kamienica
                    </span>
                  </div>
                  <div className="ivmain">
                    <div className="ivv" data-on={flag(tab === 0)}>
                      <div className="ivhcu ivhc0">
                        <IconCursor width="18" height="18" aria-hidden="true" />
                        <span>Ty</span>
                      </div>
                      <div className="ivtip">
                        gru · zysk zrealizowany<b>96 400 zł</b>
                      </div>
                      <div className="ivvh">
                        <b>
                          Przegląd<u className="ivlive">Na bieżąco</u>
                        </b>
                        <span className="ivseg">
                          <i>3M</i>
                          <i>6M</i>
                          <i className="on">1R</i>
                          <i>Wszystko</i>
                        </span>
                      </div>
                      <div className="ivg2">
                        <div className="ivcard ivxd-0">
                          <small>Twój portfel</small>
                          <p className="ivbig">
                            <em>Zysk zrealizowany</em>
                            <b>
                              <i className="ivod ivxn-9 ivxk-0">
                                <u>
                                  <span>0</span>
                                  <span>1</span>
                                  <span>2</span>
                                  <span>3</span>
                                  <span>4</span>
                                  <span>5</span>
                                  <span>6</span>
                                  <span>7</span>
                                  <span>8</span>
                                  <span>9</span>
                                </u>
                              </i>
                              <i className="ivod ivxn-6 ivxk-1">
                                <u>
                                  <span>0</span>
                                  <span>1</span>
                                  <span>2</span>
                                  <span>3</span>
                                  <span>4</span>
                                  <span>5</span>
                                  <span>6</span>
                                  <span>7</span>
                                  <span>8</span>
                                  <span>9</span>
                                </u>
                              </i>{" "}
                              <i className="ivod ivxn-4 ivxk-2">
                                <u>
                                  <span>0</span>
                                  <span>1</span>
                                  <span>2</span>
                                  <span>3</span>
                                  <span>4</span>
                                  <span>5</span>
                                  <span>6</span>
                                  <span>7</span>
                                  <span>8</span>
                                  <span>9</span>
                                </u>
                              </i>
                              <i className="ivod ivxn-0 ivxk-3">
                                <u>
                                  <span>0</span>
                                  <span>1</span>
                                  <span>2</span>
                                  <span>3</span>
                                  <span>4</span>
                                  <span>5</span>
                                  <span>6</span>
                                  <span>7</span>
                                  <span>8</span>
                                  <span>9</span>
                                </u>
                              </i>
                              <i className="ivod ivxn-0 ivxk-4">
                                <u>
                                  <span>0</span>
                                  <span>1</span>
                                  <span>2</span>
                                  <span>3</span>
                                  <span>4</span>
                                  <span>5</span>
                                  <span>6</span>
                                  <span>7</span>
                                  <span>8</span>
                                  <span>9</span>
                                </u>
                              </i>{" "}
                              zł
                            </b>
                          </p>
                          <div className="ivchw">
                            <svg
                              className="ivch"
                              viewBox="0 0 520 150"
                              preserveAspectRatio="none"
                              aria-hidden="true"
                            >
                              <defs>
                                <linearGradient id="ivgr" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="0" stopColor="#34d399" stopOpacity=".32" />
                                  <stop offset="1" stopColor="#34d399" stopOpacity="0" />
                                </linearGradient>
                              </defs>
                              <line className="gd" x1="0" y1="40" x2="520" y2="40" />
                              <line className="gd" x1="0" y1="85" x2="520" y2="85" />
                              <line className="gd" x1="0" y1="130" x2="520" y2="130" />
                              <path
                                className="ar"
                                d="M0 130 L120 130 C150 130 150 104 180 104 L290 104 C320 104 320 70 350 70 L420 70 C450 70 460 26 500 26 L520 26 L520 150 L0 150 Z"
                              />
                              <path
                                className="cln"
                                d="M0 130 L120 130 C150 130 150 104 180 104 L290 104 C320 104 320 70 350 70 L420 70 C450 70 460 26 500 26"
                              />
                            </svg>
                            <i className="ivdot" />
                            <i className="ivdgl" />
                          </div>
                          <div className="ivxl" aria-hidden="true">
                            <span>lip</span>
                            <span>sie</span>
                            <span>wrz</span>
                            <span>paź</span>
                            <span>lis</span>
                            <span>gru</span>
                          </div>
                          <div className="ivfigs">
                            <span>
                              <small>Zainwestowane teraz</small>
                              <b>600 000 zł</b>
                            </span>
                            <span>
                              <small>Możliwy zysk</small>
                              <b className="g">+112 800 zł</b>
                            </span>
                            <span>
                              <small>Do wpłaty</small>
                              <b>50 000 zł</b>
                            </span>
                          </div>
                        </div>
                        <div className="ivcol">
                          <div className="ivcard ivxd-1">
                            <small>Alokacja</small>
                            <div className="ival">
                              <div>
                                <span>Flip Invest</span>
                                <b>450 000 zł</b>
                                <i>
                                  <u style={{ width: "75%" }} />
                                </i>
                              </div>
                              <div>
                                <span>Kamienica</span>
                                <b>150 000 zł</b>
                                <i>
                                  <u className="v" style={{ width: "25%" }} />
                                </i>
                              </div>
                            </div>
                          </div>
                          <div className="ivcard ivxd-2">
                            <small>Najbliższe</small>
                            <div className="ivnx">
                              <i>
                                <svg
                                  width="14"
                                  height="14"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="M17 7l-10 10" />
                                  <path d="M16 17l-9 0l0 -9" />
                                </svg>
                              </i>
                              <span>
                                Twoja wpłata · rata 3 z 4<small>Mokotów 12/3 · 12 gru</small>
                              </span>
                              <b>50 000 zł</b>
                            </div>
                            <div className="ivnx">
                              <i className="v">
                                <IconCalendarDue
                                  width="14"
                                  height="14"
                                  strokeWidth="2"
                                  aria-hidden="true"
                                />
                              </i>
                              <span>
                                Akt notarialny<small>Ursynów 8/12 · 22 gru</small>
                              </span>
                              <b>689 000 zł</b>
                            </div>
                            <div className="ivnx">
                              <i className="g">
                                <IconArrowUpRight
                                  width="14"
                                  height="14"
                                  strokeWidth="2.2"
                                  aria-hidden="true"
                                />
                              </i>
                              <span>
                                Wypłata po akcie<small>Ursynów 8/12 · 29 gru</small>
                              </span>
                              <b>351 200 zł</b>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ivv" data-on={flag(tab === 1)}>
                      <div className="ivhcu ivhc1">
                        <IconCursor width="18" height="18" aria-hidden="true" />
                        <span>Ty</span>
                      </div>
                      <div className="ivvh">
                        <b>Flipy</b>
                        <span className="ivseg">
                          <i className="on">Lista</i>
                          <i>Tablica</i>
                        </span>
                      </div>
                      <div className="ivtb h">
                        <span>Flip</span>
                        <span>Firma</span>
                        <span>Etap</span>
                        <span>Postęp</span>
                        <span>Twój wkład</span>
                        <span>Możliwy zysk</span>
                      </div>
                      <div className="ivtb ivxi-0">
                        <span>
                          <b>Ursynów 8/12</b>
                        </span>
                        <span>
                          <small>Flip Invest</small>
                        </span>
                        <span>
                          <i className="ivtag">Sprzedaż</i>
                        </span>
                        <span className="ivbar">
                          <i>
                            <u style={{ width: "100%" }} />
                          </i>
                          <em>100%</em>
                        </span>
                        <span>300 000 zł</span>
                        <span className="g">+51 200 zł</span>
                      </div>
                      <div className="ivtb ivhot ivxi-1">
                        <span>
                          <b>Mokotów 12/3</b>
                        </span>
                        <span>
                          <small>Flip Invest</small>
                        </span>
                        <span>
                          <i className="ivtag g">Remont</i>
                        </span>
                        <span className="ivbar">
                          <i>
                            <u style={{ width: "60%" }} />
                            <s />
                          </i>
                          <em>
                            <span className="ivtk ivxat-24s">
                              <span className="a">60%</span>
                              <span className="z">70%</span>
                            </span>
                          </em>
                        </span>
                        <span>200 000 zł</span>
                        <span className="g">+33 600 zł</span>
                      </div>
                      <div className="ivtb ivxi-2">
                        <span>
                          <b>Żoliborz 2/5</b>
                        </span>
                        <span>
                          <small>Kamienica</small>
                        </span>
                        <span>
                          <i className="ivtag g">Remont</i>
                        </span>
                        <span className="ivbar">
                          <i>
                            <u style={{ width: "20%" }} />
                          </i>
                          <em>20%</em>
                        </span>
                        <span>150 000 zł</span>
                        <span className="g">+28 000 zł</span>
                      </div>
                      <div className="ivtb f ivxi-3">
                        <span>Razem</span>
                        <span />
                        <span />
                        <span />
                        <span>650 000 zł</span>
                        <span className="g">+112 800 zł</span>
                      </div>
                    </div>
                    <div className="ivv" data-on={flag(tab === 2)}>
                      <div className="ivhcu ivhc2">
                        <IconCursor width="18" height="18" aria-hidden="true" />
                        <span>Ty</span>
                      </div>
                      <div className="ivvh">
                        <b>Grudzień 2026</b>
                        <span className="ivseg">
                          <i>Dziś</i>
                          <i className="on">Miesiąc</i>
                        </span>
                      </div>
                      <div className="ivcal">
                        <b>pon</b>
                        <b>wt</b>
                        <b>śr</b>
                        <b>czw</b>
                        <b>pt</b>
                        <b>sob</b>
                        <b>nd</b>
                        <span className="o">30</span>
                        <span>1</span>
                        <span>2</span>
                        <span>
                          3<i className="ivev ivxi-0">Odbiór instalacji</i>
                        </span>
                        <span>4</span>
                        <span>5</span>
                        <span>6</span>
                        <span>7</span>
                        <span>8</span>
                        <span>9</span>
                        <span>10</span>
                        <span>11</span>
                        <span>
                          12<i className="ivev b ivxi-1">Twoja wpłata 50 000 zł</i>
                        </span>
                        <span>13</span>
                        <span>14</span>
                        <span>15</span>
                        <span>16</span>
                        <span>17</span>
                        <span>18</span>
                        <span>19</span>
                        <span>20</span>
                        <span>21</span>
                        <span>
                          22<i className="ivev v ivxi-2">Akt Ursynów 8/12</i>
                        </span>
                        <span>23</span>
                        <span>24</span>
                        <span>25</span>
                        <span>26</span>
                        <span>27</span>
                        <span>28</span>
                        <span>
                          29<i className="ivev g ivxi-3">Wypłata 351 200 zł</i>
                        </span>
                        <span>30</span>
                        <span>31</span>
                        <span className="o">1</span>
                        <span className="o">2</span>
                        <span className="o">3</span>
                      </div>
                    </div>
                    <div className="ivv" data-on={flag(tab === 3)}>
                      <div className="ivhcu ivhc3">
                        <IconCursor width="18" height="18" aria-hidden="true" />
                        <span>Ty</span>
                      </div>
                      <div className="ivvh">
                        <b>Aktualności</b>
                        <span className="ivseg">
                          <i className="on">Wszystkie</i>
                          <i>Remont</i>
                        </span>
                      </div>
                      <div className="ivpost ivpnew ivxi-0">
                        <i>F</i>
                        <div>
                          <p>
                            <b>Mokotów 12/3</b>
                            <small>Flip Invest · przed chwilą</small>
                            <u className="ivpchip">Nowy wpis</u>
                          </p>
                          <p>Wyburzenia skończone, gruz wywieziony. Etap Remont na 70%.</p>
                          <div className="ivph">
                            <u />
                            <u />
                            <u>
                              <em>+2</em>
                            </u>
                          </div>
                        </div>
                      </div>
                      <div className="ivpost ivxi-1">
                        <i>F</i>
                        <div>
                          <p>
                            <b>Żoliborz 2/5</b>
                            <small>Kamienica · wczoraj</small>
                          </p>
                          <p>Klucze odebrane, ekipa wchodzi w poniedziałek.</p>
                        </div>
                      </div>
                      <div className="ivpost ivxi-2">
                        <i>F</i>
                        <div>
                          <p>
                            <b>Ursynów 8/12</b>
                            <small>Flip Invest · pon</small>
                          </p>
                          <p>Mieszkanie po sprzątaniu, gotowe do zdjęć.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="ivs" onPointerMove={cardSpotlight}>
          <div className="ivw">
            <span className="ive" data-rv="1">
              Pełna przejrzystość
            </span>
            <h2 className="ivxd-1" data-rv="1">
              Flipper i inwestor <span>patrzą na te same liczby.</span>
            </h2>
            <p className="ivp ivxd-2" data-rv="1">
              Estats Inwestor to nie raport pisany dla inwestora. To okno do flipa, który flipper
              prowadzi w Estats - na zasadach, które znają obie strony.
            </p>
            <div className="ivbt2">
              <div className="ivbc ivbw2" data-rv="1">
                <div className="ivbx">
                  <small>Jedno źródło</small>
                  <b>Liczby prosto z flipa</b>
                  <p>
                    Wkład, zysk i wypłaty czytasz z tego samego flipa, który flipper prowadzi w
                    Estats. Nikt nie przepisuje ich do arkusza.
                  </p>
                </div>
                <div className="ivhz" aria-hidden="true">
                  <img loading="lazy" decoding="async" src="/img/inwestor/hero.webp" alt="" />
                  <i className="ivscan" />
                  <span className="ivchip ivc1 ivxi-0">
                    <small>Twój wkład</small>
                    <b>300 000 zł</b>
                  </span>
                  <span className="ivchip ivc2 ivxi-1">
                    <small>Twój zysk</small>
                    <b className="g">+51 200 zł</b>
                  </span>
                  <span className="ivchip ivc3 ivxi-2">
                    <small>Wypłata po akcie</small>
                    <b>351 200 zł</b>
                  </span>
                </div>
              </div>
              <div className="ivbc ivxd-1" data-rv="1">
                <div className="ivbim" aria-hidden="true">
                  <img
                    loading="lazy"
                    decoding="async"
                    src="/img/inwestor/always-open.webp"
                    alt=""
                  />
                </div>
                <div className="ivbx">
                  <b>Zawsze otwarte</b>
                  <p>
                    Podsumowanie, finansowanie i sprzedaż flipa są dla inwestora otwarte zawsze. Nie
                    da się ich zamknąć.
                  </p>
                </div>
              </div>
              <div className="ivbc" data-rv="1">
                <div className="ivbim" aria-hidden="true">
                  <img
                    loading="lazy"
                    decoding="async"
                    src="/img/inwestor/purchase-price.webp"
                    alt=""
                  />
                </div>
                <div className="ivbx">
                  <b>Cena zakupu bez pytania</b>
                  <p>Cenę zakupu mieszkania, które finansujesz, widzisz zawsze.</p>
                </div>
              </div>
              <div className="ivbc ivxd-1" data-rv="1">
                <div className="ivown" aria-hidden="true">
                  <div className="ivowr">
                    <i />
                    Inny inwestor
                    <em>
                      <IconLock width="14" height="14" aria-hidden="true" />
                      <u />
                    </em>
                  </div>
                  <div className="ivowr ivme">
                    <i />
                    Ty<b>300 000 zł</b>
                  </div>
                  <div className="ivowr">
                    <i />
                    Inny inwestor
                    <em>
                      <IconLock width="14" height="14" aria-hidden="true" />
                      <u />
                    </em>
                  </div>
                </div>
                <div className="ivbx">
                  <b>Tylko Twoje pieniądze</b>
                  <p>
                    Widzisz własny wkład, zysk i wypłaty. Kwot innych inwestorów nie widzisz - a oni
                    nie widzą Twoich.
                  </p>
                </div>
              </div>
              <div className="ivbc ivxd-2" data-rv="1">
                <div className="ivbim" aria-hidden="true">
                  <img loading="lazy" decoding="async" src="/img/inwestor/deadlines.webp" alt="" />
                </div>
                <div className="ivbx">
                  <b>Każdy termin z datą</b>
                  <p>Twoje raty i wypłaty stoją w kalendarzu w dniach, w których przypadają.</p>
                </div>
              </div>
            </div>
            <p className="ivnote" data-rv="1">
              <IconEye width="16" height="16" aria-hidden="true" />
              <span>
                Pozostałe sekcje flipa - etapy, koszty, aktualności, zespół i kalendarz - otwiera
                inwestorom administrator przestrzeni flippera.
              </span>
            </p>
          </div>
        </section>
        <section className="ivs ivgal" onPointerMove={cardSpotlight}>
          <div className="ivw">
            <span className="ive" data-rv="1">
              W Estats Inwestor
            </span>
            <h2 className="ivxd-1" data-rv="1">
              Cały portfel w jednym miejscu.
            </h2>
            <p className="ivp ivxd-2" data-rv="1">
              Zysk zrealizowany miesiąc po miesiącu, pieniądze w pracy i to, co jeszcze mogą
              zarobić.
            </p>
            <h3 data-rv="1">Pieniądze</h3>
            <div className="ivg3">
              <div className="ivgc ivxd-0" data-rv="1">
                <div className="ivth">
                  <div className="ivpo ivhuA">
                    <div className="ivpw">
                      <small>Zysk zrealizowany</small>
                      <strong className="g">96 400 zł</strong>
                      <svg
                        className="c"
                        viewBox="0 0 320 110"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M0 96 L70 96 C92 96 92 76 114 76 L176 76 C198 76 198 50 220 50 L262 50 C284 50 290 18 320 18 L320 110 L0 110 Z"
                          fill="rgba(52,211,153,.22)"
                        />
                        <path
                          d="M0 96 L70 96 C92 96 92 76 114 76 L176 76 C198 76 198 50 220 50 L262 50 C284 50 290 18 320 18"
                          fill="none"
                          stroke="#34d399"
                          strokeWidth="2.500"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
                <b>Przegląd</b>
                <span>
                  Zysk zrealizowany, zainwestowane teraz, możliwy zysk i to, co masz jeszcze do
                  wpłaty.
                </span>
              </div>
              <div className="ivgc ivxd-1" data-rv="1">
                <div className="ivth">
                  <div className="ivpo ivhuA">
                    <div className="ivpw">
                      <small>Flipy · 3</small>
                      <div className="ivq">
                        Ursynów 8/12
                        <span className="ivqb">
                          <u style={{ width: "100%" }} />
                        </span>
                      </div>
                      <div className="ivq">
                        Mokotów 12/3
                        <span className="ivqb">
                          <u style={{ width: "70%" }} />
                        </span>
                      </div>
                      <div className="ivq">
                        Żoliborz 2/5
                        <span className="ivqb">
                          <u style={{ width: "20%" }} />
                        </span>
                      </div>
                      <div className="ivq">
                        Twój wkład<em>650 000 zł</em>
                      </div>
                    </div>
                  </div>
                </div>
                <b>Flipy</b>
                <span>Status, postęp remontu i Twój wkład w każdy flip, w który inwestujesz.</span>
              </div>
              <div className="ivgc ivxd-2" data-rv="1">
                <div className="ivth">
                  <div className="ivpo ivhuA">
                    <div className="ivpw">
                      <small>Inwestycja · 8 mieszkań</small>
                      <strong>Lipowa 2</strong>
                      <div className="ivbl">
                        <i className="on" />
                        <i className="on" />
                        <i className="on" />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                      </div>
                      <div className="ivq">
                        Sprzedane<em className="g">3 z 8</em>
                      </div>
                    </div>
                  </div>
                </div>
                <b>Inwestycje</b>
                <span>
                  Inwestycje, które finansujesz w całości - także zanim pojawi się w nich pierwsze
                  mieszkanie.
                </span>
              </div>
            </div>
            <h3 data-rv="1">Terminy i remont</h3>
            <div className="ivg3">
              <div className="ivgc ivxd-0" data-rv="1">
                <div className="ivth">
                  <div className="ivpo ivhuB">
                    <div className="ivpw">
                      <small>Grudzień 2026</small>
                      <div className="ivmc">
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i className="b" />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i className="v" />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i className="g" />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                      </div>
                      <div className="ivq">
                        29 gru · Wypłata<em className="g">351 200 zł</em>
                      </div>
                    </div>
                  </div>
                </div>
                <b>Kalendarz</b>
                <span>
                  Twoje raty i wypłaty w dniach, w których przypadają, obok aktów i odbiorów.
                </span>
              </div>
              <div className="ivgc ivxd-1" data-rv="1">
                <div className="ivth">
                  <div className="ivpo ivhuB">
                    <div className="ivpw">
                      <small>Mokotów 12/3 · dziś</small>
                      <div className="ivq">Wyburzenia skończone, gruz wywieziony.</div>
                      <div className="ivpt">
                        <i />
                        <i />
                        <i />
                      </div>
                    </div>
                  </div>
                </div>
                <b>Aktualności</b>
                <span>Wpisy i zdjęcia z remontów flipów, w które inwestujesz.</span>
              </div>
              <div className="ivgc ivxd-2" data-rv="1">
                <div className="ivth">
                  <div className="ivpo ivhuB">
                    <div className="ivpw">
                      <small>Etapy · 2 z 5</small>
                      <div className="ivq">
                        <i>
                          <IconCheck width="10" height="10" strokeWidth="3" aria-hidden="true" />
                        </i>
                        Rozbiórka
                      </div>
                      <div className="ivq">
                        <i>
                          <IconCheck width="10" height="10" strokeWidth="3" aria-hidden="true" />
                        </i>
                        Instalacje
                      </div>
                      <div className="ivq">
                        <i className="n" />
                        Tynki i gładzie
                      </div>
                      <div className="ivq">
                        Budżet
                        <span className="ivqb">
                          <u style={{ width: "72%" }} />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <b>Etapy i koszty</b>
                <span>Postęp i wydatki flipa - w zakresie, jaki udostępnia flipper.</span>
              </div>
            </div>
            <h3 data-rv="1">Twoje miejsce</h3>
            <div className="ivg3">
              <div className="ivgc ivxd-0" data-rv="1">
                <div className="ivth">
                  <div className="ivpo ivhuC">
                    <div className="ivpw">
                      <small>Dysk</small>
                      <div className="ivq">
                        <IconFolder width="13" height="13" strokeWidth="2" aria-hidden="true" />
                        Moje pliki<em>4</em>
                      </div>
                      <div className="ivq">
                        <IconFolder width="13" height="13" strokeWidth="2" aria-hidden="true" />
                        Mokotów 12/3<em>12</em>
                      </div>
                      <div className="ivq">
                        <IconFileText width="13" height="13" strokeWidth="2" aria-hidden="true" />
                        Umowa inwestycyjna.pdf
                      </div>
                      <div className="ivq">
                        <IconFileText width="13" height="13" strokeWidth="2" aria-hidden="true" />
                        Potwierdzenie wpłaty.pdf
                      </div>
                    </div>
                  </div>
                </div>
                <b>Dysk</b>
                <span>Twoje pliki i dokumenty flipów, w których są Twoje pieniądze.</span>
              </div>
              <div className="ivgc ivxd-1" data-rv="1">
                <div className="ivth">
                  <div className="ivpo ivhuC">
                    <div className="ivpw">
                      <small>Moja lista</small>
                      <div className="ivq">
                        <i>
                          <IconCheck width="10" height="10" strokeWidth="3" aria-hidden="true" />
                        </i>
                        Przelew raty 3<em>12 gru</em>
                      </div>
                      <div className="ivq">
                        <i className="n" />
                        Zapytać o termin aktu<em>18 gru</em>
                      </div>
                      <div className="ivq">
                        <i className="n" />
                        Umowa do księgowej<em>20 gru</em>
                      </div>
                    </div>
                  </div>
                </div>
                <b>Zadania</b>
                <span>Własna lista zadań. Flipper jej nie widzi.</span>
              </div>
              <div className="ivgc ivxd-2" data-rv="1">
                <div className="ivth">
                  <div className="ivpo ivhuC">
                    <div className="ivpw">
                      <small>Ustawienia Inwestora</small>
                      <div className="ivav">
                        <i>F</i>
                        <span>
                          Fundusz rodzinny<small>Widoczne tylko dla Ciebie</small>
                        </span>
                      </div>
                      <div className="ivq">
                        Nazwa<em>Fundusz rodzinny</em>
                      </div>
                      <div className="ivq">
                        Ikona<em>Litera</em>
                      </div>
                    </div>
                  </div>
                </div>
                <b>Nazwa i ikona</b>
                <span>Nazwij swojego Inwestora i nadaj mu ikonę - jak firmie.</span>
              </div>
            </div>
            <div className="ivcta" data-rv="1">
              <div>
                <span className="ive">Twoja kolej</span>
                <p>
                  Inwestujesz we flipy? Poproś flippera o zaproszenie albo dodaj Inwestora do
                  swojego konta.
                </p>
              </div>
              <Link className="ivb s" to="/waitlista">
                Dołącz do listy
              </Link>
            </div>
          </div>
        </section>
        <section className="ivs">
          <div className="ivw">
            <h2 data-rv="1">
              Jeden flip, te same liczby. <span>U flippera i u Ciebie.</span>
            </h2>
            <p className="ivp ivxd-1" data-rv="1">
              Flipper dodaje koszt, zamyka etap albo rozlicza sprzedaż. Ty widzisz to u siebie - bez
              przepisywania do arkusza i bez czekania na raport.
            </p>
            <div className="ivlive2" ref={liveRef} data-go={flag(liveVisible)}>
              <div className="ivlvh ivxd-1" data-rv="1">
                <div className="ivlvt">
                  <button
                    type="button"
                    className="ivlb"
                    data-on={flag(scene === 0)}
                    aria-pressed={scene === 0}
                    onClick={() => pickScene(0)}
                  >
                    <span>Nowy koszt</span>
                    <i />
                  </button>
                  <button
                    type="button"
                    className="ivlb"
                    data-on={flag(scene === 1)}
                    aria-pressed={scene === 1}
                    onClick={() => pickScene(1)}
                  >
                    <span>Etap ukończony</span>
                    <i />
                  </button>
                  <button
                    type="button"
                    className="ivlb"
                    data-on={flag(scene === 2)}
                    aria-pressed={scene === 2}
                    onClick={() => pickScene(2)}
                  >
                    <span>Sprzedaż i wypłata</span>
                    <i />
                  </button>
                </div>
                <span className="ivsrc">
                  <em />
                  Jedno źródło danych
                </span>
              </div>
              <div
                className="ivmir ivxd-2"
                data-rv="1"
                data-sc={String(scene)}
                data-out={flag(sceneLeaving)}
                aria-hidden="true"
              >
                <div className="ivwin">
                  <div className="ivwb">
                    <i />
                    <i />
                    <i />
                    <span>
                      <u className="ivmk">
                        <IconProductFlips width="13" height="13" aria-hidden="true" />
                      </u>
                      U flippera
                    </span>
                  </div>
                  <div className="ivpn p00" data-on={flag(scene === 0)}>
                    <div className="ivcr">
                      <span>Mokotów 12/3</span>/<b>Koszty</b>
                      <span className="ivbt hit">
                        <IconPlus width="13" height="13" strokeWidth="2.4" aria-hidden="true" />{" "}
                        Koszt
                      </span>
                    </div>
                    <div className="ivrw">
                      <span>Łazienka</span>
                      <small>Hurtownia budowlana</small>
                      <b>18 400 zł</b>
                    </div>
                    <div className="ivrw">
                      <span>Elektryka</span>
                      <small>Elektryk</small>
                      <b>9 100 zł</b>
                    </div>
                    <div className="ivrw">
                      <span>Kuchnia</span>
                      <small>Stolarz</small>
                      <b>22 700 zł</b>
                    </div>
                    <div className="ivrw new">
                      <span>Płytki do łazienki</span>
                      <small>Hurtownia budowlana</small>
                      <b>4 280 zł</b>
                    </div>
                    <div className="ivsum">
                      <small>Wydano z budżetu remontu</small>
                      <span>
                        <span className="ivtk ivxat-21s">
                          <span className="a">100 500</span>
                          <span className="z">104 780</span>
                        </span>{" "}
                        / 140 000 zł
                      </span>
                    </div>
                    <div className="ivcur ivxx0-58 ivxy0-64 ivxx1-calc10098px ivxy1-52px ivxx2-calc100170px ivxy2-170px">
                      <i />
                      <IconCursor width="18" height="18" aria-hidden="true" />
                      <span>Piotr</span>
                    </div>
                    <p className="ivcap">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4" />
                        <path d="M13.5 6.5l4 4" />
                      </svg>
                      Piotr dodaje koszt w budżecie remontu
                    </p>
                  </div>
                  <div className="ivpn p10" data-on={flag(scene === 1)}>
                    <div className="ivcr">
                      <span>Mokotów 12/3</span>/<b>Etapy</b>
                    </div>
                    <div className="ivcx">
                      <i>
                        <IconCheck width="12" height="12" strokeWidth="3" aria-hidden="true" />
                      </i>
                      <span>Elektryka - przewody i puszki</span>
                      <small>PZ</small>
                    </div>
                    <div className="ivcx">
                      <i>
                        <IconCheck width="12" height="12" strokeWidth="3" aria-hidden="true" />
                      </i>
                      <span>Hydraulika - podejścia</span>
                      <small>PZ</small>
                    </div>
                    <div className="ivcx">
                      <i className="tck">
                        <IconCheck width="12" height="12" strokeWidth="3" aria-hidden="true" />
                      </i>
                      <span>Odbiór instalacji</span>
                      <small>MK</small>
                    </div>
                    <div className="ivcx">
                      <i className="n">
                        <IconCheck width="12" height="12" strokeWidth="3" aria-hidden="true" />
                      </i>
                      <span>Tynki i gładzie</span>
                      <small>KK</small>
                    </div>
                    <div className="ivsum">
                      <small>Etap Instalacje</small>
                      <span>
                        <span className="ivtk ivxat-19s">
                          <span className="a">67%</span>
                          <span className="z">100%</span>
                        </span>
                      </span>
                    </div>
                    <div className="ivcur ivxx0-70 ivxy0-76 ivxx1-34px ivxy1-174px ivxx2-140px ivxy2-250px">
                      <i />
                      <IconCursor width="18" height="18" aria-hidden="true" />
                      <span>Mateusz</span>
                    </div>
                    <p className="ivcap">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4" />
                        <path d="M13.5 6.5l4 4" />
                      </svg>
                      Mateusz odbiera instalacje i zamyka etap
                    </p>
                  </div>
                  <div className="ivpn p20" data-on={flag(scene === 2)}>
                    <div className="ivcr">
                      <span>Ursynów 8/12</span>/<b>Sprzedaż</b>
                    </div>
                    <div className="ivrw">
                      <span>Cena sprzedaży</span>
                      <small>Akt notarialny podpisany</small>
                      <b>689 000 zł</b>
                    </div>
                    <div className="ivrw">
                      <span>Koszty i zakup</span>
                      <small />
                      <b>561 000 zł</b>
                    </div>
                    <div className="ivrw">
                      <span>Zysk</span>
                      <small>Podział 60 / 40</small>
                      <b>128 000 zł</b>
                    </div>
                    <div className="ivrw">
                      <span>Wypłata inwestora</span>
                      <small>Kapitał i zysk</small>
                      <b>351 200 zł</b>
                    </div>
                    <div className="ivsum">
                      <small>Rozliczenie z inwestorem</small>
                      <span className="ivtk ivxat-19s">
                        <span className="a">
                          <span className="ivbt hit">Oznacz wypłacone</span>
                        </span>
                        <span className="z">
                          <i className="ivtag g">Wypłacone</i>
                        </span>
                      </span>
                    </div>
                    <div className="ivcur ivxx0-40 ivxy0-40 ivxx1-calc100130px ivxy1-292px ivxx2-calc100230px ivxy2-200px">
                      <i />
                      <IconCursor width="18" height="18" aria-hidden="true" />
                      <span>Mateusz</span>
                    </div>
                    <p className="ivcap">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4" />
                        <path d="M13.5 6.5l4 4" />
                      </svg>
                      Mateusz oznacza wypłatę po akcie
                    </p>
                  </div>
                </div>
                <div className="ivbeam">
                  <i />
                  <u className="ivpk ivk0" />
                  <u className="ivpk ivk1" />
                  <u className="ivpk ivk2" />
                  <b className="ivnp ivk0" />
                  <b className="ivnp ivk1" />
                  <b className="ivnp ivk2" />
                  <span className="ivnode">
                    <IconEye width="18" height="18" strokeWidth="1.8" aria-hidden="true" />
                  </span>
                </div>
                <div className="ivwin ivwr">
                  <div className="ivwb">
                    <i />
                    <i />
                    <i />
                    <span>
                      <u className="ivmk ivmkk">
                        <IconProductInvestor width="13" height="13" aria-hidden="true" />
                      </u>
                      U inwestora
                    </span>
                    <span className="ivro">
                      <IconEye width="13" height="13" aria-hidden="true" /> Tylko do odczytu
                    </span>
                  </div>
                  <div className="ivpn p01" data-on={flag(scene === 0)}>
                    <div className="ivcr">
                      <span>Mokotów 12/3</span>/<b>Koszty</b>
                      <span className="ivupd">Zaktualizowano</span>
                    </div>
                    <div className="ivrw">
                      <span>Łazienka</span>
                      <small>Hurtownia budowlana</small>
                      <b>18 400 zł</b>
                    </div>
                    <div className="ivrw">
                      <span>Elektryka</span>
                      <small>Elektryk</small>
                      <b>9 100 zł</b>
                    </div>
                    <div className="ivrw">
                      <span>Kuchnia</span>
                      <small>Stolarz</small>
                      <b>22 700 zł</b>
                    </div>
                    <div className="ivrw new">
                      <span>Płytki do łazienki</span>
                      <small>Hurtownia budowlana</small>
                      <b>4 280 zł</b>
                    </div>
                    <div className="ivsum">
                      <small>Wydano z budżetu remontu</small>
                      <span>
                        <span className="ivtk ivxat-6s">
                          <span className="a">100 500</span>
                          <span className="z">104 780</span>
                        </span>{" "}
                        / 140 000 zł
                      </span>
                    </div>
                    <div className="ivmeter">
                      <u className="ivxfrom-718 ivxto-748 ivxat-6s" />
                    </div>
                    <p className="ivcap">
                      <IconEye width="14" height="14" aria-hidden="true" />
                      Ten sam koszt i stan budżetu - u Ciebie
                    </p>
                  </div>
                  <div className="ivpn p11" data-on={flag(scene === 1)}>
                    <div className="ivcr">
                      <b>Flipy</b>
                      <span className="ivupd">Zaktualizowano</span>
                    </div>
                    <div className="ivrw">
                      <span>Ursynów 8/12</span>
                      <small>Sprzedaż</small>
                      <b>100%</b>
                    </div>
                    <div className="ivrw lit">
                      <span>Mokotów 12/3</span>
                      <small>
                        <span className="ivtk ivxat-5s">
                          <span className="a">Etap: Instalacje</span>
                          <span className="z">Etap: Tynki i gładzie</span>
                        </span>
                      </small>
                      <b>
                        <span className="ivtk ivxat-6s">
                          <span className="a">60%</span>
                          <span className="z">70%</span>
                        </span>
                      </b>
                    </div>
                    <div className="ivrw">
                      <span>Żoliborz 2/5</span>
                      <small>Remont</small>
                      <b>20%</b>
                    </div>
                    <div className="ivsum">
                      <small>Mokotów 12/3 · postęp remontu</small>
                      <span>
                        <span className="ivtk ivxat-6s">
                          <span className="a">60%</span>
                          <span className="z">70%</span>
                        </span>
                      </span>
                    </div>
                    <div className="ivmeter">
                      <u className="ivxfrom-6 ivxto-7 ivxat-6s" />
                    </div>
                    <p className="ivcap">
                      <IconEye width="14" height="14" aria-hidden="true" />
                      Postęp remontu rośnie także u Ciebie
                    </p>
                  </div>
                  <div className="ivpn p21" data-on={flag(scene === 2)}>
                    <div className="ivcr">
                      <b>Przegląd</b>
                      <span className="ivupd">Zaktualizowano</span>
                    </div>
                    <div className="ivkv">
                      <span>
                        <small>Zysk zrealizowany</small>
                        <b className="g">
                          <span className="ivtk ivxat-6s">
                            <span className="a">96 400 zł</span>
                            <span className="z">147 600 zł</span>
                          </span>
                        </b>
                      </span>
                      <span>
                        <small>Zainwestowane teraz</small>
                        <b>
                          <span className="ivtk ivxat-8s">
                            <span className="a">600 000 zł</span>
                            <span className="z">300 000 zł</span>
                          </span>
                        </b>
                      </span>
                      <span>
                        <small>Możliwy zysk</small>
                        <b>
                          <span className="ivtk ivxat-1s">
                            <span className="a">+112 800 zł</span>
                            <span className="z">+61 600 zł</span>
                          </span>
                        </b>
                      </span>
                    </div>
                    <div style={{ marginTop: "14px" }}>
                      <div className="ivrw lit">
                        <span>Wypłata po akcie</span>
                        <small>Ursynów 8/12</small>
                        <b>
                          <span className="ivtk ivxat-7s">
                            <span className="a">351 200 zł</span>
                            <span className="z">
                              <i className="ivtag g">Wypłacone</i>
                            </span>
                          </span>
                        </b>
                      </div>
                      <div className="ivrw">
                        <span>Twoja wpłata · rata 3 z 4</span>
                        <small>Mokotów 12/3 · 12 gru</small>
                        <b>50 000 zł</b>
                      </div>
                    </div>
                    <p className="ivcap">
                      <IconEye width="14" height="14" aria-hidden="true" />
                      Wypłata i zysk zrealizowany - rozliczone
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="ivs ivhow" ref={howRef} data-pin={flag(pinned)}>
          <div className="ivhpin">
            <div className="ivw ivhw" data-go={flag(howVisible)}>
              <div>
                <span className="ive" data-rv="1">
                  Jak to działa
                </span>
                <h2 className="ivxd-1" data-rv="1">
                  Od zaproszenia <span>do wypłaty.</span>
                </h2>
                <div className="ivhl ivxd-2" data-rv="1" ref={howListRef}>
                  <button
                    type="button"
                    className="ivhs2"
                    data-on={flag(step === 0)}
                    aria-pressed={step === 0}
                    onClick={() => pickStep(0)}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10" />
                      <path d="M3 7l9 6l9 -6" />
                    </svg>
                    <b>Zaproszenie</b>
                    <span>
                      <span>
                        <em>Flipper zaprasza Cię do flipa albo inwestycji</em>
                        <small>
                          Konto zakładasz raz. Od tej chwili widzisz każdy flip, w który
                          inwestujesz.
                        </small>
                      </span>
                    </span>
                    <i />
                  </button>
                  <button
                    type="button"
                    className="ivhs2"
                    data-on={flag(step === 1)}
                    aria-pressed={step === 1}
                    onClick={() => pickStep(1)}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M7 15h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v3" />
                      <path d="M7 10a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v8a1 1 0 0 1 -1 1h-12a1 1 0 0 1 -1 -1l0 -8" />
                      <path d="M12 14a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
                    </svg>
                    <b>Wkład</b>
                    <span>
                      <span>
                        <em>Raty widzisz przed terminem</em>
                        <small>Gdy pieniądze dojdą, sam oznaczasz ratę jako wpłaconą.</small>
                      </span>
                    </span>
                    <i />
                  </button>
                  <button
                    type="button"
                    className="ivhs2"
                    data-on={flag(step === 2)}
                    aria-pressed={step === 2}
                    onClick={() => pickStep(2)}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M11.414 10l-7.383 7.418a2.091 2.091 0 0 0 0 2.967a2.11 2.11 0 0 0 2.976 0l7.407 -7.385" />
                      <path d="M18.121 15.293l2.586 -2.586a1 1 0 0 0 0 -1.414l-7.586 -7.586a1 1 0 0 0 -1.414 0l-2.586 2.586a1 1 0 0 0 0 1.414l7.586 7.586a1 1 0 0 0 1.414 0" />
                    </svg>
                    <b>Remont</b>
                    <span>
                      <span>
                        <em>Etapy, koszty i zdjęcia z remontu</em>
                        <small>Widzisz to, co udostępnia flipper - bez dopytywania o postęp.</small>
                      </span>
                    </span>
                    <i />
                  </button>
                  <button
                    type="button"
                    className="ivhs2"
                    data-on={flag(step === 3)}
                    aria-pressed={step === 3}
                    onClick={() => pickStep(3)}
                  >
                    <IconFolder width="18" height="18" strokeWidth="1.8" aria-hidden="true" />
                    <b>Dokumenty</b>
                    <span>
                      <span>
                        <em>Umowy i potwierdzenia przy flipie</em>
                        <small>Własne pliki trzymasz w swoim Dysku, obok dokumentów flipów.</small>
                      </span>
                    </span>
                    <i />
                  </button>
                  <button
                    type="button"
                    className="ivhs2"
                    data-on={flag(step === 4)}
                    aria-pressed={step === 4}
                    onClick={() => pickStep(4)}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M6.5 7.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                      <path d="M3 6v5.172a2 2 0 0 0 .586 1.414l7.71 7.71a2.41 2.41 0 0 0 3.408 0l5.592 -5.592a2.41 2.41 0 0 0 0 -3.408l-7.71 -7.71a2 2 0 0 0 -1.414 -.586h-5.172a3 3 0 0 0 -3 3" />
                    </svg>
                    <b>Sprzedaż</b>
                    <span>
                      <span>
                        <em>Wiesz, kiedy flip się sprzedaje</em>
                        <small>Cena, rezerwacja i dzień aktu - a przy nich Twoja część.</small>
                      </span>
                    </span>
                    <i />
                  </button>
                  <button
                    type="button"
                    className="ivhs2"
                    data-on={flag(step === 5)}
                    aria-pressed={step === 5}
                    onClick={() => pickStep(5)}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                      <path d="M14.8 9a2 2 0 0 0 -1.8 -1h-2a2 2 0 1 0 0 4h2a2 2 0 1 1 0 4h-2a2 2 0 0 1 -1.8 -1" />
                      <path d="M12 7v10" />
                    </svg>
                    <b>Wypłata</b>
                    <span>
                      <span>
                        <em>Kapitał wraca z Twoją częścią zysku</em>
                        <small>
                          Termin wypłaty widać w kalendarzu, a rozliczony flip w zysku
                          zrealizowanym.
                        </small>
                      </span>
                    </span>
                    <i />
                  </button>
                </div>
              </div>
              <div className="ivhp ivxd-2" data-rv="1" data-st={String(step)} aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <div className="ivhv" data-on={flag(step === 0)}>
                  <div className="ivhwn">
                    <div className="ivhwt">
                      <i />
                      <i />
                      <i />
                      <span>Inwestor · Zaproszenia</span>
                    </div>
                    <div className="ivhwb">
                      <div className="ivrw">
                        <span>Flip</span>
                        <small />
                        <b>Mokotów 12/3</b>
                      </div>
                      <div className="ivrw">
                        <span>Od</span>
                        <small />
                        <b>Flip Invest</b>
                      </div>
                      <div className="ivrw">
                        <span>Twoja rola</span>
                        <small />
                        <b>Inwestor</b>
                      </div>
                    </div>
                  </div>
                  <div className="ivlc ivxd-0">
                    <small>Zaproszenie</small>
                    <b>Flip Invest zaprasza Cię do flipa Mokotów 12/3</b>
                    <p>Dołącz jako inwestor i zobacz swoje pieniądze w tym flipie.</p>
                    <span className="ivlb2 hit">Dołącz</span>
                  </div>
                </div>
                <div className="ivhv" data-on={flag(step === 1)}>
                  <div className="ivhwn">
                    <div className="ivhwt">
                      <i />
                      <i />
                      <i />
                      <span>Mokotów 12/3 · Finansowanie</span>
                    </div>
                    <div className="ivhwb">
                      <div className="ivrw">
                        <span>Twój wkład</span>
                        <small />
                        <b>200 000 zł</b>
                      </div>
                      <div className="ivrw">
                        <span>Wpłacono</span>
                        <small />
                        <b>
                          <span className="ivtk ivxat-21s">
                            <span className="a">100 000 zł</span>
                            <span className="z">150 000 zł</span>
                          </span>
                        </b>
                      </div>
                      <div className="ivrw">
                        <span>Zostało</span>
                        <small />
                        <b>
                          <span className="ivtk ivxat-21s">
                            <span className="a">100 000 zł</span>
                            <span className="z">50 000 zł</span>
                          </span>
                        </b>
                      </div>
                    </div>
                  </div>
                  <div className="ivlc ivxd-0">
                    <small>Twoje raty</small>
                    <div className="ivlr">
                      <i>
                        <IconCheck width="12" height="12" strokeWidth="3" aria-hidden="true" />
                      </i>
                      Rata 1<b>50 000 zł</b>
                    </div>
                    <div className="ivlr">
                      <i>
                        <IconCheck width="12" height="12" strokeWidth="3" aria-hidden="true" />
                      </i>
                      Rata 2<b>50 000 zł</b>
                    </div>
                    <div className="ivlr">
                      <i className="tck">
                        <IconCheck width="12" height="12" strokeWidth="3" aria-hidden="true" />
                      </i>
                      Rata 3<b>50 000 zł</b>
                    </div>
                    <div className="ivlr">
                      <i className="n">
                        <IconCheck width="12" height="12" strokeWidth="3" aria-hidden="true" />
                      </i>
                      Rata 4<small>do 15 sty</small>
                    </div>
                    <span className="ivlb2 hit">Oznacz wpłacone</span>
                  </div>
                </div>
                <div className="ivhv" data-on={flag(step === 2)}>
                  <div className="ivhwn">
                    <div className="ivhwt">
                      <i />
                      <i />
                      <i />
                      <span>Mokotów 12/3 · Etapy</span>
                    </div>
                    <div className="ivhwb">
                      <div className="ivcx">
                        <i>
                          <IconCheck width="12" height="12" strokeWidth="3" aria-hidden="true" />
                        </i>
                        <span>Rozbiórka</span>
                        <small>100%</small>
                      </div>
                      <div className="ivcx">
                        <i>
                          <IconCheck width="12" height="12" strokeWidth="3" aria-hidden="true" />
                        </i>
                        <span>Instalacje</span>
                        <small>100%</small>
                      </div>
                      <div className="ivcx">
                        <i className="n">
                          <IconCheck width="12" height="12" strokeWidth="3" aria-hidden="true" />
                        </i>
                        <span>Tynki i gładzie</span>
                        <small>0%</small>
                      </div>
                    </div>
                  </div>
                  <div className="ivlc ivxd-0">
                    <small>Aktualności</small>
                    <p style={{ marginTop: "0", color: "#14161a" }}>
                      Wyburzenia skończone, gruz wywieziony.
                    </p>
                    <div className="ivlph">
                      <u />
                      <u />
                      <u />
                    </div>
                  </div>
                </div>
                <div className="ivhv" data-on={flag(step === 3)}>
                  <div className="ivhwn">
                    <div className="ivhwt">
                      <i />
                      <i />
                      <i />
                      <span>Inwestor · Dysk</span>
                    </div>
                    <div className="ivhwb">
                      <div className="ivrw">
                        <span>Moje pliki</span>
                        <small />
                        <b>4</b>
                      </div>
                      <div className="ivrw">
                        <span>Flip Invest</span>
                        <small />
                        <b>2 flipy</b>
                      </div>
                      <div className="ivrw">
                        <span>Mokotów 12/3</span>
                        <small />
                        <b>12</b>
                      </div>
                    </div>
                  </div>
                  <div className="ivlc ivxd-0">
                    <small>Mokotów 12/3</small>
                    <div className="ivlr">
                      <IconFileText width="16" height="16" aria-hidden="true" /> Umowa
                      inwestycyjna.pdf<small>PDF</small>
                    </div>
                    <div className="ivlr">
                      <IconFileText width="16" height="16" aria-hidden="true" /> Potwierdzenie
                      wpłaty.pdf<small>PDF</small>
                    </div>
                    <div className="ivlr">
                      <IconFileText width="16" height="16" aria-hidden="true" /> Harmonogram
                      remontu.pdf<small>PDF</small>
                    </div>
                  </div>
                </div>
                <div className="ivhv" data-on={flag(step === 4)}>
                  <div className="ivhwn">
                    <div className="ivhwt">
                      <i />
                      <i />
                      <i />
                      <span>Ursynów 8/12 · Sprzedaż</span>
                    </div>
                    <div className="ivhwb">
                      <div className="ivrw">
                        <span>Cena sprzedaży</span>
                        <small />
                        <b>689 000 zł</b>
                      </div>
                      <div className="ivrw">
                        <span>Rezerwacja</span>
                        <small />
                        <b>
                          <i className="ivtag">Podpisana</i>
                        </b>
                      </div>
                      <div className="ivrw">
                        <span>Akt notarialny</span>
                        <small />
                        <b>22 gru</b>
                      </div>
                    </div>
                  </div>
                  <div className="ivlc ivxd-0">
                    <small>Twoja część</small>
                    <div className="ivlr">
                      Zysk flipa<b>128 000 zł</b>
                    </div>
                    <div className="ivlr">
                      Twój udział<b>40%</b>
                    </div>
                    <div className="ivlr">
                      Twój zysk<b>51 200 zł</b>
                    </div>
                  </div>
                </div>
                <div className="ivhv" data-on={flag(step === 5)}>
                  <div className="ivhwn">
                    <div className="ivhwt">
                      <i />
                      <i />
                      <i />
                      <span>Inwestor · Przegląd</span>
                    </div>
                    <div className="ivhwb">
                      <div className="ivrw">
                        <span>Zysk zrealizowany</span>
                        <small />
                        <b>
                          <span className="ivtk ivxat-19s">
                            <span className="a">96 400 zł</span>
                            <span className="z">147 600 zł</span>
                          </span>
                        </b>
                      </div>
                      <div className="ivrw">
                        <span>Zainwestowane teraz</span>
                        <small />
                        <b>
                          <span className="ivtk ivxat-2s">
                            <span className="a">600 000 zł</span>
                            <span className="z">300 000 zł</span>
                          </span>
                        </b>
                      </div>
                      <div className="ivrw">
                        <span>Najbliższa wypłata</span>
                        <small />
                        <b>29 gru</b>
                      </div>
                    </div>
                  </div>
                  <div className="ivlc ivxd-0">
                    <small>Ursynów 8/12 · Twoja wypłata</small>
                    <div className="ivlr">
                      Kapitał<b>300 000 zł</b>
                    </div>
                    <div className="ivlr">
                      Twoja część zysku<b>51 200 zł</b>
                    </div>
                    <div className="ivlr">
                      Razem<span className="ivlt in ivl0">Wypłacone</span>
                      <b>351 200 zł</b>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="ivs">
          <div className="ivw">
            <h2 data-rv="1">Nie ma porównania.</h2>
            <div className="ivtw2">
              <table className="ivcmp ivxd-1" data-rv="1">
                <thead>
                  <tr>
                    <th scope="col">Co sprawdzasz</th>
                    <th scope="col">Arkusz i wiadomości</th>
                    <th scope="col">
                      <span>
                        <i>
                          <IconProductInvestor width="14" height="14" aria-hidden="true" />
                        </i>
                        Estats Inwestor
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="ivxi-0">
                    <th scope="row">Stan inwestycji</th>
                    <td>
                      <span>
                        <u />
                        Pytasz flippera i czekasz
                      </span>
                    </td>
                    <td>
                      <span>
                        <IconCheck width="16" height="16" aria-hidden="true" />
                        Sprawdzasz sam, kiedy chcesz
                      </span>
                    </td>
                  </tr>
                  <tr className="ivxi-1">
                    <th scope="row">Źródło liczb</th>
                    <td>
                      <span>
                        <u />
                        Arkusz przesłany co jakiś czas
                      </span>
                    </td>
                    <td>
                      <span>
                        <IconCheck width="16" height="16" aria-hidden="true" />
                        Flip, który flipper prowadzi w Estats
                      </span>
                    </td>
                  </tr>
                  <tr className="ivxi-2">
                    <th scope="row">Co widzisz zawsze</th>
                    <td>
                      <span>
                        <u />
                        Zależy od ustaleń
                      </span>
                    </td>
                    <td>
                      <span>
                        <IconCheck width="16" height="16" aria-hidden="true" />
                        Podsumowanie, finansowanie i sprzedaż flipa
                      </span>
                    </td>
                  </tr>
                  <tr className="ivxi-3">
                    <th scope="row">Twoje pieniądze</th>
                    <td>
                      <span>
                        <u />
                        Jedna tabela dla wszystkich
                      </span>
                    </td>
                    <td>
                      <span>
                        <IconCheck width="16" height="16" aria-hidden="true" />
                        Tylko Twój wkład, zysk i wypłaty
                      </span>
                    </td>
                  </tr>
                  <tr className="ivxi-4">
                    <th scope="row">Terminy</th>
                    <td>
                      <span>
                        <u />W wiadomościach i w pamięci
                      </span>
                    </td>
                    <td>
                      <span>
                        <IconCheck width="16" height="16" aria-hidden="true" />
                        Raty i wypłaty w kalendarzu
                      </span>
                    </td>
                  </tr>
                  <tr className="ivxi-5">
                    <th scope="row">Postęp remontu</th>
                    <td>
                      <span>
                        <u />
                        Zdjęcia na czacie
                      </span>
                    </td>
                    <td>
                      <span>
                        <IconCheck width="16" height="16" aria-hidden="true" />
                        Etapy, wpisy i zdjęcia przy flipie
                      </span>
                    </td>
                  </tr>
                  <tr className="ivxi-6">
                    <th scope="row">Dokumenty</th>
                    <td>
                      <span>
                        <u />
                        Załączniki w e-mailach
                      </span>
                    </td>
                    <td>
                      <span>
                        <IconCheck width="16" height="16" aria-hidden="true" />
                        Dysk przy każdym flipie
                      </span>
                    </td>
                  </tr>
                  <tr className="ivxi-7">
                    <th scope="row">Kilku flipperów</th>
                    <td>
                      <span>
                        <u />
                        Kilka arkuszy i grup
                      </span>
                    </td>
                    <td>
                      <span>
                        <IconCheck width="16" height="16" aria-hidden="true" />
                        Jedno konto na wszystkie inwestycje
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        <div className="ivs">
          <div className="ivw ivnum">
            <div data-rv="1">
              <span className="ive">Jedno konto, nie kilka arkuszy</span>
              <p className="ivbn">
                <b>1</b>
                <span>konto</span>
              </p>
              <p>
                na wszystkie Twoje inwestycje - u każdego flippera, z którym pracujesz w Estats.
              </p>
              <ul className="ivnl">
                <li>
                  <IconCheck width="16" height="16" aria-hidden="true" />
                  Pieniądze u kilku flipperów w jednym Przeglądzie
                </li>
                <li>
                  <IconCheck width="16" height="16" aria-hidden="true" />
                  Raty i wypłaty ze wszystkich flipów w jednym kalendarzu
                </li>
                <li>
                  <IconCheck width="16" height="16" aria-hidden="true" />
                  Własny Dysk i Zadania, których flipper nie widzi
                </li>
              </ul>
            </div>
            <div className="ivcv ivxd-1" data-rv="1" aria-hidden="true">
              <div className="ivcvl">
                <div className="ivsrc2 ivxi-0">
                  {/* Each flipper's made-up mark, drawn as glowing glass: on a phone the glow is a wider faint
                      stroke under the line, because Safari paints filtered layers only once scrolling stops */}
                  <i className="ivlg a">
                    <svg viewBox="0 0 24 24">
                      <defs>
                        <linearGradient
                          id="ivlga"
                          x1="4"
                          y1="20"
                          x2="20"
                          y2="4"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop offset="0" stopColor="#2b7bff" />
                          <stop offset="1" stopColor="#9fd6ff" />
                        </linearGradient>
                      </defs>
                      <path className="h" d="M4 16l5-5 4 4 7-7 M15 8h5v5" />
                      <path d="M4 16l5-5 4 4 7-7 M15 8h5v5" stroke="url(#ivlga)" />
                    </svg>
                  </i>
                  <span>
                    Flip Invest<small>450 000 zł</small>
                  </span>
                </div>
                <div className="ivsrc2 ivxi-1">
                  <i className="ivlg b">
                    <svg viewBox="0 0 24 24">
                      <defs>
                        <linearGradient
                          id="ivlgb"
                          x1="4"
                          y1="21"
                          x2="20"
                          y2="4"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop offset="0" stopColor="#8b5cf6" />
                          <stop offset="1" stopColor="#e2c8ff" />
                        </linearGradient>
                      </defs>
                      <path
                        className="h"
                        d="M5 21V8.5L12 4l7 4.5V21 M3.5 21h17 M9 11.5h.01 M15 11.5h.01 M9 15.5h.01 M15 15.5h.01 M10.5 21v-3h3v3"
                      />
                      <path
                        d="M5 21V8.5L12 4l7 4.5V21 M3.5 21h17 M9 11.5h.01 M15 11.5h.01 M9 15.5h.01 M15 15.5h.01 M10.5 21v-3h3v3"
                        stroke="url(#ivlgb)"
                      />
                    </svg>
                  </i>
                  <span>
                    Kamienica<small>150 000 zł</small>
                  </span>
                </div>
                <div className="ivsrc2 ivxi-2">
                  <i className="ivlg c">
                    <svg viewBox="0 0 24 24">
                      <defs>
                        <linearGradient
                          id="ivlgc"
                          x1="4"
                          y1="20"
                          x2="20"
                          y2="5"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop offset="0" stopColor="#f59e0b" />
                          <stop offset="1" stopColor="#fde68a" />
                        </linearGradient>
                      </defs>
                      <path
                        className="h"
                        d="M4 11.5L12 5l8 6.5 M6.5 9.8V20h11V9.8 M12 12a1.7 1.7 0 1 0 0 3.4a1.7 1.7 0 1 0 0 -3.4 M12 15.4V18"
                      />
                      <path
                        d="M4 11.5L12 5l8 6.5 M6.5 9.8V20h11V9.8 M12 12a1.7 1.7 0 1 0 0 3.4a1.7 1.7 0 1 0 0 -3.4 M12 15.4V18"
                        stroke="url(#ivlgc)"
                      />
                    </svg>
                  </i>
                  <span>
                    Dom i Klucz<small>Zaproszenie czeka</small>
                  </span>
                </div>
              </div>
              <svg className="ivcvm" viewBox="0 0 110 208" preserveAspectRatio="none">
                <path className="ivxi-0" d="M0 30 C55 30 55 104 110 104" />
                <path className="ivxi-1" d="M0 104 L110 104" />
                <path className="ivxi-2" d="M0 178 C55 178 55 104 110 104" />
                <path className="f ivxi-0" d="M0 30 C55 30 55 104 110 104" />
                <path className="f ivxi-1" d="M0 104 L110 104" />
                <path className="f ivxi-2" d="M0 178 C55 178 55 104 110 104" />
              </svg>
              {/* On a phone the diagram stands upright: the three sources above, their lines meeting in
                  the account below */}
              <svg className="ivcvm ivcvv" viewBox="0 0 320 56" preserveAspectRatio="none">
                <path className="ivxi-0" d="M48 0 C48 28 160 28 160 56" pathLength="140" />
                <path className="ivxi-1" d="M160 0 L160 56" pathLength="140" />
                <path className="ivxi-2" d="M272 0 C272 28 160 28 160 56" pathLength="140" />
                <path className="f ivxi-0" d="M48 0 C48 28 160 28 160 56" pathLength="140" />
                <path className="f ivxi-1" d="M160 0 L160 56" pathLength="140" />
                <path className="f ivxi-2" d="M272 0 C272 28 160 28 160 56" pathLength="140" />
              </svg>
              <div className="ivacc">
                <div>
                  <i>F</i>Fundusz rodzinny
                </div>
                <small>Zainwestowane teraz</small>
                <strong>
                  <i className="ivod ivxn-6 ivxk-0">
                    <u>
                      <span>0</span>
                      <span>1</span>
                      <span>2</span>
                      <span>3</span>
                      <span>4</span>
                      <span>5</span>
                      <span>6</span>
                      <span>7</span>
                      <span>8</span>
                      <span>9</span>
                    </u>
                  </i>
                  <i className="ivod ivxn-0 ivxk-1">
                    <u>
                      <span>0</span>
                      <span>1</span>
                      <span>2</span>
                      <span>3</span>
                      <span>4</span>
                      <span>5</span>
                      <span>6</span>
                      <span>7</span>
                      <span>8</span>
                      <span>9</span>
                    </u>
                  </i>
                  <i className="ivod ivxn-0 ivxk-2">
                    <u>
                      <span>0</span>
                      <span>1</span>
                      <span>2</span>
                      <span>3</span>
                      <span>4</span>
                      <span>5</span>
                      <span>6</span>
                      <span>7</span>
                      <span>8</span>
                      <span>9</span>
                    </u>
                  </i>{" "}
                  <i className="ivod ivxn-0 ivxk-3">
                    <u>
                      <span>0</span>
                      <span>1</span>
                      <span>2</span>
                      <span>3</span>
                      <span>4</span>
                      <span>5</span>
                      <span>6</span>
                      <span>7</span>
                      <span>8</span>
                      <span>9</span>
                    </u>
                  </i>
                  <i className="ivod ivxn-0 ivxk-4">
                    <u>
                      <span>0</span>
                      <span>1</span>
                      <span>2</span>
                      <span>3</span>
                      <span>4</span>
                      <span>5</span>
                      <span>6</span>
                      <span>7</span>
                      <span>8</span>
                      <span>9</span>
                    </u>
                  </i>
                  <i className="ivod ivxn-0 ivxk-5">
                    <u>
                      <span>0</span>
                      <span>1</span>
                      <span>2</span>
                      <span>3</span>
                      <span>4</span>
                      <span>5</span>
                      <span>6</span>
                      <span>7</span>
                      <span>8</span>
                      <span>9</span>
                    </u>
                  </i>{" "}
                  zł
                </strong>
                <p>
                  Zysk zrealizowany<b className="g">96 400 zł</b>
                </p>
                <p>
                  Najbliższa wypłata<b>29 gru</b>
                </p>
              </div>
            </div>
          </div>
        </div>
        <section className="ivend">
          <div className="ivw">
            <h2 data-rv="1">
              Twoje pieniądze pracują we flipach. <span>Zobacz, jak.</span>
            </h2>
            <p className="ivp ivxd-1" data-rv="1">
              Rejestracja rusza wkrótce. Dołącz do listy oczekujących - zaproszenie przyjdzie
              e-mailem.
            </p>{" "}
            <Link className="ivb ivxd-2" data-rv="1" to="/waitlista">
              Dołącz do listy
            </Link>{" "}
            <div className="ivcoins" data-rv="1" aria-hidden="true">
              <img loading="lazy" decoding="async" src="/img/inwestor/coins.webp" alt="" />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter variant="dark" />
    </div>
  );
}
