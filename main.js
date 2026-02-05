import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

import {
  app, labelsRoot, airTip, renderer, scene, camera, getHoverBubble, setHoverBubble
} from "./scene_setup.js";

import { view, updateCameraFrustum, resetView } from "./camera_view.js";

// ВАЖНО: sectors берём только из metrics.js
import { getSectors, getMaxTrials, getHeatScoreByGroup } from "./metrics.js";


import { airValueByGroup, heatColorByGroup } from "./heatmap.js";
import { resolve2DOverlaps } from "./anchors_and_targets.js";
import { coll, resolveRuntimeCollisions } from "./collisions_runtime.js";

import { buildJuliaBubble } from "./materials_julia.js";
import { buildGlow } from "./materials_glow.js";

import { spawnBurst, updateBursts } from "./particles_bursts.js";
import { bubbles, poppedStack, createBubble, initBubbles } from "./bubbles_factory.js";

import { projectToScreen, updateOverlay } from "./projection_overlay.js";
import { buildYTicks } from "./y_axis_scale.js";

import "./resize_and_zoom.js";
import "./interaction_pointer.js";
import "./animation_loop.js";
import "./ui_trials_panel.js";

import { applyTheme, toggleTheme } from "./theme.js";
import { initHudControls } from "./hud_controls.js";
import { ensureCompaniesLoaded } from "./companies_data.js";
import { ensureStaticDataLoaded } from "./data_static.js";


async function initApp() {
  await Promise.all([
    ensureStaticDataLoaded(),
    ensureCompaniesLoaded()
  ]);

  initBubbles();

  // HUD инициализируем либо сразу, либо ждём DOMContentLoaded — безопасный вариант
  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", () => {
      initHudControls();
    });
  } else {
    initHudControls();
  }
}

initApp();
