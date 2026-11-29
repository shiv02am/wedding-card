    // Replace these values only. Leave a field as "" to hide it.
    const WEDDING_CONFIG = {
      names: {
        groom: "",
        bride: "",
        groomFamily: "",
        brideFamily: "",
        closingFamily: ""
      },
      invitation: {
        intro: "",
        message: "",
        closingMessage: ""
      },
      wedding: {
        date: "",
        day: "",
        time: "",
        venue: "",
        address: "",
        cityCountry: "",
        timeZone: "",
        mapsUrl: ""
      },
      events: [],
      photos: [],
      openingPhoto: "",
      openingPhotoPosition: "center",
      emblem: "floral",
      customEmblem: "",
      theme: {
        primary: "#174b3b",
        secondary: "#d4af37",
        background: "#f5efe2",
        paper: "#fffaf0",
        metallic: "#d1a94d",
        floral: "#b7a47c",
        text: "#17372e",
        card: "#fffdf7",
        nameFont: "\"Cormorant Garamond\", Georgia, serif",
        headingFont: "\"Cormorant Garamond\", Georgia, serif",
        bodyFont: "\"Manrope\", Arial, sans-serif",
        scriptFont: "\"Allura\", cursive"
      },
      music: {
        mp3: "",
        youtube: ""
      },
      celebration: {
        title: "",
        date: "",
        time: "",
        venue: "",
        dressCode: ""
      }
    };

    const text = value => typeof value === "string" ? value.trim() : "";
    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (!el) return;
      const clean = text(value);
      el.textContent = clean;
      if (!clean) el.classList.add("hidden");
      else el.classList.remove("hidden");
    };

    function setTheme() {
      const t = WEDDING_CONFIG.theme;
      const root = document.documentElement;
      ["primary","secondary","background","paper","metallic","floral","text","card"].forEach(key => {
        if (t[key]) root.style.setProperty("--" + key, t[key]);
      });
      if (t.nameFont) root.style.setProperty("--name-font", t.nameFont);
      if (t.headingFont) root.style.setProperty("--heading-font", t.headingFont);
      if (t.bodyFont) root.style.setProperty("--body-font", t.bodyFont);
      if (t.scriptFont) root.style.setProperty("--script-font", t.scriptFont);
    }

    function emblemSVG(type) {
      if (WEDDING_CONFIG.customEmblem) return `<img src="${WEDDING_CONFIG.customEmblem}" alt="" style="width:100%;height:100%;object-fit:contain">`;
      if (!type || type === "none") return "";
      if (type === "om") return `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M26 41c-8 0-13-5-13-12 0-8 6-13 14-13 8 0 13 5 13 12 0 6-4 11-10 12" stroke="currentColor" stroke-width="2"/><circle cx="44" cy="16" r="3" stroke="currentColor" stroke-width="2"/><path d="M29 43c-2 7 2 13 9 13 7 0 11-5 11-11 0-5-3-8-8-8-4 0-7 2-9 5M51 25c4 2 6 5 6 9" stroke="currentColor" stroke-width="2"/></svg>`;
      if (type === "ganesh") return `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M32 49c-10 0-17-7-17-16 0-8 6-15 17-15s17 7 17 15c0 9-7 16-17 16Z" stroke="currentColor" stroke-width="2"/><path d="M32 18c-1 8-7 12-13 11M32 18c1 8 7 12 13 11M25 35c3 3 11 3 14 0M32 34c-4 4-3 10 2 13" stroke="currentColor" stroke-width="2"/></svg>`;
      return `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M32 47C20 40 16 30 22 24c5-5 10-1 10 5 0-6 5-10 10-5 6 6 2 16-10 23Z" stroke="currentColor" stroke-width="2"/><circle cx="32" cy="20" r="7" stroke="currentColor" stroke-width="2"/><path d="M32 13c-2-5 1-8 4-9M22 20c-5-2-8 1-9 4M42 20c5-2 8 1 9 4" stroke="currentColor" stroke-width="2"/></svg>`;
    }

    function renderEmblems() {
      document.queryAll = 1;
      document.querySelectorAll(".emblem-host").forEach(host => {
        const svg = emblemSVG(WEDDING_CONFIG.emblem);
        host.innerHTML = svg;
        if (!svg) host.classList.add("hidden");
      });
    }

    function formatDate(dateString) {
      if (!dateString) return "";
      const date = new Date(dateString);
      if (Number.isNaN(date.getTime())) return dateString;
      return date.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    }

    function setupNames() {
      const c = WEDDING_CONFIG.names;
      const groom = text(c.groom);
      const bride = text(c.bride);
      const couple = [groom, bride].filter(Boolean).join(" & ");

      setText("groomName", groom);
      setText("brideName", bride);
      setText("groomFamily", c.groomFamily);
      setText("brideFamily", c.brideFamily);
      setText("scrollCouple", couple);
      setText("closingCouple", couple);
      setText("closingFamily", c.closingFamily);
      setText("introText", WEDDING_CONFIG.invitation.intro);
      setText("invitationMessage", WEDDING_CONFIG.invitation.message);
      setText("closingMessage", WEDDING_CONFIG.invitation.closingMessage);

      const cover = document.getElementById("coverNames");
      if (groom || bride) {
        cover.innerHTML = `${groom ? `<span>${groom}</span>` : ""}${groom && bride ? `<span class="cover-amp">&amp;</span>` : ""}${bride ? `<span>${bride}</span>` : ""}`;
      } else {
        cover.innerHTML = `<span>Wedding<br>Invitation</span>`;
      }

      if (!groom && !bride && !c.groomFamily && !c.brideFamily) {
        setText("invitationMessage", "Your wedding invitation");
      }
      const ampersand = document.querySelector(".invitation-inner .ampersand");
      if (ampersand) ampersand.classList.toggle("hidden", !(groom && bride));
    }

    function setupOpeningPhoto() {
      const photo = text(WEDDING_CONFIG.openingPhoto);
      if (!photo) return;
      document.documentElement.style.setProperty("--opening-photo", `url("${photo}")`);
      const openingPage = document.getElementById("openingPage");
      openingPage.style.backgroundImage = `linear-gradient(rgba(255,250,240,.72),rgba(255,250,240,.72)), url("${photo}")`;
      openingPage.style.backgroundPosition = WEDDING_CONFIG.openingPhotoPosition || "center";
      openingPage.style.backgroundSize = "cover";
    }

    function setupSaveDate() {
      const w = WEDDING_CONFIG.wedding;
      const hasSaveInfo = w.date || w.time || w.venue || w.address;
      if (!hasSaveInfo) return;
      document.getElementById("saveDate").classList.remove("hidden");
      const dateText = formatDate(w.date);
      const details = [dateText, w.day, w.time ? `at ${w.time}` : "", w.venue, w.address, w.cityCountry].filter(Boolean).join("<br>");
      document.getElementById("scrollDetails").innerHTML = details;
      startCountdown();
      document.getElementById("tassel").addEventListener("click", () => {
        document.getElementById("scrollCard").classList.toggle("open");
      });
      document.getElementById("calendarButton").addEventListener("click", downloadMainCalendar);
    }

    function parseWeddingDate() {
      const w = WEDDING_CONFIG.wedding;
      if (!w.date) return null;
      const value = w.time ? `${w.date}T${normalizeTime(w.time)}${timezoneOffset(w.timeZone)}` : `${w.date}T09:00:00`;
      const date = new Date(value);
      return Number.isNaN(date.getTime()) ? null : date;
    }
    function normalizeTime(time) {
      const match = String(time).match(/(\d{1,2})(?:[:.](\d{2}))?\s*(AM|PM)?/i);
      if (!match) return "09:00";
      let hour = parseInt(match[1], 10);
      const minute = match[2] || "00";
      const meridiem = match[3];
      if (meridiem) {
        if (meridiem.toUpperCase() === "PM" && hour < 12) hour += 12;
        if (meridiem.toUpperCase() === "AM" && hour === 12) hour = 0;
      }
      return `${String(hour).padStart(2,"0")}:${minute}`;
    }
    function timezoneOffset() { return ""; }
    function startCountdown() {
      const target = parseWeddingDate();
      if (!target) {
        document.getElementById("countdown").classList.add("hidden");
        return;
      }
      const update = () => {
        let remaining = target.getTime() - Date.now();
        if (remaining < 0) remaining = 0;
        const days = Math.floor(remaining / 86400000);
        const hours = Math.floor((remaining % 86400000) / 3600000);
        const minutes = Math.floor((remaining % 3600000) / 60000);
        const seconds = Math.floor((remaining % 60000) / 1000);
        document.getElementById("days").textContent = days;
        document.getElementById("hours").textContent = String(hours).padStart(2,"0");
        document.getElementById("minutes").textContent = String(minutes).padStart(2,"0");
        document.getElementById("seconds").textContent = String(seconds).padStart(2,"0");
      };
      update();
      setInterval(update, 1000);
    }

    function calendarContent(name, date, time, venue, address, description) {
      const start = date ? `${date.replace(/-/g,"")}T${normalizeTime(time).replace(":","")}00` : "";
      const end = date ? `${date.replace(/-/g,"")}T${normalizeTime(time).replace(":","")}00` : "";
      return ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Wedding Invitation//EN","BEGIN:VEVENT",
        `SUMMARY:${name || "Wedding"}`,
        start ? `DTSTART:${start}` : "",
        end ? `DTEND:${end}` : "",
        `LOCATION:${[venue,address].filter(Boolean).join(", ")}`,
        `DESCRIPTION:${description || "Wedding celebration"}`,
        "END:VEVENT","END:VCALENDAR"].filter(Boolean).join("\r\n");
    }
    function downloadMainCalendar() {
      const w = WEDDING_CONFIG.wedding;
      const file = new Blob([calendarContent("Wedding", w.date, w.time, w.venue, w.address, WEDDING_CONFIG.invitation.message)], { type:"text/calendar" });
      const url = URL.createObjectURL(file);
      const a = document.createElement("a");
      a.href = url; a.download = "wedding.ics"; a.click();
      URL.revokeObjectURL(url);
    }
    function downloadEventCalendar(event) {
      const file = new Blob([calendarContent(
        text(event.name) || "Wedding Event",
        event.date,
        event.time,
        event.venue,
        event.address,
        event.description
      )], { type:"text/calendar" });
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${text(event.name) || "wedding-event"}.ics`;
      link.click();
      URL.revokeObjectURL(url);
    }

    function setupEvents() {
      const events = WEDDING_CONFIG.events.filter(e => e && (e.name || e.date || e.time || e.venue));
      if (!events.length) return;
      document.getElementById("festivities").classList.remove("hidden");
      const track = document.getElementById("eventTrack");
      const dots = document.getElementById("eventDots");
      track.innerHTML = "";
      dots.innerHTML = "";
      events.forEach((event, index) => {
        const card = document.createElement("article");
        card.className = "event-card";
        card.innerHTML = `
          <div class="event-visual">${event.photo ? `<img src="${event.photo}" alt="">` : `<span>${text(event.name) || "Celebration"}</span>`}</div>
          <div class="event-content">
            ${text(event.name) ? `<h3>${text(event.name)}</h3>` : ""}
            <div class="event-meta">
              ${[text(event.day), formatDate(event.date), text(event.time) ? `From ${text(event.time)}` : "", text(event.endTime) ? `to ${text(event.endTime)}` : "", text(event.venue)].filter(Boolean).join("<br>")}
            </div>
            ${text(event.description) ? `<p class="event-description">${text(event.description)}</p>` : ""}
            <div class="event-extra">
              ${text(event.dressCode) ? `<span>${text(event.dressCode)}</span>` : ""}
              ${text(event.themeColor) ? `<span class="color-dot" style="background:${text(event.themeColor)}" title="Theme colour"></span>` : ""}
            </div>
            ${event.mapsUrl || text(event.address) ? `<a class="secondary-button" style="margin-top:14px" href="${event.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([event.venue,event.address].filter(Boolean).join(", "))}`}" target="_blank" rel="noopener">Location</a>` : ""}
            ${text(event.date) ? `<button class="secondary-button event-calendar" style="margin-top:8px" type="button" data-event-index="${index}">Add to Calendar</button>` : ""}
          </div>`;
        track.appendChild(card);
        if (events.length > 1) {
          const dot = document.createElement("button");
          dot.className = "dot";
          dot.setAttribute("aria-label", `Show ${text(event.name) || "event"} ${index + 1}`);
          dots.appendChild(dot);
        }
      });
      setupCarousel("eventCarousel", "eventTrack", "event-card", "eventDots", events.length);
      track.querySelectorAll(".event-calendar").forEach(button => {
        button.addEventListener("click", () => {
          const event = events[Number(button.dataset.eventIndex)];
          downloadEventCalendar(event);
        });
      });
    }

    function setupStory() {
      const photos = WEDDING_CONFIG.photos.filter(p => p && (typeof p === "string" || p.src));
      if (!photos.length) return;
      document.getElementById("story").classList.remove("hidden");
      const track = document.getElementById("storyTrack");
      const dots = document.getElementById("storyDots");
      photos.forEach((photo, index) => {
        const src = typeof photo === "string" ? photo : photo.src;
        const caption = typeof photo === "string" ? "" : text(photo.caption);
        const card = document.createElement("article");
        card.className = "story-card";
        card.innerHTML = `<div class="story-image"><img src="${src}" alt="Wedding memory ${index + 1}" loading="lazy"></div>${caption ? `<div class="story-caption">${caption}</div>` : ""}`;
        track.appendChild(card);
        if (photos.length > 1) {
          const dot = document.createElement("button");
          dot.className = "dot";
          dot.setAttribute("aria-label", `Show photo ${index + 1}`);
          dots.appendChild(dot);
        }
      });
      setupCarousel("storyCarousel", "storyTrack", "story-card", "storyDots", photos.length);
    }

    function setupCarousel(carouselId, trackId, cardClass, dotsId, count) {
      const carousel = document.getElementById(carouselId);
      const track = document.getElementById(trackId);
      const cards = Array.from(track.children);
      const dots = Array.from(document.getElementById(dotsId).children);
      let index = 0;
      let startX = 0;
      let dragging = false;

      if (count > 1) {
        const prev = document.createElement("button");
        prev.className = "carousel-arrow prev";
        prev.type = "button";
        prev.setAttribute("aria-label", "Previous");
        prev.textContent = "‹";
        const next = document.createElement("button");
        next.className = "carousel-arrow next";
        next.type = "button";
        next.setAttribute("aria-label", "Next");
        next.textContent = "›";
        carousel.append(prev, next);
      }

      const render = () => {
        if (!cards.length) return;
        const cardWidth = cards[0].getBoundingClientRect().width;
        const gap = parseFloat(getComputedStyle(cards[0]).marginLeft) * 2;
        const offset = (carousel.clientWidth - cardWidth) / 2 - index * (cardWidth + gap);
        track.style.transform = `translateX(${offset}px)`;
        cards.forEach((card, i) => {
          card.classList.toggle("active", i === index);
          card.classList.toggle("neighbor-left", count > 1 && i === (index - 1 + count) % count);
          card.classList.toggle("neighbor-right", count > 1 && i === (index + 1) % count);
        });
        dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
      };
      const move = delta => {
        if (count < 2) return;
        index = (index + delta + count) % count;
        render();
      };
      carousel.querySelectorAll(".carousel-arrow").forEach(button => {
        button.addEventListener("click", () => move(button.classList.contains("prev") ? -1 : 1));
      });
      dots.forEach((dot,i) => dot.addEventListener("click", () => { index = i; render(); }));
      carousel.addEventListener("touchstart", e => { startX = e.touches[0].clientX; dragging = true; }, {passive:true});
      carousel.addEventListener("touchend", e => {
        if (!dragging) return;
        const delta = e.changedTouches[0].clientX - startX;
        if (Math.abs(delta) > 45) move(delta < 0 ? 1 : -1);
        dragging = false;
      }, {passive:true});
      window.addEventListener("resize", render);
      render();
    }

    function setupCelebration() {
      const c = WEDDING_CONFIG.celebration;
      const hasCelebration = c.title || c.date || c.time || c.venue || c.dressCode;
      if (!hasCelebration) return;
      document.getElementById("celebrationSection").classList.remove("hidden");
      setText("celebrationTitle", c.title);
      setText("celebrationDate", c.date ? formatDate(c.date) : "");
      setText("celebrationTime", c.time);
      setText("celebrationVenue", c.venue);
      setText("celebrationDress", c.dressCode ? `Dress Code: ${c.dressCode}` : "");
    }

    function setupLocation() {
      const w = WEDDING_CONFIG.wedding;
      if (!w.venue && !w.address && !w.cityCountry) return;
      document.getElementById("location").classList.remove("hidden");
      setText("locationName", w.venue);
      const address = [w.address, w.cityCountry].filter(Boolean).join(", ");
      setText("locationAddress", address);
      const query = encodeURIComponent(address || w.venue);
      const mapUrl = text(w.mapsUrl) || `https://www.google.com/maps/search/?api=1&query=${query}`;
      document.getElementById("directionsButton").href = mapUrl;
      document.getElementById("copyAddress").addEventListener("click", async () => {
        if (!address) return;
        const button = document.getElementById("copyAddress");
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(address);
          } else {
            const textarea = document.createElement("textarea");
            textarea.value = address;
            textarea.style.position = "fixed";
            textarea.style.opacity = "0";
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand("copy");
            textarea.remove();
          }
          button.textContent = "Address Copied";
        } catch (_) {
          button.textContent = "Copy Unavailable";
        }
        setTimeout(() => button.textContent = "Copy Address", 1800);
      });
    }

    function setupMusic() {
      const mp3 = text(WEDDING_CONFIG.music.mp3);
      const youtube = text(WEDDING_CONFIG.music.youtube);
      const control = document.getElementById("musicControl");
      const audio = document.getElementById("music");
      if (mp3) {
        audio.src = mp3;
        control.classList.remove("hidden");
        control.dataset.mode = "mp3";
        audio.volume = 0.6;
        let enabled = false;
        control.addEventListener("click", () => {
          enabled = !enabled;
          if (enabled) {
            audio.play().then(() => control.classList.add("playing")).catch(() => {});
          } else {
            audio.pause();
            control.classList.remove("playing");
          }
        });
      } else if (youtube) {
        control.classList.remove("hidden");
        control.dataset.mode = "youtube";
        control.setAttribute("aria-label", "Open our song");
        control.textContent = "♫";
        control.addEventListener("click", () => window.open(youtube, "_blank", "noopener"));
      }
      return audio;
    }

    function createPetals() {
      const petals = document.getElementById("petals");
      for (let i = 0; i < 18; i++) {
        const petal = document.createElement("i");
        petal.className = "petal";
        petal.style.left = `${Math.random()*100}%`;
        petal.style.setProperty("--duration", `${8+Math.random()*7}s`);
        petal.style.setProperty("--delay", `${-Math.random()*12}s`);
        petal.style.setProperty("--drift", `${-80+Math.random()*160}px`);
        petals.appendChild(petal);
      }
    }

    function setupOpening() {
      const book = document.getElementById("book");
      const stage = document.getElementById("bookStage");
      const hint = document.querySelector(".tap-hint");
      let opened = false;
      const openBook = () => {
        if (opened) return;
        opened = true;
        book.classList.add("open");
        hint.classList.add("hidden");
        const petals = document.getElementById("petals");
        petals.style.animation = "none";
        setTimeout(() => stage.classList.add("zoomed"), 850);
        setTimeout(() => {
          document.getElementById("opening").style.display = "none";
          document.getElementById("invitation").scrollIntoView();
          document.querySelector(".invitation-inner").classList.add("visible");
          const audio = document.getElementById("music");
          if (WEDDING_CONFIG.music.mp3) {
            audio.volume = 0.6;
            audio.play().then(() => document.getElementById("musicControl").classList.add("playing")).catch(() => {});
          }
        }, 1900);
      };
      book.addEventListener("click", openBook);
      book.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") openBook();
      });
    }

    function setupRevealObserver() {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => entry.target.classList.toggle("visible", entry.isIntersecting));
      }, { threshold:.15 });
      document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    }

    setTheme();
    setupNames();
    setupOpeningPhoto();
    renderEmblems();
    setupSaveDate();
    setupEvents();
    setupStory();
    setupCelebration();
    setupLocation();
    setupMusic();
    createPetals();
    setupOpening();
    setupRevealObserver();

    window.addEventListener("load", () => setTimeout(() => document.getElementById("loader").classList.add("done"), 500));
    setTimeout(() => document.getElementById("loader").classList.add("done"), 2500);
