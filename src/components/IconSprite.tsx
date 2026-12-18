/* Shared SVG sprite: icons + Scratch-style characters. Rendered once in the root layout. */
export default function IconSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></symbol>
        <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
        <symbol id="i-video" viewBox="0 0 24 24"><rect x="3" y="6" width="13" height="12" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M16 10.5l5-3v9l-5-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></symbol>
        <symbol id="i-calendar" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M3.5 10h17M8 3v4m8-4v4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></symbol>
        <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></symbol>
        <symbol id="i-code" viewBox="0 0 24 24"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
        <symbol id="i-laptop" viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="11" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M2 19h20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></symbol>
        <symbol id="i-seed" viewBox="0 0 24 24"><path d="M12 21v-8m0 0c0-4-3-6.5-7-6.5 0 4 3 6.5 7 6.5zm0-2c0-3.5 2.5-6 6.5-6 0 3.5-2.5 6-6.5 6z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></symbol>
        <symbol id="i-star" viewBox="0 0 24 24"><path d="M12 2.8l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.6l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></symbol>
        <symbol id="i-star-fill" viewBox="0 0 24 24"><path d="M12 2.8l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.6l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z" fill="#FFC531" stroke="#E59A00" strokeWidth="1.3" strokeLinejoin="round" /></symbol>
        <symbol id="i-whatsapp" viewBox="0 0 24 24"><path d="M12 2.5a9.4 9.4 0 0 0-8.1 14.2L2.6 21.5l4.9-1.3A9.4 9.4 0 1 0 12 2.5zm0 17.1a7.7 7.7 0 0 1-3.9-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A7.7 7.7 0 1 1 12 19.6zm4.3-5.8c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.3 6.3 0 0 1-3.1-2.7c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.7-1.7c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 5 5 0 0 0 1 2.6 11.3 11.3 0 0 0 4.4 3.9c1.6.7 2.3.8 3.1.6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.2z" fill="currentColor" /></symbol>
        <symbol id="i-instagram" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.9" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.9" /><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" /></symbol>
        <symbol id="i-facebook" viewBox="0 0 24 24"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21z" fill="currentColor" /></symbol>
        <symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></symbol>
        <symbol id="i-copy" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" fill="none" stroke="currentColor" strokeWidth="1.8" /></symbol>
        <symbol id="i-flag" viewBox="0 0 24 24"><path d="M5 21V4m0 1c3-2 6 2 9 0s4-1 5 0v9c-1-1-2-2-5 0s-6-2-9 0" fill="#4CBF56" stroke="#2E8B3A" strokeWidth="1.6" strokeLinejoin="round" /></symbol>
        <symbol id="i-stop" viewBox="0 0 24 24"><path d="M8 3h8l5 5v8l-5 5H8l-5-5V8z" fill="#EC5959" stroke="#B83B3B" strokeWidth="1.4" /></symbol>
        <symbol id="i-cake" viewBox="0 0 24 24"><path d="M4 21h16M5 21v-7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7M5 16c1.5 1.2 3 1.2 4.5 0s3-1.2 4.5 0 3 1.2 5 0M12 12V8m0-4.5c.8.9 1.2 1.6 0 2.6-1.2-1-.8-1.7 0-2.6z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></symbol>
        <symbol id="i-repeat" viewBox="0 0 24 24"><path d="M4 11V9a3 3 0 0 1 3-3h12m-3-3l3 3-3 3M20 13v2a3 3 0 0 1-3 3H5m3 3l-3-3 3-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></symbol>
        <symbol id="i-hourglass" viewBox="0 0 24 24"><path d="M6 3h12M6 21h12M7 3c0 5 10 5 10 9s-10 4-10 9m10-18c0 5-10 5-10 9s10 4 10 9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></symbol>
        <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></symbol>
        <symbol id="i-mic" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></symbol>
        <symbol id="i-chat" viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4H6.5A2.5 2.5 0 0 1 4 13.5z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M8.5 8.5h7M8.5 11.5h4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></symbol>
        <symbol id="i-bulb" viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></symbol>
        <symbol id="i-hand" viewBox="0 0 24 24"><path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11m0-6.5V4a1.5 1.5 0 0 1 3 0v7m0-5.5a1.5 1.5 0 0 1 3 0V12m0-4.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.2a6 6 0 0 1-4.6-2.2L4.3 14.4a1.6 1.6 0 0 1 2.4-2.1L8 13.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></symbol>
        <symbol id="i-trophy" viewBox="0 0 24 24"><path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.5v1.5A3.5 3.5 0 0 0 8 11M16 6h3.5v1.5A3.5 3.5 0 0 1 16 11M12 13v4m-4 3.5h8M9.5 20.5c0-2 1-3.5 2.5-3.5s2.5 1.5 2.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></symbol>
        <symbol id="i-award" viewBox="0 0 24 24"><circle cx="12" cy="9" r="6" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M8.5 13.8L7 21l5-2.5 5 2.5-1.5-7.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M9.5 9l1.8 1.8L14.8 7.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></symbol>
        <symbol id="i-gamepad" viewBox="0 0 24 24"><path d="M7 7h10a5 5 0 0 1 4.9 6l-.6 3.2a2.6 2.6 0 0 1-4.5 1.2L14.5 15h-5l-2.3 2.4a2.6 2.6 0 0 1-4.5-1.2L2.1 13A5 5 0 0 1 7 7z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M7.5 10v3M6 11.5h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /><circle cx="15.5" cy="10.5" r="1" fill="currentColor" /><circle cx="17.5" cy="12.5" r="1" fill="currentColor" /></symbol>
        <symbol id="i-film" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M7 4v16M17 4v16M3 9h4m10 0h4M3 15h4m10 0h4" fill="none" stroke="currentColor" strokeWidth="1.6" /></symbol>
        <symbol id="i-book" viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></symbol>
        <symbol id="i-sparkle" viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></symbol>
        <symbol id="i-lock-open" viewBox="0 0 24 24"><rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M8 10.5V7a4 4 0 0 1 7.6-1.7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></symbol>

        {/* Pip: friendly robot sprite */}
        <symbol id="pip" viewBox="0 0 64 76">
          <line x1="32" y1="4" x2="32" y2="14" stroke="#0F1B3D" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="32" cy="5" r="4" fill="#FF8A1F" />
          <rect x="8" y="13" width="48" height="36" rx="13" fill="#FF8A1F" />
          <rect x="8" y="13" width="48" height="36" rx="13" fill="none" stroke="#D96A08" strokeWidth="2" />
          <rect x="15" y="20" width="34" height="22" rx="9" fill="#FFF" />
          <circle cx="25" cy="30" r="3.4" fill="#0F1B3D" />
          <circle cx="39" cy="30" r="3.4" fill="#0F1B3D" />
          <circle cx="26.2" cy="28.8" r="1.1" fill="#FFF" />
          <circle cx="40.2" cy="28.8" r="1.1" fill="#FFF" />
          <path d="M27 36c3 2.6 7 2.6 10 0" fill="none" stroke="#0F1B3D" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="18" y="50" width="28" height="15" rx="6" fill="#1D5BF0" />
          <circle cx="32" cy="57.5" r="3" fill="#FFC531" />
          <rect x="9" y="52" width="8" height="5" rx="2.5" fill="#1D5BF0" />
          <rect x="47" y="52" width="8" height="5" rx="2.5" fill="#1D5BF0" />
          <rect x="20" y="65" width="9" height="9" rx="3" fill="#0F1B3D" />
          <rect x="35" y="65" width="9" height="9" rx="3" fill="#0F1B3D" />
        </symbol>

        {/* Nova: friendly alien sprite */}
        <symbol id="nova" viewBox="0 0 64 72">
          <path d="M18 14l-6-9M46 14l6-9" stroke="#3F8A4A" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="12" cy="5" r="3.5" fill="#FFC531" />
          <circle cx="52" cy="5" r="3.5" fill="#FFC531" />
          <ellipse cx="32" cy="38" rx="26" ry="28" fill="#59C059" />
          <ellipse cx="32" cy="38" rx="26" ry="28" fill="none" stroke="#3F8A4A" strokeWidth="2" />
          <circle cx="32" cy="30" r="11" fill="#FFF" />
          <circle cx="33" cy="31" r="5" fill="#0F1B3D" />
          <circle cx="34.6" cy="29.4" r="1.6" fill="#FFF" />
          <path d="M24 49c4.5 3.5 11.5 3.5 16 0" fill="none" stroke="#0F1B3D" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="20" y="62" width="9" height="8" rx="3" fill="#3F8A4A" />
          <rect x="35" y="62" width="9" height="8" rx="3" fill="#3F8A4A" />
        </symbol>
      </defs>
    </svg>
  );
}
