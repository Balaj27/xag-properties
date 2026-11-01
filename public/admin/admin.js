(async function () {
  const loading = document.getElementById("cms-loading");
  const notice = document.getElementById("cms-notice");
  try {
    if (!window.CMS)
      throw new Error(
        "The editor could not load. Please refresh and check your internet connection.",
      );
    const response = await fetch("/api/cms/config", { cache: "no-store" });
    if (!response.ok)
      throw new Error("The editor configuration could not load.");
    const setup = await response.json();
    if (!setup.local && !setup.authConfigured) {
      notice.hidden = false;
      notice.textContent =
        "GitHub sign-in needs its one-time setup. Add the CMS OAuth settings in your hosting dashboard, then redeploy.";
    }
    window.CMS.registerEventListener({
      name: "preSave",
      handler: ({ entry }) => {
        const data = entry.get("data");
        if (data.get("showOnMap")) {
          const latitude = data.get("latitude"),
            longitude = data.get("longitude");
          if (
            !Number.isFinite(latitude) ||
            Math.abs(latitude) > 90 ||
            !Number.isFinite(longitude) ||
            Math.abs(longitude) > 180
          ) {
            throw new Error(
              "Enter valid latitude and longitude, or switch off the properties page/map option.",
            );
          }
        }
        const brochure = data.get("brochureUrl");
        if (brochure && !/\.pdf$/i.test(brochure))
          throw new Error("Please upload a PDF for the property brochure.");
        return data;
      },
    });
    await window.CMS.init({ config: setup.config });
    loading.remove();
  } catch (error) {
    loading.textContent =
      error.message || "The editor could not start. Please refresh.";
  }
})();
