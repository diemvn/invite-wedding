import React from "react";
import "./index.css";

import IntroGallery from "./components/IntroGallery";
import Story from "./components/Story";
import Invitation from "./components/Invitation";
import Countdown from "./components/Countdown";
import Highlights from "./components/Highlights";
import LeadershipMessage from "./components/LeadershipMessage";
import RSVP from "./components/RSVP";
import AudioPlayer from "./components/AudioPlayer";

export default function App() {
  return (
    <div className="mobile-container">
      <div className="noise-overlay" />
      <IntroGallery />
      <Story />
      <Invitation />
      <Countdown targetDate="2026-08-02T00:00:00" />
      <Highlights />
      <LeadershipMessage />
      <RSVP />
      <AudioPlayer src="/assets/sound.mp3" />
    </div>
  );
}
