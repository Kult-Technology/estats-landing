// Pieces of an iPhone screen for the product mockups, drawn the way iOS draws them: the status bar
// glyphs and the notification cards of the lock screen and of a banner. Decorative only - the
// mockups that use them are hidden from assistive technology.

type StatusBarProps = {
  // The lock screen shows the big clock instead of the time in the status bar
  time?: boolean;
  // "sm" for the smaller phone at the back
  size?: "md" | "sm";
};

export function IosStatusBar({ time = true, size = "md" }: StatusBarProps) {
  return (
    <div className={size === "sm" ? "ios-sb sm" : "ios-sb"}>
      <span className="ios-time">{time ? "9:41" : ""}</span>
      <span className="ios-glyphs">
        <svg className="ios-cell" viewBox="0 0 18 12" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="0.9" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="0.9" />
          <rect x="10" y="3" width="3" height="9" rx="0.9" />
          <rect x="15" y="0.5" width="3" height="11.5" rx="0.9" />
        </svg>
        <svg className="ios-wifi" viewBox="0 0 16 12" fill="currentColor">
          <path d="M8 11.3L5.74 9.04A3.2 3.2 0 0 1 10.26 9.04Z" />
          <path d="M3.12 6.42A6.9 6.9 0 0 1 12.88 6.42L11.32 7.98A4.7 4.7 0 0 0 4.68 7.98Z" />
          <path d="M.5 3.8A10.6 10.6 0 0 1 15.5 3.8L13.94 5.36A8.4 8.4 0 0 0 2.06 5.36Z" />
        </svg>
        <svg className="ios-batt" viewBox="0 0 27 12">
          <rect
            x="0.5"
            y="0.5"
            width="23"
            height="11"
            rx="3.3"
            fill="none"
            stroke="currentColor"
            strokeOpacity=".4"
          />
          <rect x="2" y="2" width="20" height="8" rx="2" fill="currentColor" />
          <rect x="24.6" y="4" width="1.7" height="4" rx="0.85" fill="currentColor" opacity=".45" />
        </svg>
      </span>
    </div>
  );
}

type NotificationProps = {
  title: string;
  body: string;
  // As iOS writes it: "teraz", "9 min temu"
  time: string;
  // A photo the notification carries, shown at its side
  thumb?: string;
  className?: string;
};

export function IosNotification({ title, body, time, thumb, className }: NotificationProps) {
  return (
    <div className={className ? `ios-ntf ${className}` : "ios-ntf"}>
      <img
        loading="lazy"
        decoding="async"
        className="ios-ntf-icon"
        src="/img/brand/app-icon.png"
        alt=""
      />
      <div className="ios-ntf-text">
        <div className="ios-ntf-head">
          <b>{title}</b>
          <span>{time}</span>
        </div>
        <p>{body}</p>
      </div>
      {thumb && (
        <img loading="lazy" decoding="async" className="ios-ntf-thumb" src={thumb} alt="" />
      )}
    </div>
  );
}

// The app's tab bar, drawn with SF Symbols-like glyphs: Flipy (open), Zadania, Dysk, Konto
export function IosTabBar() {
  return (
    <div className="lq lqt">
      <span className="on">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
          <path d="M11.3 2.6a1.1 1.1 0 0 1 1.4 0l8.6 7.3c.8.7.3 2-.7 2h-1.1V19a3 3 0 0 1-3 3h-2.6v-5.3a1.9 1.9 0 0 0-3.8 0V22H7.5a3 3 0 0 1-3-3v-7.1H3.4c-1 0-1.5-1.3-.7-2z" />
        </svg>
        Flipy
      </span>
      <span>
        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3.5 6l1.6 1.6L8 4.6M3.5 12.5l1.6 1.6L8 11.1M3.5 19l1.6 1.6L8 17.6M11.5 6.2H20.5M11.5 12.7H20.5M11.5 19.2H20.5" />
        </svg>
        Zadania
      </span>
      <span>
        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        >
          <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h3.6l2 2.2h7.4A2.5 2.5 0 0 1 21 9.7v8.8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5z" />
        </svg>
        Dysk
      </span>
      <span>
        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="9.2" />
          <circle cx="12" cy="9.8" r="3.2" />
          <path d="M6 18.5c1.3-2.1 3.5-3.3 6-3.3s4.7 1.2 6 3.3" />
        </svg>
        Konto
      </span>
    </div>
  );
}
