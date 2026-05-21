class Auth {
    static #instance = null;
    static #TOKEN_KEY = 'access_token';

    constructor() {
        if (Auth.#instance) return Auth.#instance;
        Auth.#instance = this;
        this.token = localStorage.getItem(Auth.#TOKEN_KEY) || null;
    }

    static getInstance() {
        if (!Auth.#instance) {
            Auth.#instance = new Auth();
        }
        return Auth.#instance;
    }

    setToken(token) {
        this.token = token;
        if (token) {
            localStorage.setItem(Auth.#TOKEN_KEY, token);
        } else {
            localStorage.removeItem(Auth.#TOKEN_KEY);
        }
    }

    getToken() {
        return this.token;
    }

    isAuthenticated() {
        return !!this.token;
    }

    logout() {
        this.setToken(null);
    }
}

window.auth = Auth.getInstance();