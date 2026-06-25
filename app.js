const routes = {
  primary: {
    title: "Ferry route: Redmond -> Edmonds -> Kingston -> Hoh -> Redmond",
    image: "./assets/google-map-redmond-ferry-hoh-direct.png",
    live: "https://www.google.com/maps/dir/Redmond,+WA/Edmonds+Ferry+Terminal/Kingston+Ferry+Terminal/Hoh+Rain+Forest+Visitor+Center/Redmond,+WA",
    estimate: "Roughly 9.5-12 hr travel round trip before Hoh time, depending on ferry wait",
    decision: "Best default if ferry wait is sane. The ferry gives you sea photos and a rest break without stealing a separate stop.",
    risk: "Ferry wait is the wildcard. Check WSDOT before leaving; if the line is ugly, switch to no-ferry fallback.",
    legs: [
      ["Redmond -> Edmonds ferry", "40-70 min", "Arrive early enough to absorb a wait without losing the Hoh day."],
      ["Edmonds -> Kingston ferry", "30 min crossing + wait", "Sea-view photo break, restroom/snack reset, no separate scenic stop needed."],
      ["Kingston -> Hoh Visitor Center", "3.25-4.25 hr", "Peninsula drive via Port Angeles / Lake Crescent corridor."],
      ["Hoh forest block", "3-4.5 hr", "Hall of Mosses, Spruce Nature Trail, short Hoh River Trail turnaround."],
      ["Hoh -> Redmond", "4.75-6 hr", "Choose ferry or south drive home based on live waits and fatigue."]
    ]
  },
  tiny: {
    title: "Ferry + tiny Lake Crescent stop",
    image: "./assets/google-map-redmond-edmonds-kingston-hoh.png",
    live: "https://www.google.com/maps/dir/Redmond,+WA/Edmonds+Ferry+Terminal/Kingston+Ferry+Terminal/Lake+Crescent+Lodge/Hoh+Rain+Forest+Visitor+Center/Redmond,+WA",
    estimate: "Adds about 10-25 minutes if you only use a roadside/lodge-area pullout",
    decision: "Allowed only if ferry timing is smooth. The lake stop is a quick frame, not a hike.",
    risk: "The ferry already gave you a photo break; do not let Lake Crescent quietly steal Hoh time.",
    legs: [
      ["Redmond -> ferry -> Lake Crescent", "3.25-4.75 hr", "Includes ferry wait variability."],
      ["Lake Crescent pullout", "10-15 min", "One wide reflection frame, one shoreline detail, then leave."],
      ["Lake Crescent -> Hoh", "1.5-2 hr", "No Marymere, no Spruce Railroad, no lunch delay."],
      ["Hoh -> Redmond", "4.75-6 hr", "Same long return as primary."]
    ]
  },
  direct: {
    title: "No-ferry fallback: Redmond -> Hoh -> Redmond",
    image: "./assets/google-map-redmond-hoh-day.png",
    live: "https://www.google.com/maps/dir/Redmond,+WA/Hoh+Rain+Forest+Visitor+Center/Redmond,+WA",
    estimate: "Roughly 9-11 hr driving round trip before Hoh time",
    decision: "Use this if Edmonds ferry wait is bad or WSDOT alerts make the ferry too uncertain.",
    risk: "Less scenic and more highway-heavy, but more predictable if ferry queues are ugly.",
    legs: [
      ["Redmond -> Hoh Visitor Center", "4.5-5.75 hr", "Leave 6:30 AM; target arrival around 11:00-12:15."],
      ["Hoh forest block", "3.5-4.5 hr", "Hall of Mosses, Spruce Nature Trail, short Hoh River Trail turnaround."],
      ["Hoh -> Redmond", "4.75-6 hr", "Breaks and traffic matter more late in the day."]
    ]
  },
  backup: {
    title: "Rainforest backup: Quinault if Hoh access falls apart",
    image: "./assets/google-map-redmond-quinault-backup.png",
    live: "https://www.google.com/maps/dir/Redmond,+WA/Lake+Quinault+Lodge/Quinault+Rain+Forest+Nature+Trail/Redmond,+WA",
    estimate: "Roughly 6.5-8.5 hr driving round trip before stops",
    decision: "Use only if Upper Hoh Road, parking, weather, or fatigue makes Hoh a bad call.",
    risk: "It is not Hoh, but it keeps the day rainforest-focused and much more humane.",
    legs: [
      ["Redmond -> Lake Quinault", "3-4 hr", "South-side rainforest and lake atmosphere."],
      ["Quinault short walks", "2-3 hr", "Rain Forest Nature Trail, lodge shoreline, short details."],
      ["Quinault -> Redmond", "3.5-4.5 hr", "Still a full day, but less punishing than Hoh."]
    ]
  }
};

const stops = [
  {
    name: "Hall of Mosses",
    image: "./assets/hall-mosses-1.jpg",
    href: "./hall-of-mosses.html",
    type: "Iconic moss loop",
    time: "60-90 minutes",
    why: "The must-do first loop: mossy maples, nurse logs, fern layers, and the classic Hoh atmosphere.",
    photo: "Go slow. Build frames around trunk spacing, hanging moss, and dark negative space instead of shooting every tree.",
    skip: "Do not skip unless parking or trail access is impossible."
  },
  {
    name: "Spruce Nature Trail",
    image: "./assets/spruce-trail-1.jpg",
    href: "./spruce-nature-trail.html",
    type: "Forest + river variety",
    time: "60-90 minutes",
    why: "Adds river edge, forest transitions, and a slightly different visual rhythm after Hall of Mosses.",
    photo: "Look for river bends, bright leaf clusters against dark trunks, and video movement through denser forest.",
    skip: "Skip only if arrival is very late and you need one short Hoh River Trail sample."
  },
  {
    name: "Hoh River Trail Turnaround",
    image: "./assets/hoh-river-trail-1.jpg",
    href: "./hoh-river-trail.html",
    type: "Quiet extension",
    time: "45-120 minutes out-and-back",
    why: "The best way to escape the single-loop feeling and make the trip feel like a real rainforest immersion.",
    photo: "Set a turnaround time, not a mileage target. Shoot details, scale, river audio, and quieter trail moments.",
    skip: "Skip if you arrive after 1:30 PM or fatigue is already showing."
  },
  {
    name: "Lake Crescent Pullout",
    image: "./assets/lake-crescent-detail-1.jpg",
    href: "./lake-crescent-pullout.html",
    type: "Optional 10-minute stop",
    time: "10-15 minutes only",
    why: "Pretty if the route already passes it cleanly, but it is not the reason for the day.",
    photo: "One wide reflection frame, one shoreline detail, then leave.",
    skip: "Skip by default if traffic is slow, clouds are dull, or Hoh time is threatened."
  }
];

const fuelStops = [
  {
    name: "Start full in Redmond",
    role: "Required",
    timing: "Before 6:30 AM departure",
    advice: "Leave home with a true full tank. A 400-mile estimate is not enough margin for this route by itself.",
    link: "https://www.google.com/maps/search/gas+stations+near+Redmond+WA"
  },
  {
    name: "Kingston / Poulsbo cluster",
    role: "Early backup after ferry",
    timing: "After Edmonds -> Kingston crossing",
    advice: "Use only if you did not start full or ferry timing gives you an easy stop. Otherwise keep moving toward Hoh.",
    link: "https://www.google.com/maps/search/gas+stations+near+Kingston+WA"
  },
  {
    name: "Sequim / Port Angeles cluster",
    role: "Best planned top-up",
    timing: "Before Lake Crescent and the west-side push",
    advice: "Recommended refill point. Fill here even if you feel like you have enough; it makes Hoh plus return much calmer.",
    link: "https://www.google.com/maps/search/gas+stations+near+Sequim+WA"
  },
  {
    name: "Forks cluster",
    role: "Critical west-side safety fill",
    timing: "After Hoh, before the long return",
    advice: "If below half tank after Hoh, fill in Forks. This is the practical west-side decision point.",
    link: "https://www.google.com/maps/search/gas+stations+near+Forks+WA"
  },
  {
    name: "Aberdeen / Hoquiam cluster",
    role: "South-return backup",
    timing: "Only if returning via the lower loop",
    advice: "Use this if you skip the ferry route home and drive south/east instead.",
    link: "https://www.google.com/maps/search/gas+stations+near+Aberdeen+WA"
  }
];

function renderRoute(key = "primary") {
  const route = routes[key];
  document.querySelector("#mapPanel").innerHTML = `
    <article class="map-card">
      <div class="map-copy">
        <span>${route.estimate}</span>
        <h3>${route.title}</h3>
        <p>${route.decision}</p>
      </div>
      <img src="${route.image}" alt="${route.title} Google Maps screenshot">
      <div class="map-actions">
        <p>${route.risk}</p>
        <a href="${route.live}" target="_blank" rel="noreferrer">Open live route</a>
      </div>
    </article>
  `;
  document.querySelector("#routeNotes").innerHTML = `
    <h3>Driving legs</h3>
    <div class="leg-list">
      ${route.legs
        .map(
          ([leg, time, note]) => `
          <article>
            <strong>${leg}</strong>
            <span>${time}</span>
            <p>${note}</p>
          </article>`
        )
        .join("")}
    </div>
  `;
}

document.querySelector("#stopGrid").innerHTML = stops
  .map(
    (stop) => `
      <article class="stop-card">
        <img src="${stop.image}" alt="${stop.name}">
        <div>
          <span>${stop.type}</span>
          <h3>${stop.name}</h3>
          <p><strong>Time:</strong> ${stop.time}</p>
          <p>${stop.why}</p>
          <p><strong>Photo:</strong> ${stop.photo}</p>
          <p><strong>Skip if:</strong> ${stop.skip}</p>
          <a class="card-link" href="${stop.href}">Open detailed field note</a>
        </div>
      </article>`
  )
  .join("");

document.querySelector("#fuelGrid").innerHTML = fuelStops
  .map(
    (stop) => `
      <article class="fuel-card">
        <span>${stop.role}</span>
        <h3>${stop.name}</h3>
        <p><strong>${stop.timing}</strong></p>
        <p>${stop.advice}</p>
        <a href="${stop.link}" target="_blank" rel="noreferrer">Open gas search in Google Maps</a>
      </article>`
  )
  .join("");

document.querySelectorAll("[data-route]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-route]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderRoute(button.dataset.route);
  });
});

renderRoute("primary");
