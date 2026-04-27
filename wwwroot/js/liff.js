window.liffApi = {
    async init(liffId) {
        await liff.init({ liffId: liffId });
    },

    async ensureLiffLogin(liffId) {
        await liff.init({ liffId: liffId });

        if (!liff.isLoggedIn()) {
            // This will redirect (or open auth flow) and return after login
            liff.login();
            return null; // you usually won’t reach here after redirect
        }

        // Once logged in, safe to call:
        return liff.getProfile(); // { userId, displayName, pictureUrl, ... }
    },

    isLoggedIn() {
        return liff.isLoggedIn();
    },

    getProfile: function () {
        return liff.getProfile(); // { userId, displayName, pictureUrl, statusMessage }
    },

    getIdToken: async function () {
        // If you configured LIFF to allow idToken, you can request it.
        // Not all settings/platforms support this; handle errors in C#.
        return await liff.getIDToken();
    },

    getAccessToken: async function () {
        return await liff.getAccessToken();
    },

    async closeWindow() {
        liff.closeWindow();
    }

};