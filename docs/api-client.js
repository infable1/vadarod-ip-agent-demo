"use strict";

(() => {
  const config = window.APP_CONFIG || {};
  const base = (config.apiBaseUrl || "").replace(/\/+$/, "");
  window.BankApi = {
    sessionKey: `bank-session:${config.mode || "live"}:${base || location.origin}`,
    request: (path, options) => fetch(base + path, options),
  };
})();
