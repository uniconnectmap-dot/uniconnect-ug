"use client";

import React, { useCallback, useEffect, useState } from "react";
import MapChart from "./MapChart";
import Header from "./Header";
import Login from "./Login";
import StateModal from "./StateModal";
import UniversityModal from "./UniversityModal";
import { session, fetchMapData } from "../lib/api";

// Bundled snapshot, shown read-only if the API can't be reached
import localUniversities from "../data/universities.json";
import localCities from "../data/cities.json";
import localTexts from "../data/text.json";
import localLogos from "../data/logos.json";
import localIcons from "../data/icons.json";

const localData = {
  universities: localUniversities,
  cities: localCities,
  texts: localTexts,
  logos: localLogos,
  icons: localIcons,
};

function App() {
  const [authed, setAuthed] = useState(Boolean(session.token));
  const [username, setUsername] = useState(session.username || "");
  const [data, setData] = useState(null);
  const [offline, setOffline] = useState(false);

  const [viewUni, setViewUni] = useState(null);
  const [viewState, setViewState] = useState(null);

  const loadData = useCallback(async () => {
    try {
      const fresh = await fetchMapData();
      setData(fresh);
      setOffline(false);
    } catch {
      setData(localData);
      setOffline(true);
    }
  }, []);

  useEffect(() => {
    if (!authed) return;
    loadData();
  }, [authed, loadData]);

  const handleLogin = ({ username: name }) => {
    setUsername(name);
    setAuthed(true);
  };

  const handleLogout = () => {
    session.clear();
    setAuthed(false);
    setData(null);
  };

  if (!authed) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <Header username={username} onLogout={handleLogout} />

      <main className="stage">
        {offline && (
          <div className="offline-note">Live database unavailable — showing bundled data</div>
        )}

        {data ? (
          <MapChart data={data} onUniversitySelect={setViewUni} onStateSelect={setViewState} />
        ) : (
          <div className="app-status">
            <div className="spinner" />
            <span>Loading the atlas…</span>
          </div>
        )}
      </main>

      <UniversityModal show={Boolean(viewUni)} onHide={() => setViewUni(null)} content={viewUni} />
      <StateModal show={Boolean(viewState)} onHide={() => setViewState(null)} content={viewState} />
    </div>
  );
}

export default App;
