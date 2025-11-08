function setupTabs(missionBtnId, visionBtnId, missionTextId, visionTextId) {
  const missionBtn = document.getElementById(missionBtnId);
  const visionBtn = document.getElementById(visionBtnId);
  const missionText = document.getElementById(missionTextId);
  const visionText = document.getElementById(visionTextId);

  if (!missionBtn || !visionBtn) return; // prevent errors if section hidden

  missionBtn.addEventListener("click", () => {
    missionBtn.classList.add("active");
    visionBtn.classList.remove("active");
    missionText.classList.add("active");
    visionText.classList.remove("active");
  });

  visionBtn.addEventListener("click", () => {
    visionBtn.classList.add("active");
    missionBtn.classList.remove("active");
    visionText.classList.add("active");
    missionText.classList.remove("active");
  });
}

// Activate for both sections
setupTabs("missionBtn1", "visionBtn1", "missionText1", "visionText1");
setupTabs("missionBtn2", "visionBtn2", "missionText2", "visionText2");